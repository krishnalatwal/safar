// Frontend client for Safar's own API (see /api). Every call is bounded
// by an 8s timeout so forms never spin forever.
async function post(path, payload) {
  const { accessToken, ...body } = payload || {};
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch(path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}) },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    const data = await res.json().catch(() => null);
    return { ok: res.ok, status: res.status, data };
  } catch {
    return { ok: false, status: 0, data: null };
  } finally {
    clearTimeout(timer);
  }
}

export const createBooking = (payload) => post('/api/bookings', payload);
export const createEnquiry = (payload) => post('/api/enquiries', payload);
export const subscribeNewsletter = (email) =>
  post('/api/newsletter', { email });
