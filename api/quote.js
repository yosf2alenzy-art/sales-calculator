// Central sequential quote numbers
// POST /api/quote -> { number }   e.g. { number: 1001 } shown as QD-1001
// The counter lives in stats_counters (kind = 'quote') and is incremented atomically,
// so two staff opening a quote at the same moment never get the same number.
// Each device (hashed IP) may take at most 60 numbers per hour to stop abuse.
const crypto = require('crypto');
const { db, applyCors, send, clientIp } = require('./_lib');

const FIRST_NUMBER = 1001;
const MAX_PER_HOUR = 60;

function ipHash(ip) {
    return crypto.createHmac('sha256', process.env.AUTH_SECRET || 'stats').update(String(ip)).digest('hex').slice(0, 32);
}

module.exports = async (req, res) => {
    if (applyCors(req, res)) return;
    if (req.method !== 'POST') return send(res, 405, { error: 'method_not_allowed' });
    try {
        const sql = db();
        const h = ipHash(clientIp(req));
        const recent = await sql`SELECT COUNT(*)::int AS n FROM stats_hits
            WHERE kind = 'quote' AND ip_hash = ${h} AND at > now() - interval '1 hour'`;
        if (recent[0].n >= MAX_PER_HOUR) return send(res, 429, { error: 'too_many_requests' });

        await sql`INSERT INTO stats_hits (kind, ip_hash) VALUES ('quote', ${h})`;
        const rows = await sql`INSERT INTO stats_counters (kind, count) VALUES ('quote', ${FIRST_NUMBER})
            ON CONFLICT (kind) DO UPDATE SET count = stats_counters.count + 1, updated_at = now()
            RETURNING count`;
        return send(res, 200, { number: Number(rows[0].count) });
    } catch (e) {
        console.error('quote error', e);
        return send(res, 500, { error: 'server_error' });
    }
};
