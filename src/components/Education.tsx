import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { educationList } from '../data/education';

export function Education() {
  return (
    <section id="education" className="bg-paper-100 py-24 text-ink-900 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mb-12 flex items-center justify-between border-b border-paper-300 pb-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-500">
            07 / Education
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-500">
            Academic Foundation
          </span>
        </div>

        <div className="mb-14 max-w-3xl">
          <h2 className="text-balance text-3xl font-semibold leading-[1.1] tracking-editorial text-ink-900 sm:text-5xl">
            From Circuits &amp; Systems to{' '}
            <span className="font-serif font-normal italic text-ink-700">
              Markets &amp; Strategy.
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {educationList.map((edu, index) => (
            <motion.article
              key={edu.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="flex flex-col justify-between rounded-sm border border-paper-300 bg-paper-50 p-7 sm:p-9"
            >
              <div>
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-sm bg-charcoal-900 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-lime-accent">
                    <GraduationCap className="h-3.5 w-3.5" />
                    {edu.period}
                  </span>
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-ink-500">
                    {edu.status}
                  </span>
                </div>

                <h3 className="text-2xl font-semibold leading-snug text-ink-900 sm:text-3xl">
                  {edu.degree}
                </h3>
                <p className="mt-2 font-serif text-xl italic text-ink-700">{edu.institution}</p>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-500">
                  {edu.location}
                </p>

                {edu.awardingUniversity && (
                  <p className="mt-4 rounded-sm border border-paper-300 bg-paper-200/60 px-3.5 py-2 text-xs text-ink-700">
                    <span className="font-semibold">Awarding University: </span>
                    {edu.awardingUniversity}
                  </p>
                )}

                <ul className="mt-6 space-y-2.5 text-sm leading-relaxed text-ink-700">
                  {edu.highlights.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-charcoal-900" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 border-t border-paper-300 pt-5">
                <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-500">
                  Areas of Focus
                </p>
                <div className="flex flex-wrap gap-2">
                  {edu.courseworkOrFocus.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-sm bg-paper-200 px-2.5 py-1 font-mono text-[10.5px] text-ink-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
