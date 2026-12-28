import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Clock,
  FileText,
  X,
} from 'lucide-react';
import { ProjectItem } from '../types';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function ProjectModal({ project, onClose, onPrev, onNext }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') onNext();
      if (event.key === 'ArrowLeft') onPrev();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose, onNext, onPrev]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-stretch justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-charcoal-950/75 backdrop-blur-sm"
          />

          {/* Case Study Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full max-w-4xl flex-col bg-paper-100 text-ink-900 shadow-2xl"
          >
            {/* Sticky Header */}
            <div className="flex shrink-0 items-center justify-between border-b border-paper-300 bg-paper-50 px-5 py-4 sm:px-8">
              <div className="flex items-center gap-3">
                <span className="rounded-sm bg-charcoal-900 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-lime-accent">
                  Case {project.number}
                </span>
                <span className="hidden font-mono text-[11px] uppercase tracking-[0.14em] text-ink-500 sm:inline">
                  {project.categoryLabel}
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-paper-300 bg-paper-100 text-ink-900 transition-colors hover:border-charcoal-900 hover:bg-charcoal-900 hover:text-paper-100"
                aria-label="Close case study"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Case Study Content */}
            <div className="flex-1 overflow-y-auto px-5 py-8 sm:px-8 sm:py-10">
              {/* Title */}
              <div className="mb-8">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-lime-deep">
                  {project.projectType}
                </p>
                <h2
                  id="case-study-title"
                  className="mt-2 text-3xl font-semibold leading-[1.1] tracking-editorial text-ink-900 sm:text-4xl"
                >
                  {project.title}
                </h2>
                {project.subtitle && (
                  <p className="mt-2 font-serif text-xl italic text-ink-500 sm:text-2xl">
                    {project.subtitle}
                  </p>
                )}
              </div>

              {/* Cover Visual */}
              <figure className="mb-8 overflow-hidden rounded-sm border border-paper-300 bg-charcoal-900">
                <img
                  src={project.coverImage}
                  alt={`${project.title} case study visual`}
                  className="aspect-[16/10] w-full object-cover"
                />
                {project.coverIsPlaceholder && (
                  <figcaption className="border-t border-paper-300 bg-paper-200 px-4 py-2.5 font-mono text-[10.5px] text-ink-500">
                    Conceptual editorial plate illustrating this case study.
                  </figcaption>
                )}
              </figure>

              {/* Metadata Grid */}
              <dl className="mb-10 grid grid-cols-1 gap-4 rounded-sm border border-paper-300 bg-paper-50 p-5 sm:grid-cols-3">
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-500">
                    Role
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-ink-900">{project.role}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-500">
                    Discipline
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-ink-900">
                    {project.categoryLabel}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-500">
                    Format
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-ink-900">
                    {project.projectType}
                  </dd>
                </div>
              </dl>

              {/* Overview & Context */}
              <div className="space-y-9">
                <section>
                  <h3 className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-500">
                    Context &amp; Overview
                  </h3>
                  <p className="text-[15.5px] leading-[1.78] text-ink-700">{project.context}</p>
                </section>

                {/* Objectives & Contributions */}
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                  <section>
                    <h3 className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-500">
                      Objectives
                    </h3>
                    <ul className="space-y-2.5 text-sm leading-relaxed text-ink-700">
                      {project.objectives.map((item) => (
                        <li key={item} className="flex gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-charcoal-900" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </section>

                  <section>
                    <h3 className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-500">
                      My Contributions
                    </h3>
                    <ul className="space-y-2.5 text-sm leading-relaxed text-ink-700">
                      {project.contributions.map((item) => (
                        <li key={item} className="flex gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-lime-deep" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                </div>

                {/* Highlights (when provided) */}
                {project.highlights && project.highlights.length > 0 && (
                  <section className="rounded-sm bg-charcoal-900 p-6 text-paper-100">
                    <h3 className="mb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-lime-accent">
                      Key Dimensions Explored
                    </h3>
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                      {project.highlights.map((item) => (
                        <div key={item.label} className="border-t border-charcoal-700 pt-3">
                          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-paper-100">
                            {item.label}
                          </p>
                          <p className="mt-2 text-xs leading-relaxed text-paper-300">
                            {item.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {/* Methodology & Deliverables */}
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                  <section>
                    <h3 className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-500">
                      Methodology &amp; Approach
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {project.methodology.map((step) => (
                        <span
                          key={step}
                          className="rounded-sm border border-paper-300 bg-paper-50 px-3 py-1.5 text-xs font-medium text-ink-700"
                        >
                          {step}
                        </span>
                      ))}
                    </div>
                  </section>

                  <section>
                    <h3 className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-500">
                      Deliverables
                    </h3>
                    <ul className="space-y-2 text-sm text-ink-700">
                      {project.deliverables.map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <FileText className="h-3.5 w-3.5 shrink-0 text-ink-500" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                </div>

                {/* Learnings */}
                <section className="rounded-sm border border-paper-300 bg-paper-200/70 p-6">
                  <h3 className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-500">
                    Key Learnings
                  </h3>
                  <ul className="space-y-3 font-serif text-xl italic leading-snug text-ink-900">
                    {project.learnings.map((learning) => (
                      <li key={learning}>&ldquo;{learning}&rdquo;</li>
                    ))}
                  </ul>
                </section>

                {/* Project Links (Active or Honest Placeholder) */}
                <section className="border-t border-paper-300 pt-6">
                  <h3 className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-500">
                    Resources &amp; Links
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {project.links.map((link) =>
                      link.url ? (
                        <a
                          key={link.label}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-sm bg-charcoal-900 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-lime-accent transition-colors hover:bg-charcoal-800"
                        >
                          {link.label}
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <span
                          key={link.label}
                          className="inline-flex items-center gap-2 rounded-sm border border-dashed border-paper-400 bg-paper-50 px-4 py-2.5 text-xs text-ink-500"
                        >
                          <Clock className="h-3.5 w-3.5" />
                          <span>{link.label} — available on request</span>
                        </span>
                      )
                    )}
                  </div>
                </section>
              </div>
            </div>

            {/* Sticky Bottom Prev/Next Navigation */}
            <div className="flex shrink-0 items-center justify-between border-t border-paper-300 bg-paper-50 px-5 py-4 sm:px-8">
              <button
                type="button"
                onClick={onPrev}
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-ink-700 transition-colors hover:text-ink-900"
              >
                <ArrowLeft className="h-4 w-4" />
                Previous
              </button>
              <button
                type="button"
                onClick={onClose}
                className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-500 hover:text-ink-900"
              >
                Close [Esc]
              </button>
              <button
                type="button"
                onClick={onNext}
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-ink-700 transition-colors hover:text-ink-900"
              >
                Next
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
