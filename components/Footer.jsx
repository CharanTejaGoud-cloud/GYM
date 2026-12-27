import Link from 'next/link';
import { Dumbbell, Phone, Mail, MapPin, Clock, Instagram, Facebook, Youtube, ArrowUpRight } from 'lucide-react';
import { brand, navLinks } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0b0b0b]">
      <div className="container-shell section-padding">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center bg-accent text-[#090909]">
                <Dumbbell className="h-5 w-5" />
              </span>
              <span className="leading-none">
                <span className="block font-display text-2xl font-semibold uppercase tracking-[0.08em] text-white">
                  Charan <span className="text-accent">Fitness</span>
                </span>
                <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.28em] text-white/50">
                  Strength &amp; Discipline
                </span>
              </span>
            </Link>
            <p className="mt-6 max-w-sm text-base leading-relaxed text-muted">
              A premium fitness destination built for those who refuse to settle. Train with purpose,
              build discipline, and become the strongest version of yourself.
            </p>
            <div className="mt-8 flex items-center gap-3">
              <a
                href={brand.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-11 w-11 items-center justify-center border border-white/10 text-white/70 transition-all duration-300 hover:border-accent hover:bg-accent hover:text-[#090909]"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href={brand.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-11 w-11 items-center justify-center border border-white/10 text-white/70 transition-all duration-300 hover:border-accent hover:bg-accent hover:text-[#090909]"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href={brand.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="flex h-11 w-11 items-center justify-center border border-white/10 text-white/70 transition-all duration-300 hover:border-accent hover:bg-accent hover:text-[#090909]"
              >
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-lg font-semibold uppercase tracking-[0.12em] text-white">
              Quick Links
            </h3>
            <ul className="mt-6 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm text-muted transition-colors duration-200 hover:text-accent"
                  >
                    <span className="h-px w-0 bg-accent transition-all duration-300 group-hover:w-3" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-lg font-semibold uppercase tracking-[0.12em] text-white">
              Contact
            </h3>
            <ul className="mt-6 space-y-4">
              <li className="flex gap-3 text-sm text-muted">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent" />
                <span>{brand.address}</span>
              </li>
              <li>
                <a href={`tel:${brand.phone.replace(/\s/g, '')}`} className="flex gap-3 text-sm text-muted transition-colors hover:text-accent">
                  <Phone className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent" />
                  <span>{brand.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${brand.email}`} className="flex gap-3 text-sm text-muted transition-colors hover:text-accent">
                  <Mail className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent" />
                  <span>{brand.email}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-lg font-semibold uppercase tracking-[0.12em] text-white">
              Opening Hours
            </h3>
            <ul className="mt-6 space-y-4">
              {brand.hours.map((item) => (
                <li key={item.days} className="flex items-start gap-3 text-sm">
                  <Clock className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent" />
                  <div>
                    <p className="text-white/90">{item.days}</p>
                    <p className="text-muted">{item.time}</p>
                  </div>
                </li>
              ))}
            </ul>
            <Link href="/contact" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-accent transition-colors hover:text-white">
              Get Directions <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-shell flex flex-col items-center justify-between gap-4 py-6 text-sm text-white/45 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} {brand.name}. All rights reserved.</p>
          <p className="text-white/35">
            <span className="text-accent">{brand.tagline}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
