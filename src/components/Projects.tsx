import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { projects, projectCategories } from '../data/projects';
import { ProjectCategory } from '../types';

interface ProjectsProps {
  onOpenProject: (projectId: string) => void;
}

export function Projects({ onOpenProject }: ProjectsProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');

  const visibleProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((item) => item.filterGroup === activeCategory);

  return (
    <section id="projects" className="bg-paper-100 py-24 text-ink-900 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mb-12 flex items-center justify-between border-b border-paper-300 pb-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-500">
            03 / Project Portfolio
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-500">
            {visibleProjects.length} Case {visibleProjects.length === 1 ? 'Study' : 'Studies'}
          </span>
        </div>

        {/* Heading + Filter Controls */}
        <div className="mb-12 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-balance text-3xl font-semibold leading-[1.1] tracking-editorial text-ink-900 sm:text-5xl">
              Selected Work &amp;{' '}
              <span className="font-serif font-normal italic text-ink-700">Case Studies.</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-500">
              Independent brand audits, consumer research, field studies, product proposals, and
              IEEE-accepted engineering research. Click any project for the full case-study view.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {projectCategories.map((category) => {
              const selected = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={selected}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-sm border px-3.5 py-2 text-xs font-medium tracking-[0.06em] transition-all ${
                    selected
                      ? 'border-charcoal-900 bg-charcoal-900 text-lime-accent'
                      : 'border-paper-300 bg-paper-50 text-ink-700 hover:border-charcoal-900/40'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Case Study Grid */}
        <motion.div layout className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, index) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.35, delay: index * 0.03 }}
                onClick={() => onOpenProject(project.id)}
                className="group flex cursor-pointer flex-col overflow-hidden rounded-sm border border-paper-300 bg-paper-50 transition-all duration-300 hover:border-charcoal-900/60 hover:shadow-xl"
              >
                {/* Cover Plate */}
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-paper-300 bg-charcoal-900">
                  <img
                    src={project.coverImage}
                    alt={`${project.title} visual cover`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <span className="absolute right-3 top-3 rounded-sm bg-charcoal-900/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-paper-100 backdrop-blur-sm">
                    {project.projectType}
                  </span>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="mb-3 flex items-center justify-between gap-4">
                      <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-500">
                        {project.number} · {project.categoryLabel}
                      </span>
                    </div>

                    <h3 className="text-xl font-semibold leading-snug tracking-tight text-ink-900 transition-colors group-hover:text-lime-deep sm:text-2xl">
                      {project.title}
                    </h3>

                    {project.subtitle && (
                      <p className="mt-1 font-serif text-lg italic text-ink-500">
                        {project.subtitle}
                      </p>
                    )}

                    <p className="mt-4 text-sm leading-relaxed text-ink-700">
                      {project.summary}
                    </p>
                  </div>

                  {/* Card Footer */}
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-paper-300 pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-sm bg-paper-200 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.06em] text-ink-700"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation();
                        onOpenProject(project.id);
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-ink-900 transition-colors group-hover:text-lime-deep"
                    >
                      View Case Study
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        <p className="mt-10 text-center font-mono text-[11px] text-ink-500">
          Conceptual editorial plates accompany each case study. Presentation decks, reports, and
          supporting materials are linked inside individual cases as finalized.
        </p>
      </div>
    </section>
  );
}
