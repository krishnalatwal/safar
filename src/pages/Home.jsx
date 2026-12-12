import { Link } from 'react-router-dom';
import {
  HERO_IMAGE,
  STORY_IMAGE,
  CTA_IMAGE,
  destinations,
  packages,
  testimonials,
  formatINR,
  destinationBySlug,
} from '../data/travel.js';

const featured = ['kerala', 'rajasthan', 'bali'].map((s) => destinations.find((d) => d.slug === s));
const popular = packages.slice(0, 4);

const whyPoints = [
  {
    n: '01',
    title: 'Small groups, always',
    text: 'Never more than 16 travellers, usually fewer. You will know everyone’s name by day two — and the guide will know yours.',
  },
  {
    n: '02',
    title: 'Guides who live there',
    text: 'Our trip leaders are from the places you are visiting. The best chai stop, the quiet viewpoint, the festival nobody puts in brochures — they know.',
  },
  {
    n: '03',
    title: 'Honest pricing',
    text: 'The price you see includes taxes, stays, transfers and the experiences listed. No “optional” surprises sprung on you mid-trip.',
  },
  {
    n: '04',
    title: 'Flexible to the end',
    text: 'Free date changes up to 21 days before departure, and a real human on the phone from booking to homecoming.',
  },
];

export default function Home() {
  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-ink text-cream">
        <img
          src={HERO_IMAGE}
          alt="A Himalayan peak above a sea of cloud at dawn"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-ink/30" />
        <div className="relative mx-auto w-full max-w-6xl px-5 pb-16 pt-40 sm:px-8 sm:pb-20">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sand">
            Small-group journeys · India &amp; beyond
          </p>
          <h1 className="mt-5 max-w-3xl font-display text-5xl font-medium leading-[1.04] sm:text-7xl">
            India, the <em className="italic text-sand">slow</em> way.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream/85">
            Houseboats in Kerala, forts in Rajasthan, passes in the Himalaya —
            and a few beloved detours to Bali, Dubai and Thailand. Planned by
            people who have actually been.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              to="/packages"
              className="rounded-full bg-clay px-7 py-3.5 font-semibold text-cream transition-colors hover:bg-clay-dark"
            >
              Explore packages
            </Link>
            <Link
              to="/destinations"
              className="rounded-full border border-cream/50 px-7 py-3.5 font-semibold text-cream backdrop-blur-sm transition-colors hover:bg-cream hover:text-ink"
            >
              Browse destinations
            </Link>
          </div>
          <dl className="mt-14 grid max-w-2xl grid-cols-3 gap-6 border-t border-cream/25 pt-6">
            {[
              ['12k+', 'travellers hosted'],
              ['4.9 / 5', 'average trip rating'],
              ['7', 'hand-built routes'],
            ].map(([v, l]) => (
              <div key={l}>
                <dt className="sr-only">{l}</dt>
                <dd className="font-display text-3xl font-medium">{v}</dd>
                <dd className="mt-1 text-sm text-cream/70">{l}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ---------- Featured destinations ---------- */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-clay">Where to next</p>
            <h2 className="mt-3 font-display text-4xl font-medium sm:text-5xl">Featured destinations</h2>
          </div>
          <Link to="/destinations" className="font-semibold text-pine underline decoration-clay decoration-2 underline-offset-8 hover:text-clay">
            See all 7 destinations
          </Link>
        </div>

        <div className="mt-14 space-y-16 sm:space-y-24">
          {featured.map((d, i) => (
            <article
              key={d.slug}
              className={`grid items-center gap-8 md:grid-cols-12 md:gap-12 ${i % 2 ? '' : ''}`}
            >
              <Link
                to="/destinations"
                className={`group relative block overflow-hidden rounded-[2rem] md:col-span-7 ${i % 2 ? 'md:order-2' : ''}`}
              >
                <img
                  src={d.image}
                  alt={d.name}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute left-5 top-5 rounded-full bg-cream/90 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-ink">
                  {d.type === 'india' ? 'India' : 'International'}
                </span>
              </Link>
              <div className={`md:col-span-5 ${i % 2 ? 'md:order-1' : ''}`}>
                <p className="font-display text-xl italic text-clay">{d.tagline}</p>
                <h3 className="mt-2 font-display text-4xl font-medium">{d.name}</h3>
                <p className="mt-1 text-sm font-medium uppercase tracking-widest text-ink/50">{d.places}</p>
                <p className="mt-5 leading-relaxed text-ink/75">{d.blurb}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {d.highlights.map((h) => (
                    <li key={h} className="rounded-full bg-sand px-3.5 py-1.5 text-sm font-medium text-ink/80">
                      {h}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-ink/70">
                  Best season <span className="font-semibold text-ink">{d.bestSeason}</span>
                  {' · '}from <span className="font-display text-2xl font-semibold text-pine">{formatINR(d.startingPrice)}</span>
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ---------- Why Safar ---------- */}
      <section className="bg-sand/60">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-clay">Why travel with Safar</p>
            <h2 className="mt-3 font-display text-4xl font-medium leading-tight sm:text-5xl">
              Trips that feel <em className="italic text-pine">handmade</em>, because they are.
            </h2>
            <img
              src={STORY_IMAGE}
              alt="A road winding through open country at golden hour"
              loading="lazy"
              className="mt-10 aspect-[4/3] w-full rounded-[2rem] object-cover"
            />
          </div>
          <ol className="divide-y divide-ink/10">
            {whyPoints.map((p) => (
              <li key={p.n} className="flex gap-6 py-8 first:pt-2">
                <span className="font-display text-2xl italic text-clay">{p.n}</span>
                <div>
                  <h3 className="font-display text-2xl font-medium">{p.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink/75">{p.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Popular packages ---------- */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-clay">Most loved</p>
            <h2 className="mt-3 font-display text-4xl font-medium sm:text-5xl">Popular packages</h2>
          </div>
          <Link to="/packages" className="font-semibold text-pine underline decoration-clay decoration-2 underline-offset-8 hover:text-clay">
            See all packages
          </Link>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {popular.map((p) => (
            <Link
              key={p.slug}
              to={`/packages/${p.slug}`}
              className="group flex flex-col overflow-hidden rounded-[1.75rem] bg-white shadow-[0_10px_40px_rgba(14,47,44,0.08)] transition-transform duration-300 hover:-translate-y-1.5"
            >
              <div className="relative overflow-hidden">
                <img
                  src={p.image}
                  alt={p.title}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute bottom-4 left-4 rounded-full bg-ink/70 px-3.5 py-1.5 text-xs font-semibold text-cream backdrop-blur">
                  {p.durationDays} days
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-semibold uppercase tracking-widest text-clay">
                  {destinationBySlug(p.destinationSlug)?.name}
                </p>
                <h3 className="mt-2 font-display text-[1.35rem] font-medium leading-snug">{p.title}</h3>
                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-ink/70">{p.summary}</p>
                <p className="mt-auto pt-5 text-ink/70">
                  from <span className="font-display text-2xl font-semibold text-pine">{formatINR(p.price)}</span>
                  <span className="text-sm"> / person</span>
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ---------- Testimonials ---------- */}
      <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-8 sm:pb-28">
        <div className="rule" />
        <p className="mt-16 text-center text-xs font-semibold uppercase tracking-[0.3em] text-clay">
          From the road
        </p>
        <h2 className="mt-3 text-center font-display text-4xl font-medium sm:text-5xl">
          Travellers, in their own words
        </h2>
        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure key={t.name} className="flex flex-col">
              <span aria-hidden="true" className="font-display text-6xl leading-none text-clay/40">“</span>
              <blockquote className="-mt-4 flex-1 font-display text-xl italic leading-relaxed text-ink/90">
                {t.quote}
              </blockquote>
              <figcaption className="mt-6">
                <p className="font-semibold">{t.name}</p>
                <p className="text-sm text-ink/55">{t.trip}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* ---------- Closing CTA ---------- */}
      <section className="relative overflow-hidden bg-ink text-cream">
        <img
          src={CTA_IMAGE}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div className="relative mx-auto max-w-6xl px-5 py-24 text-center sm:px-8 sm:py-32">
          <h2 className="mx-auto max-w-2xl font-display text-4xl font-medium leading-tight sm:text-6xl">
            Your next story starts with a <em className="italic text-sand">safar</em>.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-cream/85">
            Tell us where your heart is pointing and when — we will reply within
            one working day with dates, prices and a plan.
          </p>
          <Link
            to="/enquiry"
            className="mt-10 inline-block rounded-full bg-clay px-8 py-4 font-semibold text-cream transition-colors hover:bg-clay-dark"
          >
            Plan my trip
          </Link>
        </div>
      </section>
    </>
  );
}
