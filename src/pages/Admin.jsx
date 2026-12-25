import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getSupabase, supabaseConfigured } from '../lib/supabase.js';
import { formatINR, formatDateLong } from '../data/travel.js';
import { usePageMeta } from '../lib/seo.js';

/**
 * Admin dashboard (Phase 3).
 *
 * Without Supabase env vars this is a friendly setup screen — the public
 * site is unaffected. With them, it becomes a real login (Supabase Auth)
 * + dashboard over the enquiries / bookings / packages tables. Row Level
 * Security (schema.sql) is what actually protects the data: the anon key
 * can only insert enquiries/bookings and read active packages; reading
 * the inbox and editing packages requires an authenticated user.
 */

const inputClass =
  'w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-ink placeholder:text-ink/35 outline-none transition focus:border-pine focus:ring-2 focus:ring-pine/25';
const labelClass = 'mb-2 block text-sm font-semibold text-ink/80';

const BOOKING_STATUSES = ['requested', 'contacted', 'confirmed', 'advance_paid', 'completed', 'cancelled'];
const ENQUIRY_STATUSES = ['new', 'contacted', 'closed'];

function PageShell({ eyebrow, title, intro, children }) {
  return (
    <>
      <section className="bg-ink pb-14 pt-36 text-cream sm:pt-44">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sand">{eyebrow}</p>
          <h1 className="mt-4 max-w-2xl font-display text-5xl font-medium leading-tight sm:text-6xl">{title}</h1>
          {intro && <p className="mt-5 max-w-xl text-lg leading-relaxed text-cream/80">{intro}</p>}
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">{children}</section>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Not connected yet — setup instructions                              */
/* ------------------------------------------------------------------ */

function SetupScreen() {
  const steps = [
    {
      title: 'Create a free Supabase project',
      body: 'Go to supabase.com, sign up (free, no card), and create a project named “safar”. Choose the Singapore region — it is closest to your travellers. Save the database password somewhere safe.',
    },
    {
      title: 'Run the schema',
      body: 'In the Supabase dashboard open SQL Editor → New query, paste the whole schema.sql file from this repo, and click Run. It creates the enquiries, bookings, packages and newsletter tables, locks them down with Row Level Security, and seeds the 7 packages. Re-running it is safe.',
    },
    {
      title: 'Create your admin login',
      body: 'In Supabase go to Authentication → Users → Add user, and create a user with your email and a strong password. That is the login you will use on this page. (While you are there, turn off “Allow new users to sign up” under Authentication → Providers → Email, so nobody else can register.)',
    },
    {
      title: 'Add the two env vars in Vercel',
      body: 'In Supabase, Settings → API shows your Project URL and anon/publishable key. In Vercel, open the safar project → Settings → Environment Variables and add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY with those values. Never use the service-role/secret key here.',
    },
    {
      title: 'Redeploy and come back',
      body: 'Redeploy the site (Vercel → Deployments → ⋯ → Redeploy). This page becomes a login + dashboard: enquiries and bookings land in the database (the email copy still arrives), and package prices/titles become editable here.',
    },
  ];
  return (
    <PageShell
      eyebrow="Admin"
      title="Connect Supabase to switch this on"
      intro="Right now Safar runs happily without a backend — enquiries and bookings arrive by email, and packages come from the code. Connect the free Supabase backend and this page becomes your dashboard."
    >
      <ol className="mx-auto max-w-3xl space-y-0">
        {steps.map((s, i) => (
          <li key={s.title} className="relative flex gap-6 pb-10 last:pb-0">
            {i < steps.length - 1 && (
              <span aria-hidden="true" className="absolute left-[27px] top-14 h-[calc(100%-3.5rem)] w-px bg-ink/15" />
            )}
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-pine font-display text-xl font-semibold text-cream">
              {i + 1}
            </span>
            <div className="pt-1">
              <h2 className="font-display text-2xl font-medium">{s.title}</h2>
              <p className="mt-2 max-w-xl leading-relaxed text-ink/75">{s.body}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="mx-auto mt-14 max-w-3xl rounded-[1.75rem] bg-sand/70 p-7">
        <h2 className="font-display text-2xl font-medium">Nothing breaks meanwhile</h2>
        <p className="mt-2 leading-relaxed text-ink/75">
          Until the env vars exist, the site behaves exactly as it does today.
          The full instructions also live in the repo README under
          “Connect Supabase (optional backend)”.
        </p>
        <Link
          to="/"
          className="mt-5 inline-block rounded-full bg-clay px-6 py-3 font-semibold text-cream transition-colors hover:bg-clay-dark"
        >
          Back to the site
        </Link>
      </div>
    </PageShell>
  );
}

/* ------------------------------------------------------------------ */
/* Login                                                               */
/* ------------------------------------------------------------------ */

function LoginForm({ onSignedIn }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const supabase = await getSupabase();
      const { data, error: err } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
      if (err) throw err;
      onSignedIn(data.session);
    } catch (err) {
      setError(
        err?.message === 'Invalid login credentials'
          ? 'That email and password do not match an admin user. Check both and try again.'
          : `Could not sign in: ${err?.message || 'unknown error'}`
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <PageShell
      eyebrow="Admin"
      title="Welcome back"
      intro="Sign in with the admin user you created in Supabase Authentication."
    >
      <form onSubmit={onSubmit} className="mx-auto max-w-md space-y-6" noValidate>
        <div>
          <label htmlFor="admin-email" className={labelClass}>Email</label>
          <input
            id="admin-email"
            type="email"
            autoComplete="username"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="admin-password" className={labelClass}>Password</label>
          <input
            id="admin-password"
            type="password"
            autoComplete="current-password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={inputClass}
          />
        </div>
        {error && (
          <p className="rounded-2xl border border-clay/40 bg-clay/10 p-4 font-medium text-clay-dark" role="alert">
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={busy}
          className="w-full rounded-full bg-clay px-8 py-4 text-lg font-semibold text-cream transition-colors hover:bg-clay-dark disabled:cursor-not-allowed disabled:opacity-60"
        >
          {busy ? 'Signing in…' : 'Sign in'}
        </button>
      </form>
    </PageShell>
  );
}

/* ------------------------------------------------------------------ */
/* Dashboard                                                           */
/* ------------------------------------------------------------------ */

function StatusSelect({ value, options, onChange, label }) {
  return (
    <select
      aria-label={label}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="rounded-full border border-ink/15 bg-cream px-3 py-1.5 text-sm font-semibold capitalize text-ink outline-none focus:border-pine"
    >
      {options.map((o) => (
        <option key={o} value={o}>
          {o}
        </option>
      ))}
    </select>
  );
}

function EmptyState({ children }) {
  return (
    <div className="rounded-[1.75rem] border border-dashed border-ink/20 px-6 py-14 text-center text-ink/65">
      {children}
    </div>
  );
}

function BookingsTab({ rows, onStatus }) {
  if (!rows.length)
    return <EmptyState>No bookings yet. When a traveller confirms a trip on the site, it lands here (and in your email).</EmptyState>;
  return (
    <div className="overflow-x-auto rounded-[1.75rem] bg-white shadow-[0_10px_40px_rgba(14,47,44,0.08)]">
      <table className="w-full min-w-[820px] text-left text-sm">
        <thead>
          <tr className="border-b border-ink/10 text-xs uppercase tracking-widest text-ink/50">
            <th className="px-6 py-4 font-semibold">Reference</th>
            <th className="px-6 py-4 font-semibold">Journey</th>
            <th className="px-6 py-4 font-semibold">Departure</th>
            <th className="px-6 py-4 font-semibold">Traveller</th>
            <th className="px-6 py-4 font-semibold">Total</th>
            <th className="px-6 py-4 font-semibold">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-ink/8">
          {rows.map((b) => (
            <tr key={b.id} className="align-top">
              <td className="px-6 py-4 font-display font-semibold text-pine">{b.reference}</td>
              <td className="px-6 py-4">
                <span className="font-semibold">{b.package_title}</span>
                <span className="block text-ink/55">{b.travellers} traveller{b.travellers === 1 ? '' : 's'}</span>
              </td>
              <td className="whitespace-nowrap px-6 py-4">{b.departure_date ? formatDateLong(b.departure_date) : '—'}</td>
              <td className="px-6 py-4">
                <span className="font-semibold">{b.name}</span>
                <span className="block text-ink/55">{b.phone}</span>
                <span className="block text-ink/55">{b.email}</span>
                {b.notes && <span className="mt-1 block max-w-xs text-ink/65">“{b.notes}”</span>}
              </td>
              <td className="whitespace-nowrap px-6 py-4 font-semibold">{b.total ? formatINR(b.total) : '—'}</td>
              <td className="px-6 py-4">
                <StatusSelect
                  label={`Status for booking ${b.reference}`}
                  value={b.status}
                  options={BOOKING_STATUSES}
                  onChange={(v) => onStatus(b.id, v)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function EnquiriesTab({ rows, onStatus }) {
  if (!rows.length)
    return <EmptyState>No enquiries yet. Custom-trip requests from the Plan-my-trip form will appear here.</EmptyState>;
  return (
    <div className="overflow-x-auto rounded-[1.75rem] bg-white shadow-[0_10px_40px_rgba(14,47,44,0.08)]">
      <table className="w-full min-w-[820px] text-left text-sm">
        <thead>
          <tr className="border-b border-ink/10 text-xs uppercase tracking-widest text-ink/50">
            <th className="px-6 py-4 font-semibold">Received</th>
            <th className="px-6 py-4 font-semibold">Journey</th>
            <th className="px-6 py-4 font-semibold">Preferred date</th>
            <th className="px-6 py-4 font-semibold">Traveller</th>
            <th className="px-6 py-4 font-semibold">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-ink/8">
          {rows.map((e) => (
            <tr key={e.id} className="align-top">
              <td className="whitespace-nowrap px-6 py-4 text-ink/65">
                {e.created_at ? new Date(e.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '—'}
              </td>
              <td className="px-6 py-4">
                <span className="font-semibold">{e.package_title || 'Custom trip'}</span>
                <span className="block text-ink/55">{e.travellers} traveller{e.travellers === 1 ? '' : 's'}</span>
                {e.message && <span className="mt-1 block max-w-xs text-ink/65">“{e.message}”</span>}
              </td>
              <td className="whitespace-nowrap px-6 py-4">{e.preferred_date ? formatDateLong(e.preferred_date) : '—'}</td>
              <td className="px-6 py-4">
                <span className="font-semibold">{e.name}</span>
                <span className="block text-ink/55">{e.phone}</span>
                <span className="block text-ink/55">{e.email}</span>
              </td>
              <td className="px-6 py-4">
                <StatusSelect
                  label={`Status for enquiry from ${e.name}`}
                  value={e.status}
                  options={ENQUIRY_STATUSES}
                  onChange={(v) => onStatus(e.id, v)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function PackagesTab({ rows, onSave }) {
  const [drafts, setDrafts] = useState({});
  const [savingId, setSavingId] = useState(null);
  const [savedId, setSavedId] = useState(null);

  const draftFor = (row) => drafts[row.id] || { title: row.title, price: row.price, active: row.active };
  const setDraft = (row, patch) =>
    setDrafts((d) => ({ ...d, [row.id]: { ...draftFor(row), ...patch } }));

  async function save(row) {
    const draft = draftFor(row);
    setSavingId(row.id);
    setSavedId(null);
    const ok = await onSave(row.id, {
      title: draft.title.trim() || row.title,
      price: Math.max(0, Number(draft.price) || 0),
      active: draft.active,
    });
    setSavingId(null);
    if (ok) {
      setSavedId(row.id);
      setDrafts((d) => {
        const next = { ...d };
        delete next[row.id];
        return next;
      });
    }
  }

  if (!rows.length)
    return (
      <EmptyState>
        No packages in the database yet. Run <code className="font-semibold">schema.sql</code> in the
        Supabase SQL editor — it seeds the 7 journeys, and they will appear here for editing.
      </EmptyState>
    );

  return (
    <div className="space-y-4">
      <p className="text-ink/70">
        Edit a title or price and save — the live site picks it up on the next
        page load. Switch a package off to hide it without deleting it.
      </p>
      {rows.map((row) => {
        const draft = draftFor(row);
        const dirty =
          draft.title !== row.title || Number(draft.price) !== row.price || draft.active !== row.active;
        return (
          <div
            key={row.id}
            className="flex flex-col gap-4 rounded-[1.75rem] bg-white p-6 shadow-[0_10px_40px_rgba(14,47,44,0.08)] sm:flex-row sm:items-end"
          >
            <img src={row.image} alt="" className="hidden h-20 w-28 shrink-0 rounded-2xl object-cover md:block" />
            <div className="min-w-0 flex-1">
              <label htmlFor={`pkg-title-${row.id}`} className="mb-1.5 block text-xs font-semibold uppercase tracking-widest text-ink/50">
                Title · /packages/{row.slug}
              </label>
              <input
                id={`pkg-title-${row.id}`}
                type="text"
                value={draft.title}
                onChange={(e) => setDraft(row, { title: e.target.value })}
                className={inputClass}
              />
            </div>
            <div className="w-full sm:w-40">
              <label htmlFor={`pkg-price-${row.id}`} className="mb-1.5 block text-xs font-semibold uppercase tracking-widest text-ink/50">
                Price ₹ / person
              </label>
              <input
                id={`pkg-price-${row.id}`}
                type="number"
                min="0"
                step="1"
                value={draft.price}
                onChange={(e) => setDraft(row, { price: e.target.value })}
                className={inputClass}
              />
            </div>
            <label className="flex cursor-pointer items-center gap-2.5 pb-3 font-semibold text-ink/80">
              <input
                type="checkbox"
                checked={draft.active}
                onChange={(e) => setDraft(row, { active: e.target.checked })}
                className="h-5 w-5 accent-[#14524c]"
              />
              Live
            </label>
            <div className="pb-1">
              <button
                type="button"
                disabled={!dirty || savingId === row.id}
                onClick={() => save(row)}
                className="rounded-full bg-clay px-6 py-3 font-semibold text-cream transition-colors hover:bg-clay-dark disabled:cursor-not-allowed disabled:opacity-40"
              >
                {savingId === row.id ? 'Saving…' : 'Save'}
              </button>
              {savedId === row.id && (
                <span className="ml-3 font-medium text-pine" role="status">Saved ✓</span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function Dashboard({ session, onSignOut }) {
  const [tab, setTab] = useState('bookings');
  const [data, setData] = useState({ bookings: null, enquiries: null, packages: null });
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setError('');
    try {
      const supabase = await getSupabase();
      const [bookings, enquiries, packages] = await Promise.all([
        supabase.from('bookings').select('*').order('created_at', { ascending: false }),
        supabase.from('enquiries').select('*').order('created_at', { ascending: false }),
        supabase.from('packages').select('*').order('sort_order', { ascending: true }),
      ]);
      const failed = [bookings, enquiries, packages].find((r) => r.error);
      if (failed) throw failed.error;
      setData({
        bookings: bookings.data || [],
        enquiries: enquiries.data || [],
        packages: packages.data || [],
      });
    } catch (err) {
      setError(
        `Could not load dashboard data: ${err?.message || 'unknown error'}. ` +
          'If the tables do not exist yet, run schema.sql in the Supabase SQL editor.'
      );
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function updateRow(table, id, patch) {
    try {
      const supabase = await getSupabase();
      const { error: err } = await supabase.from(table).update(patch).eq('id', id);
      if (err) throw err;
      setData((d) => ({
        ...d,
        [table]: d[table].map((r) => (r.id === id ? { ...r, ...patch } : r)),
      }));
      return true;
    } catch (err) {
      setError(`Could not save that change: ${err?.message || 'unknown error'}`);
      return false;
    }
  }

  const tabs = [
    { key: 'bookings', label: 'Bookings', count: data.bookings?.length },
    { key: 'enquiries', label: 'Enquiries', count: data.enquiries?.length },
    { key: 'packages', label: 'Packages', count: data.packages?.length },
  ];
  const loading = data.bookings === null && !error;

  return (
    <PageShell eyebrow="Admin dashboard" title="Namaste, boss">
      <div className="-mt-4 mb-10 flex flex-wrap items-center justify-between gap-4">
        <p className="text-ink/70">
          Signed in as <span className="font-semibold text-ink">{session?.user?.email}</span>
        </p>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={load}
            className="rounded-full border-2 border-pine px-5 py-2.5 font-semibold text-pine transition-colors hover:bg-pine hover:text-cream"
          >
            Refresh
          </button>
          <button
            type="button"
            onClick={onSignOut}
            className="rounded-full bg-ink px-5 py-2.5 font-semibold text-cream transition-colors hover:bg-pine"
          >
            Sign out
          </button>
        </div>
      </div>

      <div className="mb-8 flex flex-wrap gap-3" role="tablist" aria-label="Dashboard sections">
        {tabs.map((t) => (
          <button
            key={t.key}
            type="button"
            role="tab"
            aria-selected={tab === t.key}
            onClick={() => setTab(t.key)}
            className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
              tab === t.key ? 'bg-pine text-cream' : 'bg-sand text-ink/75 hover:bg-mist hover:text-ink'
            }`}
          >
            {t.label}
            {typeof t.count === 'number' && <span className="ml-2 opacity-70">{t.count}</span>}
          </button>
        ))}
      </div>

      {error && (
        <div className="mb-8 rounded-2xl border border-clay/40 bg-clay/10 p-5 text-ink/85" role="alert">
          <p className="font-semibold text-clay-dark">Something needs attention</p>
          <p className="mt-1">{error}</p>
        </div>
      )}

      {loading ? (
        <p className="py-16 text-center font-display text-2xl italic text-ink/60">Loading your dashboard…</p>
      ) : (
        <>
          {tab === 'bookings' && (
            <BookingsTab rows={data.bookings || []} onStatus={(id, v) => updateRow('bookings', id, { status: v })} />
          )}
          {tab === 'enquiries' && (
            <EnquiriesTab rows={data.enquiries || []} onStatus={(id, v) => updateRow('enquiries', id, { status: v })} />
          )}
          {tab === 'packages' && (
            <PackagesTab rows={data.packages || []} onSave={(id, patch) => updateRow('packages', id, patch)} />
          )}
        </>
      )}
    </PageShell>
  );
}

/* ------------------------------------------------------------------ */

export default function Admin() {
  usePageMeta('Admin — Safar Travel Co.', 'Safar admin dashboard.');
  const [session, setSession] = useState(undefined); // undefined = checking

  useEffect(() => {
    if (!supabaseConfigured) return;
    let unsubscribe = () => {};
    let cancelled = false;
    getSupabase().then((supabase) => {
      if (!supabase || cancelled) return;
      supabase.auth.getSession().then(({ data }) => {
        if (!cancelled) setSession(data.session);
      });
      const { data } = supabase.auth.onAuthStateChange((_event, nextSession) => {
        if (!cancelled) setSession(nextSession);
      });
      unsubscribe = () => data.subscription.unsubscribe();
    });
    return () => {
      cancelled = true;
      unsubscribe();
    };
  }, []);

  if (!supabaseConfigured) return <SetupScreen />;

  if (session === undefined) {
    return (
      <PageShell eyebrow="Admin" title="One moment…">
        <p className="py-10 text-center font-display text-2xl italic text-ink/60">Checking your session…</p>
      </PageShell>
    );
  }

  if (!session) return <LoginForm onSignedIn={setSession} />;

  // One admin only. Everyone else is a customer — send them to My Trips.
  const ADMIN_EMAIL = 'krishnalatwal.official@gmail.com';
  if (session.user?.email !== ADMIN_EMAIL) {
    return (
      <PageShell eyebrow="Admin" title="Staff only">
        <div className="mx-auto max-w-md py-10 text-center">
          <p className="text-lg text-ink/70">
            You are signed in as <strong className="text-ink">{session.user?.email}</strong>.
            This area is for Safar staff. Your bookings live in My Trips.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/my-trips" className="rounded-full bg-clay px-7 py-3 font-semibold text-cream hover:bg-clay-dark">Go to My Trips</Link>
            <button type="button" onClick={async () => { const supabase = await getSupabase(); await supabase?.auth.signOut(); setSession(null); }}
              className="rounded-full border-2 border-pine px-7 py-3 font-semibold text-pine hover:bg-pine hover:text-cream">Sign out</button>
          </div>
        </div>
      </PageShell>
    );
  }

  return (
    <Dashboard
      session={session}
      onSignOut={async () => {
        const supabase = await getSupabase();
        await supabase?.auth.signOut();
        setSession(null);
      }}
    />
  );
}
