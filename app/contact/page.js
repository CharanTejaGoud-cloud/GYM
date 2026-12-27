import Link from 'next/link';
import { Phone, Mail, MapPin, Clock, MessageCircle, ArrowUpRight } from 'lucide-react';
import PageHero from '@/components/PageHero';
import SectionHeading from '@/components/SectionHeading';
import FadeIn from '@/components/FadeIn';
import ContactForm from '@/components/ContactForm';
import { brand } from '@/lib/data';

export const metadata = {
  title: 'Contact Us & Gym Enquiries',
  description:
    'Contact Charan Fitness in Bengaluru for gym memberships, personal training, and fitness enquiries. Call, WhatsApp, or send us a message to get started.',
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: 'Contact Us & Gym Enquiries | Charan Fitness',
    description:
      'Reach out to Charan Fitness for membership enquiries, personal training, or a gym visit in Bengaluru.',
    url: '/contact',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1576678927484-cc907957088c?auto=format&fit=crop&w=1200&h=630&q=80',
        width: 1200,
        height: 630,
        alt: 'Functional training area at Charan Fitness gym',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Us & Gym Enquiries | Charan Fitness',
    description:
      'Call, WhatsApp, or send an enquiry to Charan Fitness in Bengaluru.',
    images: ['https://images.unsplash.com/photo-1576678927484-cc907957088c?auto=format&fit=crop&w=1200&h=630&q=80'],
  },
};

export default function ContactPage({ searchParams }) {
  const interest = typeof searchParams?.interest === 'string' ? searchParams.interest : '';
  const whatsappHref = `https://wa.me/${brand.whatsappNumber}?text=${encodeURIComponent(
    interest
      ? `Hi Charan Fitness, I'm interested in ${interest}. Please share more details.`
      : brand.whatsappMessage
  )}`;

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Let's Start Your Journey."
        description="Have a question, want to book a visit, or ready to join? Reach out — our team is here to help you take the first step."
        image="https://images.unsplash.com/photo-1576678927484-cc907957088c?auto=format&fit=crop&w=1920&q=80"
      />

      <section className="section-padding bg-background">
        <div className="container-shell grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Contact Info */}
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Get in Touch"
              title="We're Here to Help."
              description="Visit the gym, give us a call, or drop an enquiry. Whether you're a beginner or a seasoned athlete, you're welcome at Charan Fitness."
            />

            <div className="mt-10 space-y-5">
              <a
                href={`tel:${brand.phone.replace(/\s/g, '')}`}
                className="group flex items-start gap-4 border border-white/10 bg-surface p-5 transition-colors duration-300 hover:border-accent/40"
              >
                <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center border border-accent/30 bg-accent/10 text-accent">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/50">Phone</p>
                  <p className="mt-1 text-base text-white group-hover:text-accent transition-colors">{brand.phoneDisplay}</p>
                </div>
              </a>

              <a
                href={`mailto:${brand.email}`}
                className="group flex items-start gap-4 border border-white/10 bg-surface p-5 transition-colors duration-300 hover:border-accent/40"
              >
                <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center border border-accent/30 bg-accent/10 text-accent">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/50">Email</p>
                  <p className="mt-1 text-base text-white group-hover:text-accent transition-colors">{brand.email}</p>
                </div>
              </a>

              <div className="flex items-start gap-4 border border-white/10 bg-surface p-5">
                <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center border border-accent/30 bg-accent/10 text-accent">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/50">Address</p>
                  <p className="mt-1 text-base leading-relaxed text-white">{brand.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-4 border border-white/10 bg-surface p-5">
                <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center border border-accent/30 bg-accent/10 text-accent">
                  <Clock className="h-5 w-5" />
                </span>
                <div className="w-full">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/50">Opening Hours</p>
                  <ul className="mt-3 space-y-2">
                    {brand.hours.map((item) => (
                      <li key={item.days} className="flex items-center justify-between gap-4 text-sm">
                        <span className="text-white/85">{item.days}</span>
                        <span className="text-muted">{item.time}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-3 bg-[#25D366] px-7 py-4 text-sm font-bold uppercase tracking-[0.15em] text-[#090909] transition-all duration-300 hover:bg-[#20bd5a] sm:w-auto"
              >
                <MessageCircle className="h-5 w-5" />
                Enquire on WhatsApp
              </a>
              <p className="mt-3 text-xs text-white/40">Quick responses during opening hours.</p>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <FadeIn className="border border-white/10 bg-surface p-6 sm:p-8 md:p-10">
              <div className="mb-8">
                <p className="eyebrow mb-4">Enquiry Form</p>
                <h2 className="font-display text-3xl font-semibold uppercase tracking-tight text-white sm:text-4xl">
                  Send Us a Message
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Fill in your details and we&apos;ll get back to you. {interest ? <span className="text-accent">Enquiry for: {interest}</span> : 'Tell us about your fitness goal.'}
                </p>
              </div>
              <ContactForm defaultInterest={interest} />
            </FadeIn>
          </div>
        </div>
      </section>

      {/* MAP */}
      <section className="border-t border-white/10 bg-[#0e0e0e]">
        <div className="container-shell py-10">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow mb-4">Find Us</p>
              <h2 className="font-display text-3xl font-semibold uppercase tracking-tight text-white sm:text-4xl">
                Visit the Gym
              </h2>
            </div>
            <a
              href="https://www.google.com/maps/search/?api=1&query=MG+Road+Bengaluru+Karnataka"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-accent transition-colors hover:text-white"
            >
              Open in Google Maps
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
        <div className="relative h-[420px] w-full border-t border-white/10 bg-[#111] md:h-[480px]">
          <iframe
            title="Charan Fitness location on Google Maps"
            src={brand.mapEmbedUrl}
            width="100%"
            height="100%"
            style={{ border: 0, filter: 'grayscale(100%) invert(92%) contrast(83%)' }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 h-full w-full"
          />
          <div className="pointer-events-none absolute inset-0 border-y border-white/5" />
        </div>
      </section>
    </>
  );
}
