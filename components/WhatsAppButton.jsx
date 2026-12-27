'use client';

import { MessageCircle } from 'lucide-react';
import { brand } from '@/lib/data';

export default function WhatsAppButton() {
  const href = `https://wa.me/${brand.whatsappNumber}?text=${encodeURIComponent(brand.whatsappMessage)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="group fixed bottom-6 right-6 z-50 flex items-center gap-3"
    >
      <span className="hidden rounded-sm bg-[#151515] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white/90 shadow-lg border border-white/10 transition-all duration-300 group-hover:text-accent sm:block">
        WhatsApp Us
      </span>
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_rgba(37,211,102,0.35)] transition-transform duration-300 group-hover:scale-110">
        <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-60 animate-ping" style={{ animationDuration: '2.5s' }} />
        <MessageCircle className="relative h-6 w-6 fill-white text-white" />
      </span>
    </a>
  );
}
