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
    const key = serviceKey || publishableKey;
    client = createClient(url, key, {
      auth: { persistSession: false, autoRefreshToken: false },
      // New sb_secret_/sb_publishable_ keys are not JWTs: PostgREST wants
      // them in the apikey header only, a Bearer copy gets rejected.
      global: {
        fetch: (input, init = {}) => {
          const headers = new Headers(init.headers);
          if (key.startsWith('sb_')) headers.delete('Authorization');
          return fetch(input, { ...init, headers });
        },
      },
    });
  }
  return client;
}
