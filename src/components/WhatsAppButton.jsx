/**
 * Floating WhatsApp chat button (Phase 3), site-wide.
 * Uses the placeholder Safar number shown in the footer; swap the number
 * here (and in the footer) when the real business number exists.
 */
const WHATSAPP_NUMBER = '919650923218';
const PREFILLED = encodeURIComponent(
  'Hi Safar! I am planning a trip and would like some help choosing a journey.'
);

export default function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${PREFILLED}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Safar on WhatsApp"
      title="Chat with us on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-0 rounded-full bg-[#1faa55] p-3.5 text-white shadow-[0_10px_30px_rgba(14,47,44,0.35)] transition-all hover:bg-[#178a44] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine sm:bottom-7 sm:right-7"
      style={{ marginBottom: 'env(safe-area-inset-bottom)' }}
    >
      <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" fill="currentColor" aria-hidden="true">
        <path d="M16 3C9.4 3 4 8.3 4 14.9c0 2.3.7 4.6 1.9 6.6L4 29l7.7-2c1.3.7 2.8 1.1 4.3 1.1 6.6 0 12-5.3 12-11.9C28 8.3 22.6 3 16 3zm0 21.8c-1.5 0-2.9-.4-4.2-1.2l-.3-.2-3.1.8.8-3-.2-.3c-.9-1.4-1.3-3-1.3-4.6C7.7 11.1 11.4 7.4 16 7.4s8.3 3.7 8.3 8.3-3.7 9.1-8.3 9.1zm4.6-6.9c-.3-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1-.2.3-.6.8-.8 1-.1.2-.3.2-.5.1-2.3-1.1-3.8-2-5.1-4.3-.3-.6.3-.6.9-2 .1-.2 0-.4 0-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1.1 2.7c.1.2 1.9 2.9 4.6 4 .6.3 1.1.4 1.5.6.6.2 1.2.2 1.6.1.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.5-.3z" />
      </svg>
      <span className="max-w-0 overflow-hidden whitespace-nowrap font-semibold transition-all duration-300 group-hover:ml-2.5 group-hover:max-w-40">
        Chat with us
      </span>
    </a>
  );
}
