import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import PageHero from '@/components/PageHero';
import SectionHeading from '@/components/SectionHeading';
import FadeIn from '@/components/FadeIn';
import ProgramCard from '@/components/ProgramCard';
import { programs } from '@/lib/data';

export const metadata = {
  title: 'Programs',
  description:
    'Explore Charan Fitness programs: Strength Training, Weight Loss, Muscle Building, Cardio, Personal Training, and Functional Fitness. Find the right plan for your goals.',
};

export default function ProgramsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Programs"
        title="Programs Built for Results."
        description="No matter your goal — getting stronger, losing weight, or building muscle — we have a program designed to get you there."
        image="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1920&q=80"
      />

      <section className="section-padding bg-background">
        <div className="container-shell">
          <SectionHeading
            eyebrow="What We Offer"
            title="Find the Program That Fits You."
            description="Every program at Charan Fitness is led by expert coaches, backed by smart programming, and delivered in an environment that pushes you forward."
            align="center"
          />

          <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {programs.map((program, i) => (
              <FadeIn key={program.slug} delay={i * 0.06} className="h-full">
                <ProgramCard program={program} showFeatures />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden py-20 md:py-28">
        <div className="absolute inset-0 bg-[#111111]" />
        <div className="absolute inset-y-0 right-0 w-1/2 bg-[radial-gradient(ellipse_at_center,rgba(255,107,44,0.18),transparent_70%)]" />
        <div className="container-shell relative z-10 flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <span className="eyebrow mb-5">Not Sure Where to Start?</span>
            <h2 className="font-display text-4xl font-semibold uppercase leading-[0.95] tracking-tight text-white sm:text-5xl">
              Let&apos;s Find Your <span className="text-accent">Perfect Program.</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted">
              Talk to our team and we&apos;ll help you pick the right program based on your goals, fitness level, and schedule.
            </p>
          </div>
          <Link href="/contact" className="btn-primary shrink-0">
            Get a Free Consultation
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
