import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../lib/auth.jsx';
import { getSupabase } from '../lib/supabase.js';
import { useStore } from '../lib/store.jsx';
import { formatINR, formatDateLong } from '../data/travel.js';

// Journey pipeline shown to the customer. Admin sets the status;
// each step explains what happens next.
const STEPS = [
  { key: 'requested', label: 'Requested', next: 'Our travel expert will call you within one working day to confirm availability.' },
  { key: 'contacted', label: 'In touch', next: 'We are discussing your trip. Keep your phone handy.' },
  { key: 'confirmed', label: 'Confirmed', next: 'Your seats are confirmed. A small advance holds them — we will share payment details on WhatsApp.' },
  { key: 'advance_paid', label: 'Advance paid', next: 'Advance received. Final itinerary and pickup details come 3 days before departure.' },
  { key: 'completed', label: 'Completed', next: 'Trip completed. We would love your review!' },
];

function StatusTimeline({ status }) {
  if (status === 'cancelled') {
    return <p className="mt-5 rounded-2xl bg-clay/10 px-5 py-4 font-medium text-clay-dark">This booking was cancelled. Talk to us on WhatsApp if that was a mistake.</p>;
  }
  const current = Math.max(0, STEPS.findIndex((s) => s.key === status));
  return (
    <div className="mt-6">
      <ol className="flex items-center" aria-label={`Booking status: ${STEPS[current].label}`}>
        {STEPS.map((s, i) => (
          <li key={s.key} className="flex flex-1 items-center last:flex-none">
            <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold ${i < current ? 'bg-pine text-cream' : i === current ? 'bg-clay text-cream ring-4 ring-clay/20' : 'bg-sand text-ink/40'}`}>
              {i < current ? '✓' : i + 1}
            </span>
            {i < STEPS.length - 1 && <span className={`h-1 flex-1 ${i < current ? 'bg-pine' : 'bg-sand'}`} />}
          </li>
        ))}
      </ol>
      <div className="mt-2 flex justify-between text-[11px] font-semibold uppercase tracking-wide text-ink/50">
        {STEPS.map((s, i) => (
          <span key={s.key} className={i === current ? 'text-clay-dark' : ''}>{s.label}</span>
        ))}
      </div>
      <p className="mt-4 rounded-2xl bg-pine/5 px-5 py-4 text-ink/80"><strong className="text-pine">What happens next:</strong> {STEPS[current].next}</p>
    </div>
  );
}

export default function MyTrips() {
  const { user, loading, openSignIn, signOut } = useAuth();
  const { findPackage } = useStore();
  const [rows, setRows] = useState(null);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    if (!user) return;
    const supabase = await getSupabase();
    const { data, error: err } = await supabase
      .from('bookings')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });
    if (err) setError('Could not load your trips. Please refresh.');
    else setRows(data || []);
  }, [user]);

  useEffect(() => { load(); }, [load]);

  // Live status: refresh when admin changes a booking.
  useEffect(() => {
    if (!user) return;
    let channel;
    getSupabase().then((supabase) => {
      channel = supabase
        .channel('my-bookings')
        .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'bookings', filter: `user_id=eq.${user.id}` }, load)
        .subscribe();
    });
    return () => { channel?.unsubscribe(); };
  }, [user, load]);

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
          <p className="text-lg text-ink/70">No bookings yet. Book a journey and it will appear here with live status.</p>
          <Link to="/packages" className="mt-6 inline-block rounded-full bg-clay px-7 py-3 font-semibold text-cream hover:bg-clay-dark">Browse journeys</Link>
        </div>
      )}

      <div className="mt-10 space-y-6">
        {rows?.map((r) => {
          const pkg = findPackage(r.package_slug);
          const waText = encodeURIComponent(`Hi Safar, about my booking ${r.reference} (${r.package_title}, ${r.departure_date ? formatDateLong(r.departure_date) : ''})`);
          return (
            <article key={r.reference} className="overflow-hidden rounded-[2rem] border border-ink/10 bg-white">
              {pkg?.image && <img src={pkg.image} alt="" className="h-44 w-full object-cover" loading="lazy" />}
              <div className="p-7">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="font-display text-2xl font-medium">{r.package_title}</h2>
                    <p className="mt-1 text-sm text-ink/55">Reference <strong className="text-pine">{r.reference}</strong> · Booked {formatDateLong(r.created_at.slice(0, 10))}</p>
                  </div>
                  <span className="rounded-full bg-pine/10 px-4 py-1.5 text-sm font-semibold capitalize text-pine">{r.status.replace('_', ' ')}</span>
                </div>

                <dl className="mt-5 grid gap-3 text-ink/75 sm:grid-cols-4">
                  <div><dt className="text-xs uppercase tracking-widest text-ink/45">Departure</dt><dd className="font-semibold text-ink">{r.departure_date ? formatDateLong(r.departure_date) : '—'}</dd></div>
                  <div><dt className="text-xs uppercase tracking-widest text-ink/45">Travellers</dt><dd className="font-semibold text-ink">{r.travellers}</dd></div>
                  <div><dt className="text-xs uppercase tracking-widest text-ink/45">Per person</dt><dd className="font-semibold text-ink">{formatINR(r.price_per_person)}</dd></div>
                  <div><dt className="text-xs uppercase tracking-widest text-ink/45">Total</dt><dd className="font-display text-xl font-semibold text-pine">{formatINR(r.total)}</dd></div>
                </dl>
                {r.notes && <p className="mt-4 text-sm text-ink/60">Your note: “{r.notes}”</p>}

                <StatusTimeline status={r.status} />

                <div className="mt-6 flex flex-wrap gap-3">
                  <a href={`https://wa.me/919650923218?text=${waText}`} target="_blank" rel="noreferrer"
                    className="rounded-full bg-pine px-6 py-3 font-semibold text-cream hover:bg-pine-dark">WhatsApp us about this trip</a>
                  {pkg && <Link to={`/packages/${pkg.slug}`} className="rounded-full border-2 border-pine px-6 py-3 font-semibold text-pine hover:bg-pine hover:text-cream">View journey & itinerary</Link>}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
