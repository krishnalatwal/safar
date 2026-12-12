import { useState } from 'react';
import { Link } from 'react-router-dom';
import { packages, destinationBySlug, formatINR } from '../data/travel.js';

const filters = [
  { key: 'all', label: 'All trips' },
  { key: 'india', label: 'India' },
  { key: 'international', label: 'International' },
];

export default function Packages() {
  const [filter, setFilter] = useState('all');
  const shown = packages.filter(
    (p) => filter === 'all' || destinationBySlug(p.destinationSlug)?.type === filter
  );

  return (
    <>
      <section className="bg-ink pb-16 pt-36 text-cream sm:pt-44">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sand">Packages</p>
          <h1 className="mt-4 max-w-2xl font-display text-5xl font-medium leading-tight sm:text-6xl">
            Journeys, planned end to end
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-cream/80">
            Stays, transfers, guides and the experiences that matter — bundled
            into one honest price. Pick a route and we will tailor the dates
            around you.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="flex flex-wrap gap-3" role="tablist" aria-label="Filter packages">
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
              {f.label}
            </button>
          ))}
        </div>

        <div className="mt-12 space-y-8">
          {shown.map((p, i) => {
            const dest = destinationBySlug(p.destinationSlug);
            return (
              <article
                key={p.slug}
                className="group grid overflow-hidden rounded-[2rem] bg-white shadow-[0_10px_40px_rgba(14,47,44,0.08)] md:grid-cols-12"
              >
                <Link to={`/packages/${p.slug}`} className={`relative block overflow-hidden md:col-span-5 ${i % 2 ? 'md:order-2' : ''}`}>
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    className="h-64 w-full object-cover transition-transform duration-700 group-hover:scale-105 md:h-full md:min-h-80"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-cream/90 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-widest text-ink">
                    {dest?.type === 'india' ? 'India' : 'International'}
                  </span>
                </Link>
                <div className={`flex flex-col p-7 sm:p-9 md:col-span-7 ${i % 2 ? 'md:order-1' : ''}`}>
                  <p className="text-xs font-semibold uppercase tracking-widest text-clay">
                    {dest?.name} · {p.durationDays} days · {p.groupSize}
                  </p>
                  <h2 className="mt-2 font-display text-3xl font-medium leading-tight sm:text-4xl">{p.title}</h2>
                  <p className="mt-4 max-w-xl leading-relaxed text-ink/75">{p.summary}</p>
                  <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink/70">
                    <li>★ {p.rating} traveller rating</li>
                    <li>Best season: {dest?.bestSeason}</li>
                    <li>Free date changes up to 21 days prior</li>
                  </ul>
                  <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-8">
                    <p className="text-ink/70">
                      from{' '}
                      <span className="font-display text-3xl font-semibold text-pine">{formatINR(p.price)}</span>
                      <span className="text-sm"> / person, taxes included</span>
                    </p>
                    <Link
                      to={`/packages/${p.slug}`}
                      className="rounded-full bg-clay px-6 py-3 font-semibold text-cream transition-colors hover:bg-clay-dark"
                    >
                      View itinerary
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-14 text-center text-ink/70">
          Want something off-menu — honeymoon, family reunion, a route of your own?{' '}
          <Link to="/enquiry" className="font-semibold text-pine underline decoration-clay decoration-2 underline-offset-4 hover:text-clay">
            Tell us and we will build it.
          </Link>
        </p>
      </section>
    </>
  );
}
