'use client';

import FadeIn from './FadeIn';

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  light = true,
}) {
  const alignClass =
    align === 'center' ? 'text-center items-center mx-auto' : 'text-left items-start';

  return (
    <FadeIn className={`flex max-w-3xl flex-col ${alignClass}`}>
      {eyebrow && <span className="eyebrow mb-5">{eyebrow}</span>}
      <h2
        className={`font-display text-4xl font-semibold uppercase leading-[0.95] tracking-tight sm:text-5xl md:text-6xl ${
          light ? 'text-white' : 'text-[#090909]'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-6 text-base leading-relaxed sm:text-lg ${light ? 'text-muted' : 'text-[#444]'}`}>
          {description}
        </p>
      )}
    </FadeIn>
  );
}
