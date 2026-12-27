import Link from 'next/link';
import { Check, Sparkles } from 'lucide-react';

export default function PricingCard({ plan }) {
  const enquiryHref = `/contact?interest=${encodeURIComponent(plan.name + ' Membership')}`;
  const featured = plan.highlight;

  return (
    <div
      className={`relative flex h-full flex-col border p-8 transition-all duration-300 md:p-9 ${
        featured
          ? 'border-accent bg-[#1A120E] shadow-glow scale-[1.02] z-10'
          : 'border-white/10 bg-surface hover:border-white/20'
      }`}
    >
      {featured && plan.badge && (
        <div className="absolute -top-4 left-8 inline-flex items-center gap-2 bg-accent px-4 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#090909]">
          <Sparkles className="h-3.5 w-3.5" />
          {plan.badge}
        </div>
      )}

      <div className="mb-8">
        <p className={`text-sm font-semibold uppercase tracking-[0.22em] ${featured ? 'text-accent' : 'text-white/60'}`}>
          {plan.name}
        </p>
        <div className="mt-5 flex items-end gap-1">
          <span className="font-display text-2xl font-semibold text-white/70">₹</span>
          <span className="font-display text-5xl font-semibold leading-none tracking-tight text-white md:text-6xl">
            {plan.price}
          </span>
          <span className="mb-1 ml-1 text-sm text-muted">{plan.period}</span>
        </div>
        <p className="mt-5 text-sm leading-relaxed text-muted">{plan.description}</p>
      </div>

      <div className="mb-8 h-px w-full bg-white/10" />

      <ul className="mb-10 flex-1 space-y-4">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-3 text-sm text-white/85">
            <span className={`mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full ${featured ? 'bg-accent text-[#090909]' : 'bg-white/10 text-accent'}`}>
              <Check className="h-3 w-3" />
            </span>
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <Link
        href={enquiryHref}
        className={featured ? 'btn-primary w-full' : 'btn-outline w-full'}
      >
        {plan.cta}
      </Link>
    </div>
  );
}
