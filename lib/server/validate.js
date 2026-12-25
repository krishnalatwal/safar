// DTO validation — server is the source of truth, browser checks are UX only.
import { badRequest } from './errors.js';

const PHONE_RE = /^[+]?[\d\s-]{10,15}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function collect(checks) {
  const fields = {};
  for (const [name, ok, message] of checks) {
    if (!ok && !fields[name]) fields[name] = message;
  }
  if (Object.keys(fields).length) {
    throw badRequest('Please fix the highlighted fields.', fields);
  }
}

const str = (v, max) => typeof v === 'string' && v.trim().length > 0 && v.trim().length <= max;

export function validateBooking(body = {}) {
  const today = new Date().toISOString().slice(0, 10);
  collect([
    ['packageSlug', str(body.packageSlug, 80), 'Package is required.'],
    ['name', str(body.name, 80), 'Name is required.'],
    ['phone', typeof body.phone === 'string' && PHONE_RE.test(body.phone.trim()), 'Enter a valid phone number.'],
    ['email', typeof body.email === 'string' && EMAIL_RE.test(body.email.trim()), 'Enter a valid email.'],
    ['travellers', Number.isInteger(body.travellers) && body.travellers >= 1 && body.travellers <= 20, 'Travellers must be 1–20.'],
    ['departureDate', typeof body.departureDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(body.departureDate) && body.departureDate >= today, 'Departure date must be today or later.'],
    ['notes', body.notes == null || (typeof body.notes === 'string' && body.notes.length <= 1000), 'Notes are too long.'],
  ]);
  return {
    packageSlug: body.packageSlug.trim(),
    name: body.name.trim(),
    phone: body.phone.trim(),
    email: body.email.trim().toLowerCase(),
    travellers: body.travellers,
    departureDate: body.departureDate,
    notes: body.notes?.trim() || null,
  };
}

export function validateEnquiry(body = {}) {
  collect([
    ['name', str(body.name, 80), 'Name is required.'],
    ['phone', body.phone == null || body.phone === '' || PHONE_RE.test(String(body.phone).trim()), 'Enter a valid phone number.'],
    ['email', body.email == null || body.email === '' || EMAIL_RE.test(String(body.email).trim()), 'Enter a valid email.'],
    ['message', body.message == null || (typeof body.message === 'string' && body.message.length <= 2000), 'Message is too long.'],
    ['travellers', body.travellers == null || (Number.isInteger(body.travellers) && body.travellers >= 1 && body.travellers <= 20), 'Travellers must be 1–20.'],
  ]);
  if (!body.phone && !body.email) {
    throw badRequest('Please fix the highlighted fields.', {
      phone: 'Share a phone or email so we can reply.',
    });
  }
  return {
    packageSlug: body.packageSlug?.trim() || null,
    name: body.name.trim(),
    phone: body.phone?.trim() || null,
    email: body.email?.trim().toLowerCase() || null,
    message: body.message?.trim() || null,
    travellers: body.travellers ?? null,
    preferredDate: body.preferredDate || null,
  };
}

export function validateNewsletter(body = {}) {
  collect([
    ['email', typeof body.email === 'string' && EMAIL_RE.test(body.email.trim()), 'Enter a valid email.'],
  ]);
  return { email: body.email.trim().toLowerCase() };
}

// Honeypot: hidden field humans never fill. Filled = bot.
export function isBot(body = {}) {
  return typeof body.website === 'string' && body.website.trim() !== '';
}
