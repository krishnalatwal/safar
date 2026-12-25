import { db } from '../lib/server/supabaseAdmin.js';
import { rateLimit } from '../lib/server/rateLimit.js';
import { sendError, ApiError } from '../lib/server/errors.js';

/**
 * POST /api/chat — Safar AI assistant.
 * Grounded on live package data from the DB; Groq free tier.
 * Requires GROQ_API_KEY env var (server-only).
 */
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: { code: 'METHOD', message: 'POST only' } });
  try {
    rateLimit(req);
    const key = process.env.GROQ_API_KEY;
    if (!key) throw new ApiError(503, 'AI_NOT_CONFIGURED', 'AI assistant is not configured yet.');

    const messages = Array.isArray(req.body?.messages) ? req.body.messages.slice(-10) : [];
    const clean = messages
      .filter((m) => (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
      .map((m) => ({ role: m.role, content: m.content.slice(0, 1000) }));
    if (!clean.length || clean[clean.length - 1].role !== 'user') {
      throw new ApiError(400, 'VALIDATION_ERROR', 'Send a message first.');
    }

    const { data: packages } = await db()
      .from('packages')
      .select('slug,title,destination_slug,price,duration_days,summary')
      .eq('active', true)
      .order('sort_order');

    const catalogue = (packages || [])
      .map((p) => `- ${p.title} (${p.destination_slug}, ${p.duration_days} days, ₹${p.price} per person) — ${p.summary} Link: /packages/${p.slug}`)
      .join('\n');

    const system = `You are Safar AI, the friendly travel assistant for Safar Travel Co., an Indian travel company.
Answer ONLY using the catalogue below for prices, durations and packages. Never invent packages, prices or dates.
If asked something outside travel/Safar, politely steer back.
Keep answers short (2-4 sentences), warm, and suggest the best-matching package with its link written as [Package Name](/packages/slug).
For booking, tell them to open the package page and tap Book, or WhatsApp +91 96509 23218 for a human.
Prices are per person in INR.

Catalogue:
${catalogue}`;

    const groq = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: process.env.GROQ_MODEL || 'openai/gpt-oss-20b',
        messages: [{ role: 'system', content: system }, ...clean],
        temperature: 0.4,
        max_tokens: 1200,
      }),
    });
    if (!groq.ok) { const detail = await groq.text().catch(() => ''); console.error('Groq error', groq.status, detail.slice(0, 300)); throw new ApiError(502, 'AI_UPSTREAM', `AI is busy right now (${groq.status}). Try again or WhatsApp us.`); }
    const data = await groq.json();
    const reply = data.choices?.[0]?.message?.content?.trim();
    if (!reply) throw new ApiError(502, 'AI_UPSTREAM', 'AI gave no answer. Try again.');
    return res.status(200).json({ reply });
  } catch (err) {
    return sendError(res, err);
  }
}
