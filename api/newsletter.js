// POST /api/newsletter — controller. Duplicate signup is a success.
import { db } from '../lib/server/supabaseAdmin.js';
import { validateNewsletter, isBot } from '../lib/server/validate.js';
import { rateLimit, requireMethod } from '../lib/server/rateLimit.js';
import { sendError } from '../lib/server/errors.js';

export default async function handler(req, res) {
  if (!requireMethod(req, res, 'POST')) return;
  try {
    rateLimit(req);
    const body = req.body || {};
    if (isBot(body)) return res.status(201).json({ status: 'subscribed' });
    const { email } = validateNewsletter(body);
    const { error } = await db().from('newsletter_signups').insert({ email });
    if (error && error.code !== '23505') throw error;
    return res.status(201).json({ status: 'subscribed' });
  } catch (err) {
    return sendError(res, err);
  }
}
