'use client';

import Image from 'next/image';
import FadeIn from './FadeIn';

export default function PageHero({ eyebrow, title, description, image }) {
  return (
    <section className="relative flex min-h-[56vh] items-end overflow-hidden bg-[#090909] pt-28">
      <Image
        src={image}
        alt={title}
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#090909]/95 via-[#090909]/75 to-[#090909]/35" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#090909] via-[#090909]/20 to-transparent" />

      <div className="container-shell relative z-10 pb-16 md:pb-20">
        <FadeIn className="max-w-3xl">
          {eyebrow && <span className="eyebrow mb-5">{eyebrow}</span>}
          <h1 className="font-display text-5xl font-semibold uppercase leading-[0.92] tracking-tight text-white sm:text-6xl md:text-7xl">
            {title}
          </h1>
          {description && (
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
              {description}
            </p>
          )}
        </FadeIn>
      </div>
    </section>
  );
}
