// Shared PDF links for WhatsApp, and the quotation's own QR link
// POST /api/share  { data: <base64 PDF>, name }  ->  { id, url }   (anyone may upload; rate-limited)
//      Quotations also send { id, key, expiresAt, kind: 'quote' }: the id is printed in the quote's QR
//      before the PDF exists, so the browser chooses it; the secret key lets only that browser
//      replace the file later (e.g. after editing the quote). The link stops working at expiresAt
//      (the quote's validity date, at most 90 days ahead).
// GET  /api/share?id=...  (also /f/<id> via vercel.json)  ->  the PDF, shown in the browser,
//      or a clear Arabic/English page once it has expired.
const crypto = require('crypto');
const { db, applyCors, send, getBody, clientIp } = require('./_lib');

const KEEP_DAYS = 30;                  // ordinary WhatsApp links
const MAX_QUOTE_DAYS = 90;             // longest validity a quotation link may have
const MAX_BYTES = 3 * 1024 * 1024;     // 3 MB per PDF
const MAX_PER_HOUR = 40;               // uploads per device per hour

function hmac(value, salt) {
    return crypto.createHmac('sha256', process.env.AUTH_SECRET || salt).update(String(value)).digest('hex').slice(0, 32);
}
const ipHash = ip => hmac(ip, 'stats');
const keyHash = key => hmac('quote-key:' + key, 'share');

function safeName(name) {
    const n = String(name || 'document.pdf').replace(/[^\w؀-ۿ .-]+/g, '').trim().slice(0, 80) || 'document';
    return /\.pdf$/i.test(n) ? n : n + '.pdf';
}

function page(res, status, titleAr, textAr, titleEn) {
    res.statusCode = status;
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.end(`<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${titleAr}</title>
<body style="margin:0;min-height:100vh;display:grid;place-items:center;background:#f8f7f4;font-family:Tahoma,'Segoe UI',sans-serif;color:#111827">
<div style="max-width:440px;margin:24px;background:#fff;border:1px solid #e5e7eb;border-radius:18px;overflow:hidden;box-shadow:0 10px 30px rgba(0,0,0,.06);text-align:center">
<div style="background:#111827;color:#fff;padding:22px 20px 18px"><div style="font-size:40px;line-height:1">⏳</div><h1 style="font-size:20px;margin:10px 0 0">${titleAr}</h1></div>
<div style="height:5px;background:linear-gradient(90deg,#ea580c,#f59e0b)"></div>
<div style="padding:20px 22px 24px;line-height:1.9;font-size:15px;color:#374151">${textAr}<p style="direction:ltr;color:#6b7280;font-size:13px;margin:14px 0 0">${titleEn}</p></div>
</div></body></html>`);
}

const PREVIEW_BOTS = /WhatsApp|facebookexternalhit|Facebot|Twitterbot|TelegramBot|Slackbot|LinkedInBot|Discordbot|SkypeUriPreview|Applebot|redditbot|Pinterest|vkShare|Viber|Snapchat|Googlebot|bingbot|Embedly|Iframely/i;
const isPreviewBot = req => PREVIEW_BOTS.test(String((req.headers && req.headers['user-agent']) || ''));
const escHtml = v => String(v || '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

function previewPage(req, res, row) {
    const host = String((req.headers && (req.headers['x-forwarded-host'] || req.headers.host)) || 'dahmashy-calculator.vercel.app');
    const base = 'https://' + host;
    const id = String((req.query && req.query.id) || '');
    const num = (String(row.name || '').match(/^(QD-\d+)/) || [])[1] || '';
    const isQuote = row.kind === 'quote';
    const title = isQuote ? `عرض سعر${num ? ' ' + num : ''} · حاسبة الدهمشي الذكية` : 'ملف PDF · حاسبة الدهمشي الذكية';
    const desc = isQuote
        ? `الشركة الأساسية - فرع حفر الباطن · صالح حتى ${fmtDate(row.expires_at)}`
        : 'الشركة الأساسية - فرع حفر الباطن · صادر من حاسبة الدهمشي الذكية';
    const pdfUrl = base + '/f/' + id + '?raw=1';
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    // never cached by the CDN: people opening the same link must always get the PDF
    res.setHeader('Cache-Control', 'private, no-cache, no-store');
    res.setHeader('Vary', 'User-Agent');
    res.end(`<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>${escHtml(title)}</title>
<meta property="og:type" content="website"><meta property="og:site_name" content="حاسبة الدهمشي الذكية">
<meta property="og:title" content="${escHtml(title)}"><meta property="og:description" content="${escHtml(desc)}">
<meta property="og:url" content="${escHtml(base + '/f/' + id)}">
<meta property="og:image" content="${base}/og-image.png"><meta property="og:image:secure_url" content="${base}/og-image.png">
<meta property="og:image:type" content="image/png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:image:alt" content="شعار حاسبة الدهمشي الذكية">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${base}/og-image.png">
<link rel="icon" href="${base}/favicon.svg">
<script>location.replace(${JSON.stringify(pdfUrl)});</script></head>
<body style="margin:0;min-height:100vh;display:grid;place-items:center;background:#f8f7f4;font-family:Tahoma,'Segoe UI',sans-serif;color:#111827;text-align:center">
<div><img src="${base}/icon-192.png" width="72" height="72" alt="" style="border-radius:18px"><h1 style="font-size:20px">${escHtml(title)}</h1><p style="color:#6b7280">${escHtml(desc)}</p>
<a href="${escHtml(pdfUrl)}" style="display:inline-block;margin-top:8px;padding:12px 22px;border-radius:12px;background:#ea580c;color:#fff;text-decoration:none;font-weight:bold">فتح الملف PDF</a></div></body></html>`);
}

const fmtDate = d => {
    try { return new Date(d).toLocaleDateString('ar-SA-u-ca-gregory-nu-latn', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'Asia/Riyadh' }); }
    catch (e) { return new Date(d).toISOString().slice(0, 10); }
};

module.exports = async (req, res) => {
    if (applyCors(req, res)) return;
    try {
        const sql = db();

        if (req.method === 'GET') {
            const id = String((req.query && req.query.id) || '').trim();
            if (!/^[A-Za-z0-9_-]{16,40}$/.test(id)) return page(res, 404, 'الملف غير موجود', 'لم نجد هذا الملف.', 'File not found.');
            const rows = await sql`SELECT name, data, kind, expires_at, (expires_at > now()) AS alive FROM shared_files WHERE id = ${id}`;
            if (!rows.length) return page(res, 404, 'الملف غير موجود', 'هذا الرابط غير صحيح أو أن الملف حُذف.', 'This file does not exist.');
            const row = rows[0];
            if (!row.alive || !row.data) {
                if (row.kind === 'quote') {
                    return page(res, 410, 'انتهت صلاحية عرض السعر',
                        `انتهت صلاحية عرض السعر هذا بتاريخ <b>${fmtDate(row.expires_at)}</b>.<br>للحصول على عرض سعر محدّث يرجى التواصل مع الفرع.`,
                        'This price quotation has expired. Please contact the branch for an updated quotation.');
                }
                return page(res, 410, 'انتهت صلاحية الملف', 'انتهت صلاحية هذا الملف ولم يعد متاحاً.', 'This file has expired.');
            }
            // link-preview robots (WhatsApp, Telegram…) get a small page with the program logo and a title;
            // people who open the link still get the PDF itself
            const raw = !!(req.query && req.query.raw);
            if (!raw && isPreviewBot(req)) return previewPage(req, res, row);
            const buf = Buffer.from(row.data, 'base64');
            res.statusCode = 200;
            res.setHeader('Content-Type', 'application/pdf');
            res.setHeader('Content-Length', buf.length);
            res.setHeader('Content-Disposition', `inline; filename*=UTF-8''${encodeURIComponent(row.name)}`);
            res.setHeader('Cache-Control', 'private, no-cache, no-store');   // always re-checked, so an expired quote stops at once
            res.setHeader('Vary', 'User-Agent');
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

        // housekeeping: expired files lose their content at once and disappear after 120 days
        // (the row is kept a while so an expired quotation's QR still says "expired" instead of "not found")
        await sql`UPDATE shared_files SET data = '' WHERE expires_at < now() AND data <> ''`;
        await sql`DELETE FROM shared_files WHERE expires_at < now() - interval '120 days'`;

        const host = req.headers['x-forwarded-host'] || req.headers.host;
        const name = safeName(body.name);

        // a quotation: the browser chose the id (it is already printed in the QR) and holds the key
        if (body.id !== undefined || body.key !== undefined) {
            const id = String(body.id || '');
            const key = String(body.key || '');
            if (!/^[A-Za-z0-9_-]{22,40}$/.test(id) || !/^[A-Za-z0-9_-]{24,64}$/.test(key)) return send(res, 400, { error: 'invalid_id' });
            let until = new Date(body.expiresAt || '');
            const max = Date.now() + MAX_QUOTE_DAYS * 86400000;
            if (isNaN(until.getTime())) until = new Date(Date.now() + 15 * 86400000);
            if (until.getTime() > max) until = new Date(max);
            if (until.getTime() < Date.now() + 3600000) until = new Date(Date.now() + 3600000);
            const kh = keyHash(key);
            const existing = await sql`SELECT key_hash FROM shared_files WHERE id = ${id}`;
            if (existing.length) {
                if (existing[0].key_hash !== kh) return send(res, 409, { error: 'id_taken' });
                await sql`UPDATE shared_files SET name = ${name}, data = ${data}, size_bytes = ${buf.length}, expires_at = ${until.toISOString()}, kind = 'quote'
                          WHERE id = ${id}`;
            } else {
                await sql`INSERT INTO shared_files (id, name, data, size_bytes, expires_at, kind, key_hash)
                          VALUES (${id}, ${name}, ${data}, ${buf.length}, ${until.toISOString()}, 'quote', ${kh})`;
            }
            return send(res, 200, { id, url: `https://${host}/f/${id}`, expiresAt: until.toISOString() });
        }

        const id = crypto.randomBytes(18).toString('base64url');
        await sql`INSERT INTO shared_files (id, name, data, size_bytes, expires_at)
                  VALUES (${id}, ${name}, ${data}, ${buf.length}, now() + make_interval(days => ${KEEP_DAYS}))`;
        return send(res, 200, { id, url: `https://${host}/f/${id}`, days: KEEP_DAYS });
    } catch (e) {
        console.error('share error', e);
        return send(res, 500, { error: 'server_error' });
    }
};
