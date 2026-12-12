import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../lib/store.jsx';
import { usePageMeta } from '../lib/seo.js';

const faqs = [
  {
    q: 'How do I book, and when do I pay?',
    a: 'Pick a package and departure date on the site, or send an enquiry for a custom trip. We call within one working day to confirm availability — nothing is charged before that call. A small advance (usually 20%) then holds your seats, and the balance is due closer to departure. We accept UPI, bank transfer and cards.',
  },
  {
    q: 'What is your cancellation and refund policy?',
    a: 'Cancel 30+ days before departure for a full refund of everything except any non-recoverable third-party costs (we will show you the receipts). 15–29 days: 50% refund. Inside 15 days we cannot refund, but you can transfer your seat to a friend free of charge. If we ever cancel a departure, you choose: full refund or a free move to another date.',
  },
  {
    q: 'Can I change my dates after booking?',
    a: 'Yes — date changes are free up to 21 days before departure, subject to availability on the new date. Inside 21 days we will still try; a small rebooking fee may apply if hotels or boats have to be moved.',
  },
  {
    q: 'Can a trip be customised for us?',
    a: 'Absolutely — most of our honeymoons, family trips and reunions start as a listed package and get tailored: extra nights, a private departure on your dates, a birthday on the houseboat. Send an enquiry with what you are dreaming of and we will reply with a plan and an honest price.',
  },
  {
    q: 'How big are the groups, really?',
    a: 'Never more than 16 travellers, and most departures run with 8–12. Each package page lists its exact cap. Small groups mean one vehicle, one table at dinner, and a guide who knows your name by day two.',
  },
  {
    q: 'What is included in the price?',
    a: 'Stays, daily breakfast (plus the meals listed), private transfers, local guides, and the experiences named in the itinerary — with taxes included in the price you see. Flights, visas, monument entries and personal expenses are listed under “Not included” on every package page, so there are no surprises.',
  },
  {
    q: 'I am travelling solo. Is that okay?',
    a: 'More than okay — roughly a third of our travellers come solo, and small groups are the friendliest way to do it. Prices are per person on twin sharing; if you would like a room to yourself, ask us about the single supplement, or we can pair you with a same-gender roommate at no extra cost.',
  },
  {
    q: 'When is the best time to book?',
    a: 'For December–January departures (Kerala, Rajasthan, Goa) and long weekends, 6–8 weeks ahead is wise — houseboats and heritage hotels sell out. Other months, 3–4 weeks is usually plenty. Group departures leave on Saturdays; private trips can start any day.',
  },
  {
    q: 'What about food — vegetarian, Jain, allergies?',
    a: 'Tell us when you book and we brief every kitchen in advance. Vegetarian and Jain meals are easy everywhere we go; egg-free, gluten-free and most allergies can be handled with notice. India is a wonderful place to eat well with dietary needs — we will make sure of it.',
  },
  {
    q: 'Do you help with flights and visas?',
    a: 'We will happily advise on flights (which airport, what arrival time works) and walk you through visa requirements for Bali, Dubai and Thailand, but tickets and visas are booked in your own name — it keeps refunds and changes in your control. Airport pickups on arrival day are included either way.',
  },
];

function FaqItem({ faq, open, onToggle, index }) {
  const panelId = `faq-panel-${index}`;
  const buttonId = `faq-button-${index}`;
  return (
    <div className="border-b border-ink/10">
      <h2>
        <button
          type="button"
          id={buttonId}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-6 py-6 text-left"
        >
          <span className="font-display text-xl font-medium leading-snug sm:text-2xl">{faq.q}</span>
          <span
            aria-hidden="true"
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-display text-2xl transition-all duration-300 ${
              open ? 'rotate-45 bg-clay text-cream' : 'bg-sand text-pine'
            }`}
          >
            +
          </span>
        </button>
      </h2>
      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        className={`grid transition-all duration-300 ${open ? 'grid-rows-[1fr] pb-7 opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
      >
        <div className="overflow-hidden">
          <p className="max-w-3xl leading-[1.8] text-ink/80">{faq.a}</p>
        </div>
      </div>
    </div>
  );
}

export default function Faq() {
  usePageMeta(
    'FAQ — Safar Travel Co.',
    'Booking, payment, cancellation and refunds, solo travel, food and custom trips — everything travellers ask Safar, answered honestly.'
  );
  const { t } = useStore();
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <>
      <section className="bg-ink pb-16 pt-36 text-cream sm:pt-44">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sand">{t('faq.eyebrow')}</p>
          <h1 className="mt-4 max-w-2xl font-display text-5xl font-medium leading-tight sm:text-6xl">
            {t('faq.title')}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-cream/80">
            Booking, refunds, solo travel, food — the honest answers, before
            you have to ask. Anything missing, we are one message away.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="border-t border-ink/10">
          {faqs.map((faq, i) => (
            <FaqItem
              key={faq.q}
              faq={faq}
              index={i}
              open={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
            />
          ))}
        </div>

        <div className="mt-16 rounded-[2rem] bg-sand/70 p-8 text-center sm:p-12">
          <h2 className="font-display text-3xl font-medium">Still wondering something?</h2>
          <p className="mx-auto mt-3 max-w-md leading-relaxed text-ink/75">
            Call or WhatsApp{' '}
            <a className="font-semibold text-pine hover:text-clay" href="tel:+919876543210">
              +91 98765 43210
            </a>{' '}
            (Mon–Sat, 10 am – 7 pm IST), or send an enquiry and we will reply
            within one working day.
          </p>
          <Link
            to="/enquiry"
            className="mt-7 inline-block rounded-full bg-clay px-8 py-4 font-semibold text-cream transition-colors hover:bg-clay-dark"
          >
            {t('nav.planMyTrip')}
          </Link>
        </div>
      </section>
    </>
  );
}
