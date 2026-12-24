// FormSubmit can hang without responding; never let a form spin forever.
// Resolves true only on an OK response within the timeout.
export const FORM_ENDPOINT =
  'https://formsubmit.co/ajax/krishnalatwal.official@gmail.com';

export async function postToFormSubmit(payload, timeoutMs = 8000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(FORM_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    return res.ok;
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}
