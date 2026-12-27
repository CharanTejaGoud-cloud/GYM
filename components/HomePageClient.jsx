'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Star,
  Quote,
  CheckCircle2,
  Dumbbell,
  Users,
  Trophy,
  Timer,
  ShieldCheck,
  HeartPulse,
  Flame,
} from 'lucide-react';
import FadeIn from '@/components/FadeIn';
import SectionHeading from '@/components/SectionHeading';
import ProgramCard from '@/components/ProgramCard';
import PricingCard from '@/components/PricingCard';
import TrainerCard from '@/components/TrainerCard';
import { stats, programs, pricingPlans, trainers, testimonials, brand } from '@/lib/data';

const statIcons = [Users, Dumbbell, Trophy, Timer];

const whyPoints = [
  {
    icon: ShieldCheck,
    title: 'Premium Equipment',
    desc: 'Train on world-class machines and free weights maintained to the highest standard.',
  },
  {
    icon: Users,
    title: 'Expert Trainers',
    desc: 'Certified coaches who guide, motivate, and hold you accountable every step of the way.',
  },
  {
    icon: HeartPulse,
    title: 'Results-Driven Programs',
    desc: 'Structured training plans designed around your goals — not generic routines.',
  },
  {
    icon: Flame,
    title: 'Motivating Atmosphere',
    desc: 'A focused, high-energy environment that pushes you to show up and level up.',
  },
];

export default function HomePageClient() {
  return (
    <>
      {/* HERO */}
      <section className="relative flex min-h-screen items-end overflow-hidden bg-[#090909]">
        <Image
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1920&q=80"
          alt="Premium gym interior at Charan Fitness"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="absolute inset-0 bg-hero-overlay-bottom" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#090909]/40 via-transparent to-transparent" />

        <div className="container-shell relative z-10 pb-16 pt-32 md:pb-24 md:pt-40">
          <div className="max-w-4xl">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="eyebrow mb-6"
            >
              Premium Fitness in Bengaluru
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-5xl font-semibold uppercase leading-[0.88] tracking-tight text-white sm:text-6xl md:text-7xl lg:text-[6.5rem]"
            >
              Build Your
              <span className="block text-accent">Strongest Self.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg"
            >
              At Charan Fitness, we don&apos;t just train bodies — we build discipline, confidence, and
              a mindset that wins. Step into a premium space built for real results.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <Link href="/membership" className="btn-primary">
                Join Now
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/programs" className="btn-outline">
                Explore Programs
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mt-14 flex items-center gap-8 border-t border-white/10 pt-8"
            >
              <div className="flex -space-x-3">
                {[
                  'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=100&q=70',
                  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=70',
                  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=70',
                ].map((src, i) => (
                  <div key={i} className="relative h-10 w-10 overflow-hidden rounded-full border-2 border-[#090909]">
                    <Image src={src} alt="Happy member" fill className="object-cover" sizes="40px" />
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 text-accent">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-accent" />
                  ))}
                </div>
                <p className="mt-1 text-sm text-white/65">
                  Trusted by <span className="text-white">500+ members</span>
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="absolute bottom-8 right-6 hidden items-center gap-3 text-white/40 md:right-10 lg:flex">
          <span className="text-[11px] font-semibold uppercase tracking-[0.3em]">Scroll</span>
          <span className="h-px w-10 bg-white/30" />
        </div>
      </section>

      {/* STATS */}
      <section className="border-y border-white/10 bg-surface">
        <div className="container-shell grid grid-cols-2 gap-px bg-white/10 md:grid-cols-4">
          {stats.map((stat, i) => {
            const Icon = statIcons[i];
            return (
              <FadeIn key={stat.label} delay={i * 0.05}>
                <div className="bg-surface px-6 py-10 text-center md:py-12">
                  <Icon className="mx-auto mb-4 h-6 w-6 text-accent" />
                  <p className="font-display text-4xl font-semibold tracking-tight text-white md:text-5xl">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-sm uppercase tracking-[0.16em] text-muted">{stat.label}</p>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </section>

      {/* ABOUT PREVIEW */}
      <section className="section-padding bg-background">
        <div className="container-shell grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <FadeIn className="relative">
            <div className="relative aspect-[4/5] overflow-hidden border border-white/10">
              <Image
                src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=1200&q=80"
                alt="Charan Fitness training floor and equipment"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090909]/50 to-transparent" />
            </div>
            <div className="absolute -bottom-6 -right-2 border border-white/10 bg-accent p-6 text-[#090909] sm:-right-6 sm:p-8">
              <p className="font-display text-4xl font-semibold leading-none">8+</p>
              <p className="mt-2 text-xs font-bold uppercase tracking-[0.2em]">Years of<br />Excellence</p>
            </div>
          </FadeIn>

          <div>
            <SectionHeading
              eyebrow="About Charan Fitness"
              title="More Than a Gym. A Place to Transform."
              description="Charan Fitness was built on one belief: everyone deserves a space that brings out their best. We combine premium equipment, expert coaching, and a relentless community spirit to help you build strength that goes beyond the mirror."
            />
            <ul className="mt-8 space-y-4">
              {[
                'World-class equipment & clean, spacious facility',
                'Certified trainers focused on your personal goals',
                'A motivating community that keeps you consistent',
              ].map((point) => (
                <li key={point} className="flex items-start gap-3 text-white/80">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-accent" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <div className="mt-10">
              <Link href="/about" className="btn-outline">
                Learn More About Us
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* PROGRAMS PREVIEW */}
      <section className="section-padding bg-[#0e0e0e]">
        <div className="container-shell">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Our Programs"
              title="Train With Purpose."
              description="From strength and muscle building to fat loss and functional fitness — find the program that matches your ambition."
            />
            <FadeIn>
              <Link href="/programs" className="btn-outline shrink-0">
                View All Programs
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </FadeIn>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {programs.slice(0, 3).map((program, i) => (
              <FadeIn key={program.slug} delay={i * 0.08}>
                <ProgramCard program={program} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="section-padding bg-background">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Built for Those Who Want More."
            description="Everything at Charan Fitness is designed to give you the edge — the right tools, the right guidance, and the right environment."
            align="center"
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {whyPoints.map((item, i) => {
              const Icon = item.icon;
              return (
                <FadeIn key={item.title} delay={i * 0.08} className="h-full">
                  <div className="group h-full border border-white/10 bg-surface p-8 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40">
                    <div className="flex h-14 w-14 items-center justify-center border border-accent/30 bg-accent/10 text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-[#090909]">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-6 font-display text-xl font-semibold uppercase tracking-tight text-white">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{item.desc}</p>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* MEMBERSHIP PREVIEW */}
      <section className="section-padding bg-[#0e0e0e]">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Membership Plans"
            title="Invest in Your Strongest Self."
            description="Simple, transparent pricing with no hidden fees. Choose the plan that fits your goals and start training today."
            align="center"
          />
          <div className="mx-auto mt-14 grid max-w-6xl gap-6 lg:grid-cols-3 lg:gap-5">
            {pricingPlans.map((plan, i) => (
              <FadeIn key={plan.name} delay={i * 0.08} className="h-full">
                <PricingCard plan={plan} />
              </FadeIn>
            ))}
          </div>
          <FadeIn className="mt-10 text-center">
            <p className="text-sm text-muted">
              * All prices are demonstration values.{' '}
              <Link href="/membership" className="text-accent underline decoration-accent/40 underline-offset-4 hover:text-white">
                View full plan details
              </Link>
            </p>
          </FadeIn>
        </div>
      </section>

      {/* TRAINERS PREVIEW */}
      <section className="section-padding bg-background">
        <div className="container-shell">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Our Trainers"
              title="Guided by the Best."
              description="Our certified coaches bring the knowledge, energy, and accountability you need to reach your goals."
            />
            <FadeIn>
              <Link href="/trainers" className="btn-outline shrink-0">
                Meet All Trainers
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </FadeIn>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {trainers.map((trainer, i) => (
              <FadeIn key={trainer.name} delay={i * 0.08} className="h-full">
                <TrainerCard trainer={trainer} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section-padding bg-surface">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Testimonials"
            title="Real People. Real Results."
            description="Don't just take our word for it — hear from the members who train, sweat, and grow with us every day."
            align="center"
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <FadeIn key={t.name} delay={i * 0.08} className="h-full">
                <div className="flex h-full flex-col border border-white/10 bg-[#111111] p-8">
                  <Quote className="h-8 w-8 text-accent/70" />
                  <div className="mt-5 flex items-center gap-1 text-accent">
                    {[...Array(t.rating)].map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-accent" />
                    ))}
                  </div>
                  <p className="mt-5 flex-1 text-sm leading-relaxed text-white/75">&ldquo;{t.quote}&rdquo;</p>
                  <div className="mt-8 border-t border-white/10 pt-5">
                    <p className="font-display text-lg font-semibold uppercase tracking-tight text-white">{t.name}</p>
                    <p className="mt-1 text-xs uppercase tracking-[0.14em] text-muted">{t.role}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden py-24 md:py-32">
        <Image
          src="https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=1920&q=80"
          alt="Athlete training at the gym"
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[#090909]/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#090909] via-[#090909]/70 to-transparent" />
        <div className="container-shell relative z-10">
          <FadeIn className="max-w-3xl">
            <span className="eyebrow mb-5">Start Today</span>
            <h2 className="font-display text-4xl font-semibold uppercase leading-[0.95] tracking-tight text-white sm:text-5xl md:text-6xl">
              Stop Waiting.
              <span className="block text-accent">Start Becoming.</span>
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
              Your strongest self is one decision away. Join Charan Fitness today and experience the
              training, community, and discipline that deliver real transformation.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link href="/membership" className="btn-primary">
                Join Now
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={`https://wa.me/${brand.whatsappNumber}?text=${encodeURIComponent(brand.whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                Talk on WhatsApp
              </a>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
