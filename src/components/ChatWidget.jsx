import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

const GREETING = { role: 'assistant', content: 'Namaste! I am Safar AI. Tell me where you want to go, or your budget, and I will find the right journey.' };
const SUGGESTIONS = ['Beach trip under ₹40,000', 'Honeymoon ideas', 'Best trip for family', 'What is included in price?'];

function renderText(text) {
  // Turn [Label](/path) into links, keep the rest plain.
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (m) return <Link key={i} to={m[2]} className="font-semibold text-pine underline underline-offset-2">{m[1]}</Link>;
    return <span key={i}>{part}</span>;
  });
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([GREETING]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, busy, open]);

  async function send(text) {
    const content = (text ?? input).trim();
    if (!content || busy) return;
    const next = [...messages, { role: 'user', content }];
    setMessages(next);
    setInput('');
    setBusy(true);
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: next.slice(1) }),
      });
      const data = await res.json().catch(() => ({}));
      const reply = res.ok ? data.reply : (data.error?.message || 'Something went wrong. WhatsApp us instead.');
      setMessages((m) => [...m, { role: 'assistant', content: reply }]);
    } catch {
      setMessages((m) => [...m, { role: 'assistant', content: 'Network hiccup. Please try again, or WhatsApp us.' }]);
    } finally {
      setBusy(false);
    }
  }

  const waSummary = encodeURIComponent(
    `Hi Safar, I was chatting with Safar AI. ${messages.filter((m) => m.role === 'user').slice(-1)[0]?.content || 'I need help planning a trip.'}`
  );

  if (!open) {
    return (
      <button type="button" onClick={() => setOpen(true)} aria-label="Chat with Safar AI"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-pine px-5 py-3.5 font-semibold text-cream shadow-xl hover:bg-pine-dark">
        <span aria-hidden="true">✦</span> Ask Safar AI
      </button>
    );
  }

  return (
    <section aria-label="Safar AI chat" className="fixed bottom-6 right-6 z-50 flex h-[min(560px,80dvh)] w-[min(380px,calc(100vw-2rem))] flex-col overflow-hidden rounded-[1.75rem] border border-ink/10 bg-cream shadow-2xl">
      <header className="flex items-center justify-between bg-pine px-5 py-4 text-cream">
        <div>
          <p className="font-display text-lg font-medium">Safar AI</p>
          <p className="text-xs text-cream/70">Instant answers · humans on WhatsApp</p>
        </div>
        <button type="button" onClick={() => setOpen(false)} aria-label="Close chat" className="rounded-full px-3 py-1 text-xl hover:bg-cream/15">×</button>
      </header>

      <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
        {messages.map((m, i) => (
          <div key={i} className={m.role === 'user' ? 'flex justify-end' : 'flex justify-start'}>
            <p className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${m.role === 'user' ? 'bg-clay text-cream' : 'bg-white text-ink shadow-sm'}`}>
              {renderText(m.content)}
            </p>
          </div>
        ))}
        {busy && <p className="text-sm text-ink/50">Safar AI is typing…</p>}
        {messages.length === 1 && (
          <div className="flex flex-wrap gap-2 pt-1">
            {SUGGESTIONS.map((s) => (
              <button key={s} type="button" onClick={() => send(s)}
                className="rounded-full border border-pine/30 bg-white px-3.5 py-1.5 text-sm font-medium text-pine hover:bg-pine hover:text-cream">{s}</button>
            ))}
          </div>
        )}
      </div>

      <div className="border-t border-ink/10 px-4 py-3">
        <form onSubmit={(e) => { e.preventDefault(); send(); }} className="flex gap-2">
          <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask about trips, prices…"
            aria-label="Message Safar AI" className="min-w-0 flex-1 rounded-full border border-ink/15 bg-white px-4 py-2.5 text-sm outline-none focus:border-pine" />
          <button type="submit" disabled={busy} className="rounded-full bg-clay px-5 py-2.5 font-semibold text-cream hover:bg-clay-dark disabled:opacity-50">Send</button>
        </form>
        <a href={`https://wa.me/919650923218?text=${waSummary}`} target="_blank" rel="noreferrer"
          className="mt-2.5 block text-center text-sm font-semibold text-pine underline underline-offset-2">
          Talk to a human on WhatsApp
        </a>
      </div>
    </section>
  );
}
