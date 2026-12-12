import { Link } from 'react-router-dom';
import { destinations } from '../data/travel.js';
import NewsletterForm from './Newsletter.jsx';
import { useStore } from '../lib/store.jsx';

export default function Footer() {
  const { t } = useStore();
  return (
    <footer className="bg-ink text-cream">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display text-4xl font-semibold">Safar</p>
          <p className="mt-4 max-w-sm leading-relaxed text-cream/70">{t('footer.blurb')}</p>
          <p className="mt-6 text-sm text-cream/50">
            2nd Floor, G-Block, Connaught Place,
            <br />
            New Delhi 110001
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cream/50">{t('footer.explore')}</p>
          <ul className="mt-4 space-y-2.5">
            <li><Link className="hover:text-sand" to="/destinations">{t('nav.destinations')}</Link></li>
            <li><Link className="hover:text-sand" to="/packages">{t('nav.packages')}</Link></li>
            <li><Link className="hover:text-sand" to="/stories">{t('nav.stories')}</Link></li>
            <li><Link className="hover:text-sand" to="/about">{t('nav.about')}</Link></li>
            <li><Link className="hover:text-sand" to="/gallery">{t('nav.gallery')}</Link></li>
            <li><Link className="hover:text-sand" to="/faq">{t('nav.faq')}</Link></li>
            <li><Link className="hover:text-sand" to="/saved">{t('nav.savedTrips')}</Link></li>
            <li><Link className="hover:text-sand" to="/enquiry">{t('nav.planMyTrip')}</Link></li>
          </ul>
          <p className="mt-8 text-xs font-semibold uppercase tracking-[0.22em] text-cream/50">{t('footer.popularNow')}</p>
          <ul className="mt-4 space-y-2.5">
            {destinations.slice(0, 3).map((d) => (
              <li key={d.slug}>
                <Link className="hover:text-sand" to="/destinations">{d.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cream/50">{t('footer.talkToUs')}</p>
          <ul className="mt-4 space-y-2.5">
            <li>
              <a className="hover:text-sand" href="mailto:hello@safar.travel">hello@safar.travel</a>
            </li>
            <li>
              <a className="hover:text-sand" href="tel:+919876543210">+91 98765 43210</a>
            </li>
            <li className="text-cream/70">{t('footer.hours')}</li>
          </ul>
          <p className="mt-8 text-xs font-semibold uppercase tracking-[0.22em] text-cream/50">
            {t('footer.newsletterTitle')}
          </p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-cream/60">
            {t('footer.newsletterText')}
          </p>
          <div className="mt-4 max-w-sm">
            <NewsletterForm tone="dark" idSuffix="-footer" />
          </div>
        </div>
      </div>
      <div className="border-t border-cream/10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-5 py-5 text-sm text-cream/50 sm:px-8">
          <p>{t('footer.rights', { year: new Date().getFullYear() })}</p>
          <p>{t('footer.madeIn')}</p>
        </div>
      </div>
    </footer>
  );
}
