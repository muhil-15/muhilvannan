import { motion } from 'framer-motion';
import {
  Activity,
  BookOpen,
  Mic,
  Music,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { beyondItems } from '../data/beyond';
import { BeyondItem } from '../types';

const iconMap: Record<BeyondItem['icon'], typeof Music> = {
  music: Music,
  book: BookOpen,
  mic: Mic,
  cricket: Trophy,
  pickleball: Activity,
  sparkles: Sparkles,
};

export function Beyond() {
  return (
    <section
      id="beyond"
      className="border-t border-paper-300 bg-paper-200 py-24 text-ink-900 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mb-12 flex items-center justify-between border-b border-paper-400/70 pb-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-500">
            08 / Beyond the Professional World
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-500">
            Human Side
          </span>
        </div>

        <div className="mb-14 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="text-balance text-3xl font-semibold leading-[1.08] tracking-editorial text-ink-900 sm:text-5xl">
            Curiosity Doesn&apos;t{' '}
            <span className="font-serif font-normal italic text-ink-700">Clock Out.</span>
          </h2>
          <p className="max-w-md text-sm leading-relaxed text-ink-500 sm:text-base">
            The songs, books, debates, rallies, and stages that keep energy high and thinking
            well-rounded outside the classroom.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {beyondItems.map((item, index) => {
            const Icon = iconMap[item.icon];
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.04 }}
                className="group rounded-sm border border-paper-300 bg-paper-50 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-charcoal-900/50 hover:shadow-md"
              >
                <div className="mb-6 flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-sm bg-paper-200 text-ink-900 transition-colors group-hover:bg-charcoal-900 group-hover:text-lime-accent">
                    <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-500">
                    {item.subtitle}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-ink-900">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-500">
                  {item.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
