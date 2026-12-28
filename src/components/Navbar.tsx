import { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { profile } from '../data/profile';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Focus', href: '#interests' },
  { label: 'Projects', href: '#projects' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Leadership', href: '#leadership' },
  { label: 'Education', href: '#education' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-charcoal-700/80 bg-charcoal-900/95 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        {/* Monogram & Wordmark */}
        <a
          href="#top"
          className="group flex items-center gap-3 text-paper-100 transition-opacity hover:opacity-90"
          aria-label="Muhil Vannan J S — Back to top"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-sm border border-charcoal-700 bg-charcoal-850 font-serif text-lg tracking-tight text-paper-100 transition-colors group-hover:border-lime-accent/60">
            {profile.monogram}
            <span className="ml-[1px] h-1.5 w-1.5 rounded-full bg-lime-accent" />
          </span>
          <span className="hidden text-xs font-semibold uppercase tracking-[0.2em] sm:inline">
            {profile.shortName}
          </span>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-medium uppercase tracking-[0.14em] text-paper-300 transition-colors hover:text-lime-accent"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Primary CTA + Mobile Trigger */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden items-center gap-1.5 rounded-sm bg-lime-accent px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-charcoal-950 transition-colors hover:bg-lime-hover sm:inline-flex"
          >
            Let&apos;s Connect
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-charcoal-700 text-paper-100 transition-colors hover:border-lime-accent lg:hidden"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[76px] bottom-0 z-50 flex flex-col justify-between bg-charcoal-900 px-6 py-8 lg:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col divide-y divide-charcoal-700/80">
              {navLinks.map((item, idx) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-baseline justify-between py-4 text-paper-100 transition-colors hover:text-lime-accent"
                >
                  <span className="font-serif text-3xl tracking-tight">{item.label}</span>
                  <span className="font-mono text-xs text-ink-400">
                    0{idx + 1}
                  </span>
                </a>
              ))}
              <a
                href="#certifications"
                onClick={() => setMenuOpen(false)}
                className="flex items-baseline justify-between py-4 text-paper-100 transition-colors hover:text-lime-accent"
              >
                <span className="font-serif text-3xl tracking-tight">Certifications</span>
                <span className="font-mono text-xs text-ink-400">07</span>
              </a>
              <a
                href="#beyond"
                onClick={() => setMenuOpen(false)}
                className="flex items-baseline justify-between py-4 text-paper-100 transition-colors hover:text-lime-accent"
              >
                <span className="font-serif text-3xl tracking-tight">Beyond Work</span>
                <span className="font-mono text-xs text-ink-400">08</span>
              </a>
            </nav>

            <div className="space-y-4 border-t border-charcoal-700 pt-6">
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-sm bg-lime-accent px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-charcoal-950"
              >
                Let&apos;s Connect
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <p className="text-center font-mono text-[11px] uppercase tracking-[0.18em] text-ink-400">
                {profile.brandStatement}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
