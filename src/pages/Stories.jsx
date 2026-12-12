import { useState } from 'react';
import { Link } from 'react-router-dom';
import { stories, formatStoryDate } from '../data/stories.js';
import { useStore } from '../lib/store.jsx';
import { usePageMeta } from '../lib/seo.js';

const categories = ['All stories', ...new Set(stories.map((s) => s.category))];

export default function Stories() {
  usePageMeta(
    'Travel stories — Safar Travel Co.',
    'Guides, packing lists and route wisdom from the people who lead Safar trips: Kerala backwaters, Manali in winter, Rajasthan, Bali on a budget and more.'
  );
  const { t } = useStore();
  const [category, setCategory] = useState('All stories');
  const shown = stories.filter((s) => category === 'All stories' || s.category === category);
  const [lead, ...rest] = shown;

  return (
    <>
      <section className="bg-ink pb-16 pt-36 text-cream sm:pt-44">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sand">{t('stories.eyebrow')}</p>
          <h1 className="mt-4 max-w-2xl font-display text-5xl font-medium leading-tight sm:text-6xl">
            {t('stories.title')}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-cream/80">{t('stories.intro')}</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="flex flex-wrap gap-3" role="tablist" aria-label="Filter stories">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={category === c}
              onClick={() => setCategory(c)}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                category === c
                  ? 'bg-pine text-cream'
                  : 'bg-sand text-ink/75 hover:bg-mist hover:text-ink'
              }`}
            >
              {c === 'All stories' ? t('stories.all') : c}
            </button>
          ))}
        </div>

        {lead && (
          <article className="group mt-12 grid items-center gap-8 md:grid-cols-12 md:gap-12">
            <Link
              to={`/stories/${lead.slug}`}
              className="relative block overflow-hidden rounded-[2rem] md:col-span-7"
              aria-label={lead.title}
            >
              <img
                src={lead.image}
                alt=""
                className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute left-5 top-5 rounded-full bg-cream/90 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-ink">
                {lead.category}
              </span>
            </Link>
            <div className="md:col-span-5">
              <p className="text-sm text-ink/55">
                {formatStoryDate(lead.date)} · {t('stories.minRead', { n: lead.readMinutes })}
              </p>
              <h2 className="mt-3 font-display text-4xl font-medium leading-tight">
                <Link to={`/stories/${lead.slug}`} className="hover:text-pine">
                  {lead.title}
                </Link>
              </h2>
              <p className="mt-4 leading-relaxed text-ink/75">{lead.excerpt}</p>
              <p className="mt-5 text-sm text-ink/60">
                {t('stories.by')} <span className="font-semibold text-ink">{lead.author}</span> · {lead.authorRole}
              </p>
              <Link
                to={`/stories/${lead.slug}`}
                className="mt-6 inline-block font-semibold text-pine underline decoration-clay decoration-2 underline-offset-8 hover:text-clay"
              >
                {t('stories.readStory')}
              </Link>
            </div>
          </article>
        )}

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((s) => (
            <article
              key={s.slug}
              className="group flex flex-col overflow-hidden rounded-[1.75rem] bg-white shadow-[0_10px_40px_rgba(14,47,44,0.08)] transition-transform duration-300 hover:-translate-y-1.5"
            >
              <Link to={`/stories/${s.slug}`} className="relative block overflow-hidden" aria-label={s.title}>
                <img
                  src={s.image}
                  alt=""
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full bg-cream/90 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-widest text-ink">
                  {s.category}
                </span>
              </Link>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-sm text-ink/55">
                  {formatStoryDate(s.date)} · {t('stories.minRead', { n: s.readMinutes })}
                </p>
                <h2 className="mt-2.5 font-display text-2xl font-medium leading-snug">
                  <Link to={`/stories/${s.slug}`} className="hover:text-pine">
                    {s.title}
                  </Link>
                </h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/70">{s.excerpt}</p>
                <p className="mt-5 text-sm text-ink/60">
                  {t('stories.by')} <span className="font-semibold text-ink">{s.author}</span>
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
