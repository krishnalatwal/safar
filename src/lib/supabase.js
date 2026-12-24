/**
 * Optional Supabase backend (Phase 3).
 *
 * The site works fully without it: if VITE_SUPABASE_URL /
 * VITE_SUPABASE_ANON_KEY are absent, `supabaseConfigured` is false, every
 * function here is a no-op, and the site behaves exactly as Phase 2 —
 * static package data, FormSubmit email for enquiries/bookings.
 *
 * When the env vars are present (see README "Connect Supabase"):
 *   - enquiries, bookings and newsletter signups are ALSO saved to the DB
 *     (the FormSubmit email copy still goes out),
 *   - packages load from the DB (static data is the fallback on error),
 *   - /admin becomes a real login + dashboard.
 *
 * Only the anon/publishable key is ever used here — Row Level Security in
 * schema.sql decides what it may do. Never put the service-role/secret
 * key in frontend code or env vars.
 */

// Publishable key is public by design; RLS decides what it may do.
const url = import.meta.env.VITE_SUPABASE_URL || 'https://axvrsdmwulncgyuuocuw.supabase.co';
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_qNfsABE4UzDSvulexKX4TA_Dv7Qlzii';

export const supabaseConfigured = Boolean(url && anonKey);

let clientPromise = null;

/**
 * Lazily create the Supabase client (dynamic import keeps ~100 kB of
 * supabase-js out of the bundle when the backend is not connected).
 * Returns null when not configured.
 */
export function getSupabase() {
  if (!supabaseConfigured) return Promise.resolve(null);
  if (!clientPromise) {
    clientPromise = import('@supabase/supabase-js').then(({ createClient }) =>
      createClient(url, anonKey)
    );
  }
  return clientPromise;
}

/** Insert a row; resolves true on success, false otherwise. Never throws. */
async function insertRow(table, row) {
  try {
    const supabase = await getSupabase();
    if (!supabase) return false;
    const { error } = await supabase.from(table).insert(row);
    if (error) {
      console.warn(`Safar: could not save to ${table}:`, error.message);
      return false;
    }
    return true;
  } catch (err) {
    console.warn(`Safar: could not save to ${table}:`, err);
    return false;
  }
}

export const saveEnquiry = (row) => insertRow('enquiries', row);
export const saveBooking = (row) => insertRow('bookings', row);
export const saveNewsletterSignup = (email) =>
  insertRow('newsletter_signups', { email });

/**
 * Fetch active packages from the DB, mapped to the same shape as the
 * static data in data/travel.js. Resolves null when not configured,
 * empty, or on any error — callers keep the static data in that case.
 */
export async function fetchDbPackages() {
  try {
    const supabase = await getSupabase();
    if (!supabase) return null;
    const { data, error } = await supabase
      .from('packages')
      .select('*')
      .eq('active', true)
      .order('sort_order', { ascending: true });
    if (error || !data?.length) return null;
    return data.map(mapDbPackage);
  } catch {
    return null;
  }
}

/** DB row (snake_case) -> package object used across the site. */
export function mapDbPackage(row) {
  return {
    slug: row.slug,
    destinationSlug: row.destination_slug,
    title: row.title,
    durationDays: row.duration_days,
    price: row.price,
    groupSize: row.group_size,
    image: row.image,
    summary: row.summary,
    itinerary: Array.isArray(row.itinerary) ? row.itinerary : [],
    inclusions: Array.isArray(row.inclusions) ? row.inclusions : [],
    exclusions: Array.isArray(row.exclusions) ? row.exclusions : [],
    tags: Array.isArray(row.tags) ? row.tags : [],
  };
}
