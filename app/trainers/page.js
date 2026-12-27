import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import PageHero from '@/components/PageHero';
import SectionHeading from '@/components/SectionHeading';
import FadeIn from '@/components/FadeIn';
import TrainerCard from '@/components/TrainerCard';
import { trainers } from '@/lib/data';

export const metadata = {
  title: 'Expert Gym Trainers & Personal Coaches',
  description:
    'Meet the certified trainers at Charan Fitness. Our personal coaches specialise in strength training, weight loss, muscle building, and functional fitness.',
  alternates: {
    canonical: '/trainers',
  },
  openGraph: {
    title: 'Expert Gym Trainers & Personal Coaches | Charan Fitness',
    description:
      'Get coached by certified Charan Fitness trainers for strength, weight loss, and personal training results.',
    url: '/trainers',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=1200&h=630&q=80',
        width: 1200,
        height: 630,
        alt: 'Personal trainer coaching a client at Charan Fitness',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Expert Gym Trainers & Personal Coaches | Charan Fitness',
    description:
      'Meet the certified personal trainers and coaches at Charan Fitness.',
    images: ['https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=1200&h=630&q=80'],
  },
};

export default function TrainersPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Trainers"
        title="Expert Coaches. Real Guidance."
        description="Our trainers bring the knowledge, energy, and accountability you need to train smarter and push further."
        image="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=1920&q=80"
      />

      <section className="section-padding bg-background">
        <div className="container-shell">
          <SectionHeading
            eyebrow="The Team"
            title="Meet the People Behind Your Progress."
            description="Every Charan Fitness coach is here for one reason: to help you move better, train harder, and reach goals you once thought were out of reach."
            align="center"
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {trainers.map((trainer, i) => (
              <FadeIn key={trainer.name} delay={i * 0.08} className="h-full">
                <TrainerCard trainer={trainer} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden py-20 md:py-28">
        <div className="absolute inset-0 bg-[#111111]" />
        <div className="absolute left-0 top-0 h-full w-1/3 bg-[radial-gradient(ellipse_at_center,rgba(255,107,44,0.16),transparent_70%)]" />
        <div className="container-shell relative z-10 flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <span className="eyebrow mb-5">Train With Us</span>
            <h2 className="font-display text-4xl font-semibold uppercase leading-[0.95] tracking-tight text-white sm:text-5xl">
              Get Coached by the <span className="text-accent">Best.</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted">
              Book a session with one of our expert trainers and experience the difference personalised coaching makes.
            </p>
          </div>
          <Link href="/contact?interest=Personal%20Training" className="btn-primary shrink-0">
            Book a Session
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
