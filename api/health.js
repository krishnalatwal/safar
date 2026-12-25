// GET /api/health — liveness + DB reachability, no secrets exposed.
import { db, usingServiceRole } from '../lib/server/supabaseAdmin.js';
import { requireMethod } from '../lib/server/rateLimit.js';

export default async function handler(req, res) {
  if (!requireMethod(req, res, 'GET')) return;
  const started = Date.now();
  let database = 'ok';
  let dbError = null;
  try {
    const { error } = await db().from('packages').select('slug').limit(1);
    if (error) { database = 'error'; dbError = error.code || error.message; }
  } catch (e) {
    database = 'error'; dbError = String(e.message || e).slice(0, 120);
  }
  return res.status(database === 'ok' ? 200 : 503).json({
    status: database === 'ok' ? 'ok' : 'degraded',
    database,
    privilegedDbAccess: usingServiceRole,
    latencyMs: Date.now() - started,
    ...(dbError ? { dbError } : {}),
    time: new Date().toISOString(),
  });
}
