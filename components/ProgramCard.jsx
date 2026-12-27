import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';

export default function ProgramCard({ program, showFeatures = false }) {
  const enquiryHref = `/contact?interest=${encodeURIComponent(program.title)}`;

  return (
    <div className="group flex h-full flex-col overflow-hidden border border-white/10 bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
      <div className="relative aspect-[4/5] overflow-hidden">
        <Image
          src={program.image}
          alt={`${program.title} training program at Charan Fitness`}
          fill
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#090909] via-[#090909]/10 to-transparent opacity-80" />
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <span className="inline-block bg-accent px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#090909]">
            Charan Fitness
          </span>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6 md:p-7">
        <h3 className="font-display text-2xl font-semibold uppercase tracking-tight text-white">
          {program.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-muted">{program.description || program.short}</p>

        {showFeatures && program.features && (
          <ul className="mt-5 space-y-2">
            {program.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2 text-sm text-white/75">
                <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-6 pt-2">
          <Link
            href={enquiryHref}
            className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.16em] text-accent transition-colors duration-200 hover:text-white"
          >
            Enquire Now
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
