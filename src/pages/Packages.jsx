import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  destinationBySlug,
  TRIP_TYPES,
  tripTypeLabel,
} from '../data/travel.js';
import { useStore } from '../lib/store.jsx';
import { RatingLine, TagChips, WishlistButton } from '../components/ui.jsx';
import { usePageMeta } from '../lib/seo.js';

const regions = [
  { key: 'all', labelKey: 'pkgs.allTrips' },
  { key: 'india', labelKey: 'pkg.india' },
  { key: 'international', labelKey: 'pkg.international' },
];

const durations = [
  { key: 'any', labelKey: 'pkgs.anyLength', test: () => true },
  { key: 'short', labelKey: 'pkgs.upTo5', test: (p) => p.durationDays <= 5 },
  { key: 'long', labelKey: 'pkgs.sixSeven', test: (p) => p.durationDays >= 6 },
];

const budgets = [
  { key: 'any', label: (money, t) => t('pkgs.anyBudget'), test: () => true },
  { key: 'under20', label: (money, t) => t('pkgs.under', { amount: money(20000) }), test: (p) => p.price < 20000 },
  { key: 'mid', label: (money) => `${money(20000)} – ${money(35000)}`, test: (p) => p.price >= 20000 && p.price <= 35000 },
  { key: 'over35', label: (money, t) => t('pkgs.over', { amount: money(35000) }), test: (p) => p.price > 35000 },
];

function FilterGroup({ label, children }) {
  return (
    <div>
      <p className="mb-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-ink/50">{label}</p>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}

function Pill({ active, onClick, children }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
        active ? 'bg-pine text-cream' : 'bg-sand text-ink/75 hover:bg-mist hover:text-ink'
      }`}
    >
      {children}
    </button>
  );
}

export default function Packages() {
  usePageMeta(
    'Packages — Safar Travel Co.',
    'Ready-made small-group journeys with day-wise itineraries, honest prices and Saturday departures. Search and filter by region, duration, budget and trip type.'
  );
  const { money, packages, t } = useStore();
  const [query, setQuery] = useState('');
  const [region, setRegion] = useState('all');
  const [duration, setDuration] = useState('any');
  const [budget, setBudget] = useState('any');
  const [types, setTypes] = useState([]);

  const toggleType = (key) =>
    setTypes((t) => (t.includes(key) ? t.filter((x) => x !== key) : [...t, key]));

  const clearFilters = () => {
    setQuery('');
    setRegion('all');
    setDuration('any');
    setBudget('any');
    setTypes([]);
  };

  const hasFilters =
    query.trim() !== '' || region !== 'all' || duration !== 'any' || budget !== 'any' || types.length > 0;

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    const durationTest = durations.find((d) => d.key === duration).test;
    const budgetTest = budgets.find((b) => b.key === budget).test;
    return packages.filter((p) => {
      const dest = destinationBySlug(p.destinationSlug);
      if (region !== 'all' && dest?.type !== region) return false;
      if (!durationTest(p) || !budgetTest(p)) return false;
      if (types.length && !types.some((t) => p.tags.includes(t))) return false;
      if (q) {
        const haystack = [
          p.title,
          p.summary,
          dest?.name,
          dest?.places,
          ...(p.tags || []).map(tripTypeLabel),
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [query, region, duration, budget, types, packages]);

  return (
    <>
      <section className="bg-ink pb-16 pt-36 text-cream sm:pt-44">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sand">{t('pkgs.eyebrow')}</p>
          <h1 className="mt-4 max-w-2xl font-display text-5xl font-medium leading-tight sm:text-6xl">
            {t('pkgs.title')}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-cream/80">{t('pkgs.intro')}</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        {/* ---------- Search + filters ---------- */}
        <div className="rounded-[2rem] bg-white p-6 shadow-[0_10px_40px_rgba(14,47,44,0.08)] sm:p-8">
          <label htmlFor="package-search" className="sr-only">
            Search packages
          </label>
          <div className="relative">
            <svg
              viewBox="0 0 24 24"
              className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink/40"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-3.5-3.5" />
            </svg>
            <input
              id="package-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('pkgs.searchPlaceholder')}
              className="w-full rounded-full border border-ink/15 bg-cream py-3.5 pl-12 pr-5 text-ink placeholder:text-ink/40 outline-none transition focus:border-pine focus:ring-2 focus:ring-pine/25"
            />
          </div>

          <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <FilterGroup label={t('pkgs.region')}>
              {regions.map((r) => (
                <Pill key={r.key} active={region === r.key} onClick={() => setRegion(r.key)}>
                  {t(r.labelKey)}
                </Pill>
              ))}
            </FilterGroup>
            <FilterGroup label={t('pkgs.duration')}>
              {durations.map((d) => (
                <Pill key={d.key} active={duration === d.key} onClick={() => setDuration(d.key)}>
                  {t(d.labelKey)}
                </Pill>
              ))}
            </FilterGroup>
            <FilterGroup label={t('pkgs.budget')}>
              {budgets.map((b) => (
                <Pill key={b.key} active={budget === b.key} onClick={() => setBudget(b.key)}>
                  {b.label(money, t)}
                </Pill>
              ))}
            </FilterGroup>
            <FilterGroup label={t('pkgs.tripType')}>
              {TRIP_TYPES.map((t) => (
                <Pill key={t.key} active={types.includes(t.key)} onClick={() => toggleType(t.key)}>
                  {t.label}
                </Pill>
              ))}
            </FilterGroup>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-ink/10 pt-5">
            <p className="text-sm text-ink/65" aria-live="polite">
              {t('pkgs.showing', { shown: shown.length, total: packages.length })}
              {hasFilters ? t('pkgs.matchingFilters') : ''}
            </p>
            {hasFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="text-sm font-semibold text-pine underline decoration-clay decoration-2 underline-offset-4 hover:text-clay"
              >
                {t('pkgs.clearAll')}
              </button>
            )}
          </div>
        </div>

        {/* ---------- Results ---------- */}
        {shown.length === 0 ? (
          <div className="mx-auto mt-16 max-w-xl text-center">
            <p className="font-display text-5xl italic text-clay/50" aria-hidden="true">?</p>
            <h2 className="mt-4 font-display text-3xl font-medium">{t('pkgs.noneTitle')}</h2>
            <p className="mt-3 leading-relaxed text-ink/70">{t('pkgs.noneText')}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <button
                type="button"
                onClick={clearFilters}
                className="rounded-full bg-clay px-7 py-3.5 font-semibold text-cream transition-colors hover:bg-clay-dark"
              >
                {t('pkgs.clearFilters')}
              </button>
              <Link
                to="/enquiry"
                className="rounded-full border-2 border-pine px-7 py-3.5 font-semibold text-pine transition-colors hover:bg-pine hover:text-cream"
              >
                {t('pkgs.customTrip')}
              </Link>
            </div>
          </div>
        ) : (
          <div className="mt-12 space-y-8">
            {shown.map((p, i) => {
              const dest = destinationBySlug(p.destinationSlug);
              return (
                <article
                  key={p.slug}
                  className="group grid overflow-hidden rounded-[2rem] bg-white shadow-[0_10px_40px_rgba(14,47,44,0.08)] md:grid-cols-12"
                >
                  <div className={`relative overflow-hidden md:col-span-5 ${i % 2 ? 'md:order-2' : ''}`}>
                    <Link to={`/packages/${p.slug}`} className="block" aria-label={p.title}>
                      <img
                        src={p.image}
                        alt={p.title}
                        loading="lazy"
                        className="h-64 w-full object-cover transition-transform duration-700 group-hover:scale-105 md:h-full md:min-h-80"
                      />
                    </Link>
                    <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-cream/90 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-widest text-ink">
                      {dest?.type === 'india' ? t('pkg.india') : t('pkg.international')}
                    </span>
                    <WishlistButton slug={p.slug} title={p.title} className="absolute right-4 top-4" />
                  </div>
                  <div className={`flex flex-col p-7 sm:p-9 md:col-span-7 ${i % 2 ? 'md:order-1' : ''}`}>
                    <p className="text-xs font-semibold uppercase tracking-widest text-clay">
                      {dest?.name} · {t('pkg.days', { n: p.durationDays })} · {p.groupSize}
                    </p>
                    <h2 className="mt-2 font-display text-3xl font-medium leading-tight sm:text-4xl">
                      <Link to={`/packages/${p.slug}`} className="hover:text-pine">
                        {p.title}
                      </Link>
                    </h2>
                    <RatingLine pkg={p} className="mt-3 text-sm text-ink/80" />
                    <div className="mt-4">
                      <TagChips tags={p.tags} />
                    </div>
                    <p className="mt-4 max-w-xl leading-relaxed text-ink/75">{p.summary}</p>
                    <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink/70">
                      <li>{t('dest.bestSeason')}: {dest?.bestSeason}</li>
                      <li>{t('pkgs.freeChanges')}</li>
                    </ul>
                    <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-8">
                      <p className="text-ink/70">
                        {t('pkg.from')}{' '}
                        <span className="font-display text-3xl font-semibold text-pine">{money(p.price)}</span>
                        <span className="text-sm"> {t('pkg.perPersonTaxes')}</span>
                      </p>
                      <div className="flex flex-wrap gap-3">
                        <Link
                          to={`/packages/${p.slug}`}
                          className="rounded-full border-2 border-pine px-6 py-3 font-semibold text-pine transition-colors hover:bg-pine hover:text-cream"
                        >
                          {t('pkg.viewItinerary')}
                        </Link>
                        <Link
                          to={`/book/${p.slug}`}
                          className="rounded-full bg-clay px-6 py-3 font-semibold text-cream transition-colors hover:bg-clay-dark"
                        >
                          {t('pkg.bookThisTrip')}
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <p className="mt-14 text-center text-ink/70">
          {t('pkgs.offMenu')}{' '}
          <Link to="/enquiry" className="font-semibold text-pine underline decoration-clay decoration-2 underline-offset-4 hover:text-clay">
            {t('pkgs.offMenuLink')}
          </Link>
        </p>
      </section>
    </>
  );
}
