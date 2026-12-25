import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../lib/auth.jsx';
import { getSupabase } from '../lib/supabase.js';
import { formatINR, formatDateLong } from '../data/travel.js';

const STATUS_LABEL = {
  requested: 'Requested — awaiting confirmation',
  contacted: 'We are in touch',
  confirmed: 'Confirmed',
  advance_paid: 'Advance paid — seats held',
  completed: 'Trip completed',
  cancelled: 'Cancelled',
};

export default function MyTrips() {
  const { user, loading, openSignIn, signOut } = useAuth();
  const [rows, setRows] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user) return;
    getSupabase().then(async (supabase) => {
      const { data, error: err } = await supabase
        .from('bookings')
        .select('reference,package_title,destination,departure_date,travellers,total,status,created_at')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });
      if (err) setError('Could not load your trips. Please refresh.');
      else setRows(data || []);
    });
  }, [user]);

  if (loading) return <section className="mx-auto max-w-3xl px-5 pb-28 pt-40 text-ink/60">Loading…</section>;

  if (!user) {
    return (
      <section className="mx-auto max-w-3xl px-5 pb-28 pt-40 text-center sm:pt-44">
        <h1 className="font-display text-4xl font-medium sm:text-5xl">My Trips</h1>
        <p className="mx-auto mt-5 max-w-md text-lg text-ink/70">Sign in to see your bookings and track their status.</p>
        <button type="button" onClick={() => openSignIn('Sign in to see your trips', '/my-trips')}
          className="mt-8 rounded-full bg-clay px-8 py-3.5 font-semibold text-cream hover:bg-clay-dark">Sign in</button>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-4xl px-5 pb-28 pt-36 sm:px-8 sm:pt-44">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-clay">Your account</p>
          <h1 className="mt-3 font-display text-4xl font-medium sm:text-5xl">My Trips</h1>
          <p className="mt-2 text-ink/60">{user.email}</p>
        </div>
        <button type="button" onClick={signOut} className="rounded-full border-2 border-pine px-5 py-2.5 font-semibold text-pine hover:bg-pine hover:text-cream">Sign out</button>
      </div>

      {error && <p className="mt-8 rounded-2xl bg-clay/10 p-5 text-clay-dark" role="alert">{error}</p>}
      {rows === null && !error && <p className="mt-10 text-ink/60">Loading your trips…</p>}
      {rows?.length === 0 && (
        <div className="mt-10 rounded-[2rem] border-2 border-dashed border-pine/30 bg-white p-10 text-center">
          <p className="text-lg text-ink/70">No bookings yet. Your journeys will appear here with live status.</p>
          <Link to="/packages" className="mt-6 inline-block rounded-full bg-clay px-7 py-3 font-semibold text-cream hover:bg-clay-dark">Browse journeys</Link>
        </div>
      )}
      <div className="mt-10 space-y-5">
        {rows?.map((r) => (
          <article key={r.reference} className="rounded-[2rem] border border-ink/10 bg-white p-7">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="font-display text-2xl font-medium">{r.package_title}</h2>
                <p className="mt-1 text-sm text-ink/55">Reference <strong className="text-pine">{r.reference}</strong></p>
              </div>
              <span className="rounded-full bg-pine/10 px-4 py-1.5 text-sm font-semibold text-pine">
                {STATUS_LABEL[r.status] || r.status}
              </span>
            </div>
            <dl className="mt-5 grid gap-2 text-ink/75 sm:grid-cols-3">
              <div><dt className="text-xs uppercase tracking-widest text-ink/45">Departure</dt><dd className="font-semibold text-ink">{r.departure_date ? formatDateLong(r.departure_date) : '—'}</dd></div>
              <div><dt className="text-xs uppercase tracking-widest text-ink/45">Travellers</dt><dd className="font-semibold text-ink">{r.travellers}</dd></div>
              <div><dt className="text-xs uppercase tracking-widest text-ink/45">Total</dt><dd className="font-semibold text-ink">{formatINR(r.total)}</dd></div>
            </dl>
          </article>
        ))}
      </div>
    </section>
  );
}
