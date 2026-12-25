// Server-side Supabase client (repository layer).
// Uses the service-role key from Vercel env — never shipped to the browser.
// Falls back to the publishable key so the API still works before the
// service-role key is configured (RLS then applies as before).
import { createClient } from '@supabase/supabase-js';

const url =
  process.env.SUPABASE_URL || 'https://axvrsdmwulncgyuuocuw.supabase.co';
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const publishableKey =
  process.env.SUPABASE_PUBLISHABLE_KEY ||
  'sb_publishable_qNfsABE4UzDSvulexKX4TA_Dv7Qlzii';

export const usingServiceRole = Boolean(serviceKey);

let client = null;
export function db() {
  if (!client) {
    client = createClient(url, serviceKey || publishableKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
  }
  return client;
}
