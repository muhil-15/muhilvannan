import { motion } from 'framer-motion';
import { leadershipTimeline } from '../data/leadership';

export function Leadership() {
  return (
    <section id="leadership" className="bg-paper-100 py-24 text-ink-900 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mb-12 flex items-center justify-between border-b border-paper-300 pb-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-500">
            05 / Leadership &amp; Experience
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-500">
            Vertical Timeline
          </span>
        </div>

        <div className="mb-16 max-w-3xl">
          <h2 className="text-balance text-3xl font-semibold leading-[1.1] tracking-editorial text-ink-900 sm:text-5xl">
            Taking Ownership of{' '}
            <span className="font-serif font-normal italic text-ink-700">
              People, Rooms &amp; Execution.
            </span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-500">
            Campus leadership roles where coordination, calm decision-making, and clear
            communication mattered in real time.
          </p>
        </div>

        {/* Architectural Vertical Timeline */}
        <div className="relative border-l border-paper-400 pl-7 sm:ml-4 sm:pl-12">
          {leadershipTimeline.map((entry, index) => (
            <motion.article
              key={entry.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="relative pb-14 last:pb-0"
            >
              {/* Timeline Marker */}
              <span
                aria-hidden="true"
                className={`absolute -left-[34px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-paper-100 sm:-left-[55px] ${
                  index === 0 ? 'bg-lime-deep ring-4 ring-lime-accent/40' : 'bg-charcoal-900'
                }`}
              />

              <div
                className={`grid grid-cols-1 gap-8 ${
                  entry.image ? 'lg:grid-cols-12 lg:items-start' : ''
                }`}
              >
                <div className={entry.image ? 'lg:col-span-7' : 'max-w-3xl'}>
                  <div className="mb-2 flex flex-wrap items-center gap-x-4 gap-y-1">
                    <span className="rounded-sm bg-charcoal-900 px-2.5 py-0.5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-lime-accent">
                      {entry.period}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-500">
                      {entry.locationOrContext}
                    </span>
                  </div>

                  <h3 className="mt-3 text-2xl font-semibold tracking-tight text-ink-900 sm:text-3xl">
                    {entry.organization}
                  </h3>
                  <p className="mt-1 font-serif text-xl italic text-ink-700">{entry.role}</p>

                  <p className="mt-4 text-[15px] leading-relaxed text-ink-700">{entry.summary}</p>

                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-ink-700">
                    {entry.highlights.map((point) => (
                      <li key={point} className="flex gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-charcoal-900" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {entry.image && (
                  <figure className="overflow-hidden rounded-sm border border-paper-300 bg-paper-200 lg:col-span-5">
                    <div className="aspect-[4/5] w-full overflow-hidden">
                      <img
                        src={entry.image}
                        alt={entry.imageAlt ?? entry.organization}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                      />
                    </div>
                    {entry.imageCaption && (
                      <figcaption className="border-t border-paper-300 bg-paper-50 px-4 py-3 font-mono text-[10.5px] uppercase tracking-[0.12em] text-ink-500">
                        {entry.imageCaption}
                      </figcaption>
                    )}
                  </figure>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
