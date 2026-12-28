import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Linkedin,
  Mail,
} from 'lucide-react';
import { profile } from '../data/profile';

interface ContactProps {
  onResumeUnavailable: () => void;
}

export function Contact({ onResumeUnavailable }: ContactProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Clipboard API fallback ignored silently; mailto link remains available
    }
  };

  return (
    <footer
      id="contact"
      className="editorial-grain bg-charcoal-900 pt-24 pb-12 text-paper-100 sm:pt-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mb-12 flex items-center justify-between border-b border-charcoal-700 pb-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-lime-accent">
            09 / Contact &amp; Connect
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-400">
            {profile.location}
          </span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end"
        >
          <div className="lg:col-span-7">
            <h2 className="text-balance text-4xl font-semibold leading-[1.06] tracking-tightest text-paper-50 sm:text-6xl">
              Have an Interesting Opportunity?{' '}
              <span className="font-serif font-normal italic text-lime-accent">
                Let&apos;s Talk.
              </span>
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-paper-300 sm:text-lg">
              Currently open to internships, live projects, and conversations across brand
              management, product marketing, digital marketing, product thinking, and business
              analytics.
            </p>

            {/* Primary Contact CTAs */}
            <div className="mt-9 flex flex-wrap gap-3.5">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-sm bg-lime-accent px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-charcoal-950 transition-colors hover:bg-lime-hover"
              >
                <Linkedin className="h-4 w-4" />
                Connect on LinkedIn
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2.5 rounded-sm border border-charcoal-600 bg-charcoal-850 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-paper-100 transition-colors hover:border-paper-200 hover:bg-charcoal-800"
              >
                <Mail className="h-4 w-4 text-lime-accent" />
                Email Me
              </a>

              {profile.resumeAvailable ? (
                <a
                  href={profile.resumeUrl}
                  download
                  className="inline-flex items-center gap-2.5 rounded-sm border border-charcoal-600 bg-transparent px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-paper-200 transition-colors hover:border-lime-accent hover:text-lime-accent"
                >
                  <Download className="h-4 w-4" />
                  Download Résumé
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onResumeUnavailable}
                  className="inline-flex items-center gap-2.5 rounded-sm border border-dashed border-charcoal-600 bg-transparent px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-paper-300 transition-colors hover:border-lime-accent hover:text-lime-accent"
                >
                  <Download className="h-4 w-4" />
                  Download Résumé
                </button>
              )}
            </div>
          </div>

          {/* Direct Details Card */}
          <div className="rounded-sm border border-charcoal-700 bg-charcoal-850 p-6 lg:col-span-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-400">
              Direct Channels
            </p>

            <div className="mt-5 space-y-5 divide-y divide-charcoal-700/80">
              <div className="flex items-center justify-between gap-3 pt-1">
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-400">
                    Email
                  </p>
                  <a
                    href={`mailto:${profile.email}`}
                    className="mt-1 block truncate text-sm font-medium text-paper-100 hover:text-lime-accent"
                  >
                    {profile.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-sm border border-charcoal-600 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-paper-200 transition-colors hover:border-lime-accent hover:text-lime-accent"
                  aria-label="Copy email address"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-lime-accent" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="pt-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-400">
                  LinkedIn
                </p>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-paper-100 hover:text-lime-accent"
                >
                  linkedin.com/in/muhil-vannan-j-s-ab9905367
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="pt-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-400">
                  Personal Brand Statement
                </p>
                <p className="mt-1 font-serif text-xl italic text-paper-100">
                  {profile.brandStatement}
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bottom Copyright Bar */}
        <div className="mt-20 flex flex-col gap-4 border-t border-charcoal-800 pt-8 text-xs text-ink-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {profile.name}. Built for clarity, curiosity, and
            conversation.
          </p>
          <div className="flex flex-wrap gap-6 font-mono text-[10.5px] uppercase tracking-[0.14em]">
            <a href="#top" className="hover:text-lime-accent">
              Top ↑
            </a>
            <a href="#projects" className="hover:text-lime-accent">
              Projects
            </a>
            <a href="#about" className="hover:text-lime-accent">
              About
            </a>
            <a href="#achievements" className="hover:text-lime-accent">
              Recognition
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
