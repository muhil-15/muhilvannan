import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { interestAreas } from '../data/interests';
import { projects } from '../data/projects';

interface InterestsProps {
  onOpenProject: (projectId: string) => void;
}

export function Interests({ onOpenProject }: InterestsProps) {
  const [activeId, setActiveId] = useState<string>(interestAreas[0].id);

  const getProjectTitle = (projectId: string) =>
    projects.find((p) => p.id === projectId)?.title ?? projectId;

  return (
    <section id="interests" className="border-y border-paper-300 bg-paper-200 py-24 text-ink-900 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mb-12 flex items-center justify-between border-b border-paper-400/70 pb-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-500">
            02 / Areas of Interest
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-500">
            5 Core Disciplines
          </span>
        </div>

        <div className="mb-14 max-w-3xl">
          <h2 className="text-balance text-3xl font-semibold leading-[1.12] tracking-editorial text-ink-900 sm:text-5xl">
            Where I&apos;m Building{' '}
            <span className="font-serif font-normal italic text-ink-700">Depth &amp; Fluency.</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-500 sm:text-lg">
            Select a focus area to explore core themes and jump directly to related case studies.
          </p>
        </div>

        {/* 5 Interactive Cards */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {interestAreas.map((area, index) => {
            const isActive = activeId === area.id;
            return (
              <motion.article
                key={area.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                onMouseEnter={() => setActiveId(area.id)}
                onClick={() => setActiveId(area.id)}
                className={`group flex flex-col justify-between rounded-sm border p-7 transition-all duration-300 ${
                  index === 0 ? 'md:col-span-2 lg:col-span-1' : ''
                } ${
                  isActive
                    ? 'border-charcoal-900 bg-charcoal-900 text-paper-100 shadow-lg'
                    : 'border-paper-300 bg-paper-50 text-ink-900 hover:border-charcoal-900/40'
                }`}
              >
                <div>
                  <div className="mb-8 flex items-center justify-between">
                    <span
                      className={`font-mono text-xs tracking-[0.18em] ${
                        isActive ? 'text-lime-accent' : 'text-ink-500'
                      }`}
                    >
                      {area.number}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full transition-colors ${
                        isActive ? 'bg-lime-accent' : 'bg-paper-400'
                      }`}
                    />
                  </div>

                  <h3 className="text-2xl font-semibold tracking-tight">{area.title}</h3>
                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      isActive ? 'text-paper-300' : 'text-ink-500'
                    }`}
                  >
                    {area.summary}
                  </p>

                  {/* Topics */}
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {area.topics.map((topic) => (
                      <li
                        key={topic}
                        className={`rounded-sm border px-2.5 py-1 font-mono text-[10.5px] tracking-[0.04em] transition-colors ${
                          isActive
                            ? 'border-charcoal-700 bg-charcoal-850 text-paper-200'
                            : 'border-paper-300 bg-paper-200/70 text-ink-700'
                        }`}
                      >
                        {topic}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Related Projects / Exposure */}
                <div
                  className={`mt-8 border-t pt-5 ${
                    isActive ? 'border-charcoal-700' : 'border-paper-300'
                  }`}
                >
                  <p
                    className={`mb-2.5 font-mono text-[10px] uppercase tracking-[0.18em] ${
                      isActive ? 'text-ink-400' : 'text-ink-500'
                    }`}
                  >
                    Related Exposure
                  </p>
                  {area.relatedNote && (
                    <p
                      className={`mb-2.5 text-xs leading-relaxed ${
                        isActive ? 'text-paper-300' : 'text-ink-500'
                      }`}
                    >
                      {area.relatedNote}
                    </p>
                  )}
                  <div className="flex flex-col items-start gap-2">
                    {area.relatedProjectIds.map((pid) => (
                      <button
                        key={pid}
                        type="button"
                        onClick={(event) => {
                          event.stopPropagation();
                          onOpenProject(pid);
                        }}
                        className={`inline-flex items-center gap-1.5 text-left text-xs font-semibold transition-colors ${
                          isActive
                            ? 'text-lime-accent hover:text-lime-hover'
                            : 'text-ink-900 underline decoration-paper-400 underline-offset-4 hover:decoration-ink-900'
                        }`}
                      >
                        <span>{getProjectTitle(pid)}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}

          {/* 6th Balanced Editorial Callout Tile on Desktop Grid */}
          <div className="flex flex-col justify-between rounded-sm border border-dashed border-paper-400 bg-paper-200/40 p-7">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-500">
                Positioning
              </span>
              <p className="mt-6 font-serif text-3xl italic leading-snug text-ink-900">
                Curiosity meets structured execution.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-ink-500">
                As an emerging MBA candidate with an engineering foundation, I&apos;m exploring
                how these five disciplines reinforce one another in real brand, product, and
                growth decisions.
              </p>
            </div>
            <a
              href="#projects"
              className="mt-8 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-ink-900 transition-colors hover:text-lime-deep"
            >
              Browse All 8 Projects
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
