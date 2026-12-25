// POST /api/enquiries — controller.
import { db } from '../lib/server/supabaseAdmin.js';
import { validateEnquiry, isBot } from '../lib/server/validate.js';
import { rateLimit, requireMethod } from '../lib/server/rateLimit.js';
import { sendError } from '../lib/server/errors.js';

export default async function handler(req, res) {
  if (!requireMethod(req, res, 'POST')) return;
  try {
    rateLimit(req);
    const body = req.body || {};
    if (isBot(body)) return res.status(201).json({ status: 'received' });
    const dto = validateEnquiry(body);

    let packageTitle = null;
    if (dto.packageSlug) {
      const { data: pkg } = await db()
        .from('packages')
        .select('title')
        .eq('slug', dto.packageSlug)
        .maybeSingle();
      packageTitle = pkg?.title || null;
    }

    const { error } = await db().from('enquiries').insert({
      package_slug: dto.packageSlug,
      package_title: packageTitle,
      preferred_date: dto.preferredDate,
      travellers: dto.travellers,
      name: dto.name,
      phone: dto.phone,
      email: dto.email,
      message: dto.message,
    });
    if (error) throw error;
    return res.status(201).json({ status: 'received' });
  } catch (err) {
    return sendError(res, err);
  }
}
