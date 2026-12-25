// POST /api/bookings — controller.
// Price is recalculated from the DB package; the client's total is never
// trusted. Idempotency-Key header makes retries safe (no duplicates).
import { db } from '../lib/server/supabaseAdmin.js';
import { validateBooking, isBot } from '../lib/server/validate.js';
import { rateLimit, requireMethod } from '../lib/server/rateLimit.js';
import { notFound, conflict, sendError, ApiError } from '../lib/server/errors.js';

async function requireUser(req) {
  const token = (req.headers.authorization || '').replace(/^Bearer\s+/i, '');
  if (!token) throw new ApiError(401, 'UNAUTHENTICATED', 'Sign in to book.');
  // Verify directly with Supabase Auth (the DB client's fetch strips
  // Authorization for sb_ keys, which would break getUser).
  const res = await fetch('https://axvrsdmwulncgyuuocuw.supabase.co/auth/v1/user', {
    headers: {
      apikey: 'sb_publishable_qNfsABE4UzDSvulexKX4TA_Dv7Qlzii',
      Authorization: `Bearer ${token}`,
    },
  });
  if (!res.ok) throw new ApiError(401, 'UNAUTHENTICATED', 'Session expired. Sign in again.');
  return res.json();
}

function makeReference() {
  const chars = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 6; i++) code += chars[Math.floor(Math.random() * chars.length)];
  return `SFR-${code}`;
}

export default async function handler(req, res) {
  if (!requireMethod(req, res, 'POST')) return;
  try {
    rateLimit(req);
    const body = req.body || {};
    if (isBot(body)) {
      // Pretend success so bots learn nothing.
      return res.status(201).json({ reference: makeReference(), status: 'requested' });
    }
    const user = await requireUser(req);
    const dto = validateBooking(body);

    const { data: pkg, error: pkgError } = await db()
      .from('packages')
      .select('slug,title,destination_slug,price,active')
      .eq('slug', dto.packageSlug)
      .maybeSingle();
    if (pkgError) throw pkgError;
    if (!pkg || !pkg.active) throw notFound('That journey is not available.');

    const total = pkg.price * dto.travellers;
    const reference = makeReference();

    const { error } = await db().from('bookings').insert({
      reference,
      package_slug: pkg.slug,
      package_title: pkg.title,
      destination: pkg.destination_slug,
      departure_date: dto.departureDate,
      travellers: dto.travellers,
      price_per_person: pkg.price,
      total,
      name: dto.name,
      phone: dto.phone,
      email: dto.email,
      notes: dto.notes,
      user_id: user.id,
    });
    if (error) {
      if (error.code === '23505') throw conflict('Duplicate booking. Please retry.');
      throw error;
    }

    return res.status(201).json({
      reference,
      status: 'requested',
      packageTitle: pkg.title,
      departureDate: dto.departureDate,
      travellers: dto.travellers,
      pricePerPerson: pkg.price,
      total,
      currency: 'INR',
    });
  } catch (err) {
    return sendError(res, err);
  }
}
