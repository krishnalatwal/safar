import { useState } from 'react';
import { Link } from 'react-router-dom';
import { destinations } from '../data/travel.js';
import { useStore } from '../lib/store.jsx';
import { usePageMeta } from '../lib/seo.js';

const filters = [
  { key: 'all', labelKey: 'dest.all' },
  { key: 'india', labelKey: 'pkg.india' },
  { key: 'international', labelKey: 'pkg.international' },
];

export default function Destinations() {
  usePageMeta(
    'Destinations — Safar Travel Co.',
    'Seven places we know by heart: the Himalaya, Kerala backwaters, Rajasthan, Goa, Bali, Dubai and Thailand. Best seasons and starting prices.'
  );
  const { money, packages, t } = useStore();
  const [filter, setFilter] = useState('all');
  const shown = destinations.filter((d) => filter === 'all' || d.type === filter);

  return (
    <>
      <section className="bg-ink pb-16 pt-36 text-cream sm:pt-44">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sand">{t('dest.eyebrow')}</p>
          <h1 className="mt-4 max-w-2xl font-display text-5xl font-medium leading-tight sm:text-6xl">
            {t('dest.title')}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-cream/80">{t('dest.intro')}</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="flex flex-wrap gap-3" role="tablist" aria-label="Filter destinations">
          {filters.map((f) => (
            <button
              key={f.key}
              type="button"
              role="tab"
              aria-selected={filter === f.key}
              onClick={() => setFilter(f.key)}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                filter === f.key
                  ? 'bg-pine text-cream'
                  : 'bg-sand text-ink/75 hover:bg-mist hover:text-ink'
              }`}
            >
              {t(f.labelKey)}
            </button>
          ))}
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((d, i) => {
            const pkg = packages.find((p) => p.destinationSlug === d.slug);
            return (
              <article
                key={d.slug}
                className={`group flex flex-col overflow-hidden rounded-[1.75rem] bg-white shadow-[0_10px_40px_rgba(14,47,44,0.08)] ${
                  i === 0 && filter === 'all' ? 'sm:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={d.image}
                    alt={d.name}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-cream/90 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-widest text-ink">
                    {d.type === 'india' ? t('pkg.india') : t('pkg.international')}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="font-display text-lg italic text-clay">{d.tagline}</p>
                  <h2 className="mt-1 font-display text-3xl font-medium">{d.name}</h2>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-ink/50">{d.places}</p>
                  <p className="mt-4 flex-1 leading-relaxed text-ink/75">{d.blurb}</p>
                  <dl className="mt-6 space-y-2 border-t border-ink/10 pt-5 text-sm">
                    <div className="flex justify-between">
                      <dt className="text-ink/55">{t('dest.bestSeason')}</dt>
                      <dd className="font-semibold">{d.bestSeason}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-ink/55">{t('dest.tripsFrom')}</dt>
                      <dd className="font-display text-lg font-semibold text-pine">{money(d.startingPrice)}</dd>
                    </div>
                  </dl>
                  {pkg && (
                    <Link
                      to={`/packages/${pkg.slug}`}
                      className="mt-6 rounded-full border-2 border-pine px-5 py-3 text-center font-semibold text-pine transition-colors hover:bg-pine hover:text-cream"
                    >
                      {t('dest.viewTrip', { n: pkg.durationDays })}
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
