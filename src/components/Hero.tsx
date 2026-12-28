import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Award } from 'lucide-react';
import { profile } from '../data/profile';

export function Hero() {
  return (
    <section
      id="top"
      className="editorial-grain relative flex min-h-screen items-center overflow-hidden bg-charcoal-900 pt-[76px]"
    >
      {/* Subtle architectural hairline frame lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-px -translate-x-1/2 bg-charcoal-800/70 lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/4 h-72 w-72 rounded-full bg-lime-accent/[0.045] blur-[100px]"
      />

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-5 py-8 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-10 lg:py-16">
        {/* Left Editorial Column */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 flex flex-wrap items-center gap-3"
          >
            <span className="inline-flex h-2 w-2 rounded-full bg-lime-accent" />
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-paper-300">
              {profile.name}
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mb-5 font-mono text-[11px] uppercase tracking-[0.16em] text-lime-accent/90 sm:text-xs"
          >
            {profile.designation}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="text-balance text-[2.65rem] font-semibold leading-[1.03] tracking-tightest text-paper-50 sm:text-6xl xl:text-[4.6rem]"
          >
            {profile.heroHeadlinePrefix}{' '}
            <span className="font-serif font-normal italic text-lime-accent">
              {profile.heroHeadlineItalic1}
            </span>
            <br />
            {profile.heroHeadlineMid}{' '}
            <span className="font-serif font-normal italic text-paper-100">
              {profile.heroHeadlineItalic2}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 max-w-xl text-base leading-relaxed text-paper-300 sm:text-lg"
          >
            {profile.heroSupport}
          </motion.p>

          {/* Primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2.5 rounded-sm bg-lime-accent px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-charcoal-950 transition-all hover:bg-lime-hover"
            >
              Explore My Work
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <a
              href="#contact"
              className="group inline-flex items-center gap-2.5 rounded-sm border border-charcoal-600 bg-charcoal-850/60 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-paper-100 transition-all hover:border-paper-300 hover:bg-charcoal-800"
            >
              Let&apos;s Connect
              <ArrowUpRight className="h-4 w-4 text-lime-accent transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </motion.div>

          {/* Verified Credibility Indicators */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 border-t border-charcoal-700/80 pt-5 lg:mt-12 lg:pt-6"
          >
            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-ink-400">
              Verified Recognition
            </p>
            <ul className="flex flex-wrap gap-x-6 gap-y-2.5">
              {profile.credibilityIndicators.map((indicator) => (
                <li
                  key={indicator}
                  className="inline-flex items-center gap-2 text-xs font-medium text-paper-200 sm:text-[13px]"
                >
                  <Award className="h-3.5 w-3.5 shrink-0 text-lime-accent" />
                  <span>{indicator}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Right Editorial Portrait Plate */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[430px] lg:col-span-5 lg:ml-auto lg:mr-0 lg:max-w-[460px]"
        >
          {/* Architectural offset frame */}
          <div
            aria-hidden="true"
            className="absolute -bottom-3 -right-3 inset-x-3 top-3 rounded-sm border border-lime-accent/35"
          />

          <figure className="relative overflow-hidden rounded-sm border border-charcoal-700 bg-charcoal-850 shadow-2xl">
            <div className="relative aspect-[4/5] w-full overflow-hidden">
              <img
                src={profile.heroImage}
                alt={profile.heroImageAlt}
                className="h-full w-full object-cover object-top brightness-[0.96] contrast-[1.04] transition-transform duration-700 hover:scale-[1.02]"
              />
              {/* Subtle vignette anchoring bottom metadata */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-charcoal-950/90 via-charcoal-950/40 to-transparent"
              />
            </div>

            <figcaption className="flex items-center justify-between border-t border-charcoal-700 bg-charcoal-900 px-4 py-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-paper-100">
                  {profile.name}
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-ink-400">
                  ISSM Chennai · {profile.location}
                </p>
              </div>
              <span className="rounded-sm border border-lime-accent/40 bg-lime-accent/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-lime-accent">
                &apos;28 MBA
              </span>
            </figcaption>
          </figure>

          <p className="mt-6 text-right font-mono text-[10px] uppercase tracking-[0.22em] text-ink-400">
            {profile.availabilityNote}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
