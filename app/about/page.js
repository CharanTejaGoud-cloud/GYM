import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Target, Eye, ShieldCheck, Users, HeartPulse, Flame, Dumbbell, CheckCircle2 } from 'lucide-react';
import PageHero from '@/components/PageHero';
import SectionHeading from '@/components/SectionHeading';
import FadeIn from '@/components/FadeIn';
import { brand } from '@/lib/data';

export const metadata = {
  title: 'About Our Gym & Fitness Philosophy',
  description:
    'Learn about Charan Fitness in Bengaluru — our training philosophy, premium gym facilities, expert coaches, and the community built for real fitness transformation.',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'About Our Gym & Fitness Philosophy | Charan Fitness',
    description:
      'Discover the story, philosophy, and premium training facility behind Charan Fitness in Bengaluru.',
    url: '/about',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=1200&h=630&q=80',
        width: 1200,
        height: 630,
        alt: 'Inside the Charan Fitness gym training floor',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Our Gym & Fitness Philosophy | Charan Fitness',
    description:
      'Discover the story, philosophy, and premium training facility behind Charan Fitness in Bengaluru.',
    images: ['https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=1200&h=630&q=80'],
  },
};

const values = [
  {
    icon: Target,
    title: 'Discipline First',
    desc: 'Motivation gets you started. Discipline keeps you going. We build habits that last a lifetime.',
  },
  {
    icon: Users,
    title: 'Community Driven',
    desc: 'You train harder when you train together. Our community lifts each other up — inside and outside the gym.',
  },
  {
    icon: Eye,
    title: 'Purposeful Training',
    desc: 'Every program is built with intent. No random workouts — just smart, structured training that delivers results.',
  },
];

const facilities = [
  'Premium free weights & dumbbells (up to 50kg)',
  'Advanced strength & resistance machines',
  'Dedicated cardio zone (treadmills, bikes, rowers)',
  'Functional training & stretching area',
  'Clean locker rooms & shower facilities',
  'Air-conditioned, spacious training floor',
  'Personal training & assessment zone',
  'High-energy sound system & motivating atmosphere',
];

const whyChoose = [
  { icon: ShieldCheck, title: 'Premium Equipment', desc: 'Top-tier machines and free weights for every training style.' },
  { icon: Users, title: 'Expert Coaches', desc: 'Certified trainers who care about your form, progress, and goals.' },
  { icon: HeartPulse, title: 'Personalised Approach', desc: 'Programs tailored to your body, level, and ambition.' },
  { icon: Flame, title: 'Results That Last', desc: 'We focus on sustainable transformation, not quick fixes.' },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Built on Strength. Driven by Discipline."
        description="Charan Fitness is more than a gym — it's a community built for people who are serious about becoming their best."
        image="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=1920&q=80"
      />

      {/* INTRO */}
      <section className="section-padding bg-background">
        <div className="container-shell grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <FadeIn className="relative">
            <div className="relative aspect-[5/6] overflow-hidden border border-white/10">
              <Image
                src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=1200&q=80"
                alt="Athlete training with dumbbells at Charan Fitness"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="absolute -bottom-5 left-6 border border-accent/30 bg-[#151515] px-6 py-5 sm:left-8">
              <p className="font-display text-xl font-semibold uppercase tracking-tight text-white">
                <span className="text-accent">Est.</span> Bengaluru
              </p>
              <p className="mt-1 text-xs uppercase tracking-[0.18em] text-muted">Where discipline meets results</p>
            </div>
          </FadeIn>

          <div>
            <SectionHeading
              eyebrow="Who We Are"
              title="A Premium Gym Built for Real Transformation."
              description="Charan Fitness was founded with a simple mission: create a fitness space where quality, coaching, and community come together. We believe the gym should feel empowering — not intimidating."
            />
            <p className="mt-6 text-base leading-relaxed text-muted">
              From beginners taking their first step to athletes chasing their next personal record, we welcome
              everyone who is ready to put in the work. Our facility is equipped with premium gear, our trainers
              bring real expertise, and our culture is built on respect, consistency, and growth.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted">
              At {brand.name}, you don&apos;t just get a membership — you join a movement that pushes you to
              build strength, build discipline, and build a life you&apos;re proud of.
            </p>
            <div className="mt-10">
              <Link href="/membership" className="btn-primary">
                Join the Movement
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section className="section-padding bg-[#0e0e0e]">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Our Philosophy"
            title="Strength is Built, Not Given."
            description="We train the body and the mind. These principles guide everything we do at Charan Fitness."
            align="center"
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {values.map((item, i) => {
              const Icon = item.icon;
              return (
                <FadeIn key={item.title} delay={i * 0.08} className="h-full">
                  <div className="h-full border border-white/10 bg-surface p-8 text-center">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center border border-accent/30 bg-accent/10 text-accent">
                      <Icon className="h-7 w-7" />
                    </div>
                    <h3 className="mt-6 font-display text-2xl font-semibold uppercase tracking-tight text-white">
                      {item.title}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-muted">{item.desc}</p>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* FACILITIES */}
      <section className="section-padding bg-background">
        <div className="container-shell grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Facilities & Equipment"
              title="A Space Built to Perform."
              description="Our facility is designed to give you everything you need under one roof — from heavy lifts to recovery, in a clean and premium environment."
            />
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {facilities.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-white/80">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <FadeIn className="relative">
            <div className="relative aspect-[4/5] overflow-hidden border border-white/10">
              <Image
                src="https://images.unsplash.com/photo-1593079831268-3381b0db4a77?auto=format&fit=crop&w=1200&q=80"
                alt="Premium gym equipment at Charan Fitness"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090909]/60 via-transparent to-transparent" />
            </div>
            <div className="absolute -left-2 -top-5 border border-white/10 bg-[#151515] p-5 sm:-left-6">
              <Dumbbell className="h-8 w-8 text-accent" />
              <p className="mt-3 font-display text-lg font-semibold uppercase tracking-tight text-white">Premium<br />Equipment</p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="section-padding bg-surface">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Why Choose Us"
            title="The Charan Fitness Difference."
            description="We don't just give you a gym — we give you the environment, guidance, and energy to actually change."
            align="center"
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {whyChoose.map((item, i) => {
              const Icon = item.icon;
              return (
                <FadeIn key={item.title} delay={i * 0.08} className="h-full">
                  <div className="group h-full border border-white/10 bg-[#111111] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40">
                    <div className="flex h-14 w-14 items-center justify-center border border-accent/30 bg-accent/10 text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-[#090909]">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-6 font-display text-xl font-semibold uppercase tracking-tight text-white">{item.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{item.desc}</p>
                  </div>
                </FadeIn>
              );
            })}
          </div>
          <FadeIn className="mt-14 text-center">
            <Link href="/contact" className="btn-primary">
              Book a Visit
              <ArrowRight className="h-4 w-4" />
            </Link>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
