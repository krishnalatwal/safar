import { Link } from 'react-router-dom';
import { destinations } from '../data/travel.js';

export default function Footer() {
  return (
    <footer className="bg-ink text-cream">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display text-4xl font-semibold">Safar</p>
          <p className="mt-4 max-w-sm leading-relaxed text-cream/70">
            Small-group journeys across India and beyond — planned by people who
            have actually been, priced without the fine print.
          </p>
          <p className="mt-6 text-sm text-cream/50">
            2nd Floor, G-Block, Connaught Place,
            <br />
            New Delhi 110001
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cream/50">Explore</p>
          <ul className="mt-4 space-y-2.5">
            <li><Link className="hover:text-sand" to="/destinations">Destinations</Link></li>
            <li><Link className="hover:text-sand" to="/packages">Packages</Link></li>
            <li><Link className="hover:text-sand" to="/saved">Saved trips</Link></li>
            <li><Link className="hover:text-sand" to="/enquiry">Plan my trip</Link></li>
          </ul>
          <p className="mt-8 text-xs font-semibold uppercase tracking-[0.22em] text-cream/50">Popular right now</p>
          <ul className="mt-4 space-y-2.5">
            {destinations.slice(0, 3).map((d) => (
              <li key={d.slug}>
                <Link className="hover:text-sand" to="/destinations">{d.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cream/50">Talk to us</p>
          <ul className="mt-4 space-y-2.5">
            <li>
              <a className="hover:text-sand" href="mailto:hello@safar.travel">hello@safar.travel</a>
            </li>
            <li>
              <a className="hover:text-sand" href="tel:+919876543210">+91 98765 43210</a>
            </li>
            <li className="text-cream/70">Mon–Sat, 10 am – 7 pm IST</li>
          </ul>
          <p className="mt-8 max-w-xs text-sm leading-relaxed text-cream/50">
            Every Safar departure is capped at 16 travellers, led by a local
            guide, and priced with taxes included.
          </p>
        </div>
      </div>
      <div className="border-t border-cream/10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-5 py-5 text-sm text-cream/50 sm:px-8">
          <p>© {new Date().getFullYear()} Safar Travel Co. All journeys subject to availability.</p>
          <p>Made in India, for travellers everywhere.</p>
        </div>
      </div>
    </footer>
  );
}
