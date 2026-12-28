import { motion } from 'framer-motion';
import { profile } from '../data/profile';

export function About() {
  return (
    <section id="about" className="bg-paper-100 py-24 text-ink-900 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section Eyebrow */}
        <div className="mb-12 flex items-center justify-between border-b border-paper-300 pb-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-500">
            01 / About Me
          </span>
          <span className="hidden font-mono text-[11px] uppercase tracking-[0.18em] text-ink-500 sm:inline">
            {profile.brandStatement}
          </span>
        </div>

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Narrative Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <h2 className="text-balance text-3xl font-semibold leading-[1.1] tracking-editorial text-ink-900 sm:text-5xl">
              An Engineer by Education.{' '}
              <span className="font-serif font-normal italic text-ink-700">
                A Business Explorer by Curiosity.
              </span>
            </h2>

            <div className="mt-8 space-y-5 text-[15.5px] leading-[1.78] text-ink-700 sm:text-[16.5px]">
              {profile.aboutParagraphs.map((para, index) => (
                <p key={index}>{para}</p>
              ))}
            </div>

            {/* Verified Profile Snapshot */}
            <div className="mt-12 border-t border-paper-300 pt-8">
              <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-500">
                Quick Context
              </p>
              <dl className="grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2">
                {profile.snapshot.map((item) => (
                  <div key={item.label} className="border-l-2 border-charcoal-900/20 pl-4">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-500">
                      {item.label}
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-ink-900">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </motion.div>

          {/* Editorial Photo Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <figure className="overflow-hidden rounded-sm border border-paper-300 bg-paper-200">
              <div className="aspect-[3/4] w-full overflow-hidden">
                <img
                  src={profile.aboutImage}
                  alt={profile.aboutImageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>
              <figcaption className="border-t border-paper-300 bg-paper-50 px-5 py-4 text-xs leading-relaxed text-ink-500">
                <span className="font-mono uppercase tracking-[0.14em] text-ink-900">
                  Field Note —{' '}
                </span>
                {profile.aboutImageCaption}
              </figcaption>
            </figure>

            {/* Editorial Pull Quote */}
            <blockquote className="mt-6 rounded-sm bg-charcoal-900 p-6 text-paper-100">
              <p className="font-serif text-2xl italic leading-snug text-paper-50">
                &ldquo;Understanding technology helps me ask sharper questions. Understanding
                people helps me look for better answers.&rdquo;
              </p>
              <footer className="mt-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-lime-accent">
                <span className="h-px w-6 bg-lime-accent" />
                {profile.shortName}
              </footer>
            </blockquote>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
