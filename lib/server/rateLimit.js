// Best-effort in-memory rate limit per IP (filter/interceptor layer).
// Serverless instances are ephemeral, so this blunts bursts rather than
// guaranteeing a hard cap — durable limiting belongs in the DB/edge.
import { tooMany } from './errors.js';

const WINDOW_MS = 60_000;
const MAX = 10;
const hits = new Map();

export function rateLimit(req) {
  const ip =
    (req.headers['x-forwarded-for'] || '').split(',')[0].trim() ||
    req.socket?.remoteAddress ||
    'unknown';
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX) throw tooMany();
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
}

export function requireMethod(req, res, method) {
  if (req.method === method) return true;
  res.setHeader('Allow', method);
  res.status(405).json({
    error: { code: 'METHOD_NOT_ALLOWED', message: `Use ${method}.` },
  });
  return false;
}
