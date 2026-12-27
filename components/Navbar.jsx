'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Dumbbell } from 'lucide-react';
import { navLinks } from '@/lib/data';

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const isActive = (href) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? 'bg-[#090909]/95 backdrop-blur-md border-b border-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.35)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="container-shell">
        <div className="flex h-20 items-center justify-between gap-6">
          <Link href="/" className="group inline-flex items-center gap-3" aria-label="Charan Fitness home">
            <span className="flex h-10 w-10 items-center justify-center bg-accent text-[#090909] transition-transform duration-300 group-hover:scale-105">
              <Dumbbell className="h-5 w-5" />
            </span>
            <span className="leading-none">
              <span className="block font-display text-xl font-semibold uppercase tracking-[0.08em] text-white">
                Charan <span className="text-accent">Fitness</span>
              </span>
              <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.28em] text-white/50">
                Strength &amp; Discipline
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`relative text-[13px] font-semibold uppercase tracking-[0.16em] transition-colors duration-200 hover:text-accent ${
                  isActive(link.href) ? 'text-accent' : 'text-white/80'
                }`}
              >
                {link.label}
                {isActive(link.href) && (
                  <span className="absolute -bottom-2 left-0 h-[2px] w-full bg-accent" />
                )}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:block">
            <Link href="/membership" className="btn-primary !px-6 !py-3">
              Join Now
            </Link>
          </div>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center border border-white/15 text-white transition-colors hover:border-accent hover:text-accent lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-nav"
        className={`overflow-hidden border-t border-white/10 bg-[#090909]/98 backdrop-blur-md transition-all duration-300 lg:hidden ${
          open ? 'max-h-[calc(100vh-5rem)] opacity-100' : 'max-h-0 opacity-0 border-transparent'
        }`}
      >
        <nav className="container-shell flex flex-col py-6" aria-label="Mobile navigation">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`border-b border-white/5 py-4 text-sm font-semibold uppercase tracking-[0.18em] transition-colors hover:text-accent ${
                isActive(link.href) ? 'text-accent' : 'text-white/85'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link href="/membership" className="btn-primary mt-6 w-full">
            Join Now
          </Link>
        </nav>
      </div>
    </header>
  );
}
