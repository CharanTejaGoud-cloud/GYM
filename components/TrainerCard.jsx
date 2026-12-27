import Image from 'next/image';
import { BadgeCheck, Clock } from 'lucide-react';

export default function TrainerCard({ trainer }) {
  return (
    <div className="group flex h-full flex-col overflow-hidden border border-white/10 bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-accent/40">
      <div className="relative aspect-[4/5] overflow-hidden">
        <Image
          src={trainer.image}
          alt={`${trainer.name} - ${trainer.role} at Charan Fitness`}
          fill
          className="object-cover object-top grayscale-[20%] transition-all duration-700 ease-out group-hover:scale-105 group-hover:grayscale-0"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#090909] via-transparent to-transparent opacity-90" />
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">{trainer.role}</p>
          <h3 className="mt-2 font-display text-2xl font-semibold uppercase tracking-tight text-white">
            {trainer.name}
          </h3>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-4 flex flex-wrap gap-3">
          <span className="inline-flex items-center gap-2 border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-white/80">
            <BadgeCheck className="h-3.5 w-3.5 text-accent" />
            {trainer.specialization}
          </span>
          <span className="inline-flex items-center gap-2 border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-white/80">
            <Clock className="h-3.5 w-3.5 text-accent" />
            {trainer.experience}
          </span>
        </div>
        <p className="text-sm leading-relaxed text-muted">{trainer.bio}</p>
      </div>
    </div>
  );
}
