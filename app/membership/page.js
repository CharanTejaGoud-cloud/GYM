import Link from 'next/link';
import { ArrowRight, CheckCircle2, HelpCircle } from 'lucide-react';
import PageHero from '@/components/PageHero';
import SectionHeading from '@/components/SectionHeading';
import FadeIn from '@/components/FadeIn';
import PricingCard from '@/components/PricingCard';
import { pricingPlans, brand } from '@/lib/data';

export const metadata = {
  title: 'Gym Membership Plans',
  description:
    'Compare Charan Fitness gym membership plans. Choose from Basic, Pro, and Premium plans with transparent pricing and fitness coaching benefits in Bengaluru.',
  alternates: {
    canonical: '/membership',
  },
  openGraph: {
    title: 'Gym Membership Plans | Charan Fitness',
    description:
      'Simple, transparent Charan Fitness membership plans designed for strength, weight loss, and fitness transformation.',
    url: '/membership',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=1200&h=630&q=80',
        width: 1200,
        height: 630,
        alt: 'Athlete training at Charan Fitness gym',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gym Membership Plans | Charan Fitness',
    description:
      'Choose a Charan Fitness membership plan built for your fitness goals.',
    images: ['https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=1200&h=630&q=80'],
  },
};

const benefits = [
  'No hidden fees — what you see is what you pay',
  'Flexible plans that match your fitness goals',
  'Access to premium equipment and clean facilities',
  'Supportive community and expert trainers',
  'Easy plan upgrades as you progress',
  'Guidance to help you stay consistent',
];

const faqs = [
  {
    q: 'Can I visit the gym before joining?',
    a: 'Absolutely. Drop by during opening hours or contact us to schedule a visit. We’ll show you around and help you pick the right plan.',
  },
  {
    q: 'Is there a joining fee?',
    a: 'This is a demo website, so pricing is fictional. In a real setup, joining fees and offers can be configured based on your gym’s policy.',
  },
  {
    q: 'Can I upgrade my plan later?',
    a: 'Yes. You can upgrade anytime as your goals evolve. Our team will help you move to the plan that fits you best.',
  },
  {
    q: 'Do you offer personal training?',
    a: 'Yes. Personal training is included in Pro (1 session/month) and Premium (4 sessions/month), and can also be added separately.',
  },
];

export default function MembershipPage() {
  return (
    <>
      <PageHero
        eyebrow="Membership"
        title="A Plan for Every Goal."
        description="Simple, transparent pricing built to help you commit, train, and transform. No hidden fees. No excuses."
        image="https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=1920&q=80"
      />

      <section className="section-padding bg-background">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Pricing Plans"
            title="Choose Your Membership."
            description="Whether you're just starting out or going all in, we have a plan that fits your ambition. The Pro plan is our most popular choice for serious results."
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
              * Prices shown are fictional demonstration values for this sample website.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="section-padding bg-[#0e0e0e]">
        <div className="container-shell grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Why Join"
              title="More Than a Membership."
              description="When you join Charan Fitness, you get more than access to equipment — you get a place built to keep you consistent and confident."
            />
            <ul className="mt-8 space-y-4">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3 text-white/80">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-accent" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
            <div className="mt-10">
              <Link href="/contact" className="btn-primary">
                Enquire About Membership
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <FadeIn>
            <div className="border border-white/10 bg-surface p-8 md:p-10">
              <div className="flex items-center gap-3">
                <HelpCircle className="h-6 w-6 text-accent" />
                <h3 className="font-display text-2xl font-semibold uppercase tracking-tight text-white">
                  Common Questions
                </h3>
              </div>
              <div className="mt-8 space-y-6">
                {faqs.map((faq) => (
                  <div key={faq.q} className="border-b border-white/10 pb-6 last:border-0 last:pb-0">
                    <h4 className="text-base font-semibold text-white">{faq.q}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{faq.a}</p>
                  </div>
                ))}
              </div>
              <p className="mt-8 text-sm text-muted">
                Still have questions?{' '}
                <a href={`tel:${brand.phone.replace(/\s/g, '')}`} className="text-accent hover:text-white transition-colors">
                  Call us
                </a>{' '}
                or{' '}
                <Link href="/contact" className="text-accent hover:text-white transition-colors">
                  send an enquiry
                </Link>.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
