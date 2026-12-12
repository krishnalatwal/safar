import { Link } from 'react-router-dom';
import {
  HERO_IMAGE,
  STORY_IMAGE,
  CTA_IMAGE,
  destinations,
  testimonials,
} from '../data/travel.js';
import { useStore } from '../lib/store.jsx';
import { PackageGridCard } from '../components/ui.jsx';
import { stories, formatStoryDate } from '../data/stories.js';
import NewsletterForm from '../components/Newsletter.jsx';
import { usePageMeta } from '../lib/seo.js';

const featured = ['kerala', 'rajasthan', 'bali'].map((s) => destinations.find((d) => d.slug === s));

const whyPoints = [
  { n: '01', titleKey: 'home.why1Title', textKey: 'home.why1Text' },
  { n: '02', titleKey: 'home.why2Title', textKey: 'home.why2Text' },
  { n: '03', titleKey: 'home.why3Title', textKey: 'home.why3Text' },
  { n: '04', titleKey: 'home.why4Title', textKey: 'home.why4Text' },
];

export default function Home() {
  usePageMeta(
    'Safar — Journeys across India & beyond',
    'Small-group journeys across India and beyond: Himalaya, Kerala, Rajasthan, Goa, Bali, Dubai and Thailand, planned by people who have actually been.'
  );
  const { money, packages, t } = useStore();
  const popular = packages.slice(0, 4);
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
            {t('home.heroEyebrow')}
          </p>
          <h1 className="mt-5 max-w-3xl font-display text-5xl font-medium leading-[1.04] sm:text-7xl">
            {t('home.heroTitleA')}<em className="italic text-sand">{t('home.heroTitleEm')}</em>{t('home.heroTitleB')}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream/85">
            {t('home.heroSub')}
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              to="/packages"
              className="rounded-full bg-clay px-7 py-3.5 font-semibold text-cream transition-colors hover:bg-clay-dark"
            >
              {t('home.explorePackages')}
            </Link>
            <Link
              to="/destinations"
              className="rounded-full border border-cream/50 px-7 py-3.5 font-semibold text-cream backdrop-blur-sm transition-colors hover:bg-cream hover:text-ink"
            >
              {t('home.browseDestinations')}
            </Link>
          </div>
          <dl className="mt-14 grid max-w-2xl grid-cols-3 gap-6 border-t border-cream/25 pt-6">
            {[
              ['12k+', t('home.statTravellers')],
              ['4.7 / 5', t('home.statRating')],
              ['7', t('home.statRoutes')],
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
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-clay">{t('home.whereNext')}</p>
            <h2 className="mt-3 font-display text-4xl font-medium sm:text-5xl">{t('home.featuredDestinations')}</h2>
          </div>
          <Link to="/destinations" className="font-semibold text-pine underline decoration-clay decoration-2 underline-offset-8 hover:text-clay">
            {t('home.seeAllDestinations')}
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
                  {d.type === 'india' ? t('pkg.india') : t('pkg.international')}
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
                  {t('home.bestSeason')} <span className="font-semibold text-ink">{d.bestSeason}</span>
                  {' · '}{t('home.from')} <span className="font-display text-2xl font-semibold text-pine">{money(d.startingPrice)}</span>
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
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-clay">{t('home.whyEyebrow')}</p>
            <h2 className="mt-3 font-display text-4xl font-medium leading-tight sm:text-5xl">
              {t('home.whyTitleA')}<em className="italic text-pine">{t('home.whyTitleEm')}</em>{t('home.whyTitleB')}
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
                  <h3 className="font-display text-2xl font-medium">{t(p.titleKey)}</h3>
                  <p className="mt-2 leading-relaxed text-ink/75">{t(p.textKey)}</p>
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
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-clay">{t('home.mostLoved')}</p>
            <h2 className="mt-3 font-display text-4xl font-medium sm:text-5xl">{t('home.popularPackages')}</h2>
          </div>
          <Link to="/packages" className="font-semibold text-pine underline decoration-clay decoration-2 underline-offset-8 hover:text-clay">
            {t('home.seeAllPackages')}
          </Link>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {popular.map((p) => (
            <PackageGridCard key={p.slug} pkg={p} />
          ))}
        </div>
      </section>

      {/* ---------- Testimonials ---------- */}
      <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-8 sm:pb-28">
        <div className="rule" />
        <p className="mt-16 text-center text-xs font-semibold uppercase tracking-[0.3em] text-clay">
          {t('home.fromRoad')}
        </p>
        <h2 className="mt-3 text-center font-display text-4xl font-medium sm:text-5xl">
          {t('home.testimonialsTitle')}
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

      {/* ---------- Travel stories ---------- */}
      <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-8 sm:pb-28">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-clay">{t('home.storiesEyebrow')}</p>
            <h2 className="mt-3 font-display text-4xl font-medium sm:text-5xl">{t('home.storiesTitle')}</h2>
          </div>
          <Link to="/stories" className="font-semibold text-pine underline decoration-clay decoration-2 underline-offset-8 hover:text-clay">
            {t('home.readAllStories')}
          </Link>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {stories.slice(0, 3).map((story) => (
            <article key={story.slug} className="group">
              <Link to={`/stories/${story.slug}`} className="relative block overflow-hidden rounded-[1.75rem]" aria-label={story.title}>
                <img
                  src={story.image}
                  alt=""
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full bg-cream/90 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-widest text-ink">
                  {story.category}
                </span>
              </Link>
              <p className="mt-5 text-sm text-ink/55">
                {formatStoryDate(story.date)} · {t('stories.minRead', { n: story.readMinutes })}
              </p>
              <h3 className="mt-2 font-display text-2xl font-medium leading-snug">
                <Link to={`/stories/${story.slug}`} className="hover:text-pine">
                  {story.title}
                </Link>
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink/70">{story.excerpt}</p>
              <p className="mt-3 text-sm text-ink/60">
                {t('stories.by')} <span className="font-semibold text-ink">{story.author}</span>
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* ---------- Newsletter ---------- */}
      <section className="bg-sand/60">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-clay">{t('home.newsletterEyebrow')}</p>
            <h2 className="mt-3 font-display text-4xl font-medium leading-tight">
              {t('home.newsletterTitleA')}<em className="italic text-pine">{t('home.newsletterTitleEm')}</em>{t('home.newsletterTitleB')}
            </h2>
            <p className="mt-4 max-w-md leading-relaxed text-ink/75">
              {t('home.newsletterText')}
            </p>
          </div>
          <div>
            <NewsletterForm idSuffix="-home" />
            <p className="mt-3 text-sm text-ink/55">{t('home.newsletterNote')}</p>
          </div>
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
            {t('home.ctaTitleA')}<em className="italic text-sand">{t('home.ctaTitleEm')}</em>{t('home.ctaTitleB')}
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-cream/85">
            {t('home.ctaText')}
          </p>
          <Link
            to="/enquiry"
            className="mt-10 inline-block rounded-full bg-clay px-8 py-4 font-semibold text-cream transition-colors hover:bg-clay-dark"
          >
            {t('nav.planMyTrip')}
          </Link>
        </div>
      </section>
    </>
  );
}
