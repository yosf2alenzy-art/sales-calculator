// Shared PDF links for WhatsApp
// POST /api/share  { data: <base64 PDF>, name }  ->  { id, url }   (anyone may upload; rate-limited)
// GET  /api/share?id=...  (also /f/<id> via vercel.json)  ->  the PDF, shown in the browser
// Files are kept for 30 days, then removed automatically on later uploads.
const crypto = require('crypto');
const { db, applyCors, send, getBody, clientIp } = require('./_lib');

const KEEP_DAYS = 30;
const MAX_BYTES = 3 * 1024 * 1024;     // 3 MB per PDF
const MAX_PER_HOUR = 40;               // uploads per device per hour

function ipHash(ip) {
    return crypto.createHmac('sha256', process.env.AUTH_SECRET || 'stats').update(String(ip)).digest('hex').slice(0, 32);
}

function safeName(name) {
    const n = String(name || 'document.pdf').replace(/[^\w؀-ۿ .-]+/g, '').trim().slice(0, 80) || 'document';
    return /\.pdf$/i.test(n) ? n : n + '.pdf';
}

module.exports = async (req, res) => {
    if (applyCors(req, res)) return;
    try {
        const sql = db();

        if (req.method === 'GET') {
            const id = String((req.query && req.query.id) || '').trim();
            if (!/^[A-Za-z0-9_-]{16,40}$/.test(id)) return send(res, 404, { error: 'not_found' });
            const rows = await sql`SELECT name, data FROM shared_files WHERE id = ${id} AND expires_at > now()`;
            if (!rows.length) {
                res.statusCode = 404;
                res.setHeader('Content-Type', 'text/html; charset=utf-8');
                return res.end('<!doctype html><meta charset="utf-8"><body style="font-family:sans-serif;text-align:center;padding:3rem" dir="rtl"><h2>انتهت صلاحية هذا الملف أو لم يعد موجوداً</h2><p>This file has expired or no longer exists.</p></body>');
            }
            const buf = Buffer.from(rows[0].data, 'base64');
            res.statusCode = 200;
            res.setHeader('Content-Type', 'application/pdf');
            res.setHeader('Content-Length', buf.length);
            res.setHeader('Content-Disposition', `inline; filename*=UTF-8''${encodeURIComponent(rows[0].name)}`);
            res.setHeader('Cache-Control', 'private, max-age=3600');
            return res.end(buf);
        }

        if (req.method !== 'POST') return send(res, 405, { error: 'method_not_allowed' });

        const body = getBody(req);
        const data = String(body.data || '').replace(/^data:application\/pdf;base64,/, '');
        if (!data || !/^[A-Za-z0-9+/=]+$/.test(data)) return send(res, 400, { error: 'invalid_file' });
        const buf = Buffer.from(data, 'base64');
        if (buf.length > MAX_BYTES) return send(res, 413, { error: 'file_too_large' });
        if (buf.slice(0, 5).toString('latin1') !== '%PDF-') return send(res, 400, { error: 'not_a_pdf' });

        const h = ipHash(clientIp(req));
        const recent = await sql`SELECT COUNT(*)::int AS n FROM stats_hits WHERE kind = 'share' AND ip_hash = ${h} AND at > now() - interval '1 hour'`;
        if (recent[0].n >= MAX_PER_HOUR) return send(res, 429, { error: 'too_many_requests' });
        await sql`INSERT INTO stats_hits (kind, ip_hash) VALUES ('share', ${h})`;

        // housekeeping: drop expired files
        await sql`DELETE FROM shared_files WHERE expires_at < now()`;

        const id = crypto.randomBytes(18).toString('base64url');
        await sql`INSERT INTO shared_files (id, name, data, size_bytes, expires_at)
                  VALUES (${id}, ${safeName(body.name)}, ${data}, ${buf.length}, now() + make_interval(days => ${KEEP_DAYS}))`;
        const host = req.headers['x-forwarded-host'] || req.headers.host;
        return send(res, 200, { id, url: `https://${host}/f/${id}`, days: KEEP_DAYS });
    } catch (e) {
        console.error('share error', e);
        return send(res, 500, { error: 'server_error' });
    }
};
