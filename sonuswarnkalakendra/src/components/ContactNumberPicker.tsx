import { useEffect, useState } from 'react';
import type { MouseEvent } from 'react';
import { MessageCircle, Phone, X } from 'lucide-react';

const CONTACT_NUMBERS = [
  { label: 'Phone number 1', number: '9140475195' },
  { label: 'Phone number 2', number: '8400495890' },
];

export function ContactNumberPicker() {
  const [selection, setSelection] = useState<{ kind: 'call' | 'whatsapp'; href: string } | null>(null);

  useEffect(() => {
    const interceptContactLinks = (event: MouseEvent | globalThis.MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest('a');
      if (!link) return;

      const href = link.getAttribute('href') || '';
      const isCall = href.startsWith('tel:');
      const isWhatsApp = /wa\\.me|whatsapp\\.com/i.test(href) || link.getAttribute('aria-label') === 'WhatsApp';
      if (!isCall && !isWhatsApp) return;

      event.preventDefault();
      setSelection({ kind: isCall ? 'call' : 'whatsapp', href });
    };

    document.addEventListener('click', interceptContactLinks, true);
    return () => document.removeEventListener('click', interceptContactLinks, true);
  }, []);

  const chooseNumber = (number: string) => {
    if (!selection) return;
    if (selection.kind === 'call') {
      window.location.href = `tel:+91${number}`;
    } else {
      let message = '';
      try {
        message = new URL(selection.href, window.location.origin).search;
      } catch {
        // Continue with a clean WhatsApp link.
      }
      window.open(`https://wa.me/91${number}${message}`, '_blank', 'noopener,noreferrer');
    }
    setSelection(null);
  };

  return (
    <>
      {selection && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/55 px-4 py-6 backdrop-blur-sm"
          role="presentation"
          onClick={() => setSelection(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-number-title"
            className="w-full max-w-sm rounded-3xl border border-gold/50 bg-cream p-6 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-gold/20 text-burgundy">
                  {selection.kind === 'call' ? <Phone className="h-5 w-5" /> : <MessageCircle className="h-5 w-5" />}
                </div>
                <h2 id="contact-number-title" className="font-display text-xl font-bold text-burgundy">
                  Choose a {selection.kind === 'call' ? 'phone' : 'WhatsApp'} number
                </h2>
                <p className="mt-1 text-sm text-espresso/70">Contact Sonu Swarn Kala Kendra</p>
              </div>
              <button type="button" onClick={() => setSelection(null)} aria-label="Close" className="rounded-full p-2 text-espresso/60 hover:bg-gold/20">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-5 space-y-3">
              {CONTACT_NUMBERS.map((item) => (
                <button
                  key={item.number}
                  type="button"
                  onClick={() => chooseNumber(item.number)}
                  className="flex w-full items-center justify-between rounded-2xl border border-gold/45 bg-white px-4 py-3 text-left transition hover:border-burgundy hover:bg-gold/10"
                >
                  <span>
                    <span className="block text-xs font-medium text-espresso/60">{item.label}</span>
                    <span className="mt-0.5 block font-display text-lg font-bold text-espresso">+91 {item.number}</span>
                  </span>
                  <span className="rounded-full bg-burgundy px-4 py-2 text-xs font-semibold text-white">
                    {selection.kind === 'call' ? 'Call' : 'Chat'}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
