import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, Image as ImageIcon, X } from 'lucide-react';
import { achievements, recognitionPhotos } from '../data/achievements';

export function Achievements() {
  const [previewImg, setPreviewImg] = useState<{ src: string; alt: string } | null>(null);

  return (
    <section
      id="achievements"
      className="editorial-grain bg-charcoal-900 py-24 text-paper-100 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mb-12 flex items-center justify-between border-b border-charcoal-700 pb-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-lime-accent">
            04 / Achievements &amp; Recognition
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-400">
            Academic · Research · Stage
          </span>
        </div>

        <div className="mb-14 max-w-3xl">
          <h2 className="text-balance text-3xl font-semibold leading-[1.1] tracking-editorial text-paper-50 sm:text-5xl">
            Honours Earned Through{' '}
            <span className="font-serif font-normal italic text-lime-accent">
              Consistent Ownership.
            </span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-paper-300">
            Recognitions across academics, IEEE research, debate, student governance, and
            large-scale campus events.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Achievement Ledger */}
          <div className="lg:col-span-7">
            <ul className="divide-y divide-charcoal-700/80 border-y border-charcoal-700/80">
              {achievements.map((item, index) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: index * 0.04 }}
                  className="group py-6 transition-colors hover:bg-charcoal-850/50 sm:px-4"
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex-1 pr-4">
                      <div className="mb-2 flex flex-wrap items-center gap-2.5">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-lime-accent">
                          <Award className="h-3.5 w-3.5" />
                          {item.highlightTag}
                        </span>
                        <span className="font-mono text-[10.5px] text-ink-400">
                          · {item.year}
                        </span>
                      </div>

                      <h3 className="text-lg font-semibold leading-snug text-paper-50 sm:text-xl">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs font-medium uppercase tracking-[0.08em] text-paper-300/80">
                        {item.issuer}
                      </p>
                      <p className="mt-2.5 text-sm leading-relaxed text-paper-300">
                        {item.detail}
                      </p>
                    </div>

                    {item.certificateImage && (
                      <button
                        type="button"
                        onClick={() =>
                          setPreviewImg({
                            src: item.certificateImage!,
                            alt: `${item.title} certificate`,
                          })
                        }
                        className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-sm border border-lime-accent/50 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-lime-accent transition-colors hover:bg-lime-accent hover:text-charcoal-950"
                      >
                        <ImageIcon className="h-3.5 w-3.5" />
                        Certificate
                      </button>
                    )}
                  </div>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Companion Stage & Forum Photography */}
          <div className="space-y-6 lg:col-span-5">
            {recognitionPhotos.map((photo, index) => (
              <motion.figure
                key={photo.src}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: index * 0.1 }}
                className="overflow-hidden rounded-sm border border-charcoal-700 bg-charcoal-850"
              >
                <div className="w-full overflow-hidden">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className="h-auto w-full object-cover object-top transition-transform duration-700 hover:scale-[1.02]"
                  />
                </div>
                <figcaption className="border-t border-charcoal-700 px-4 py-3 font-mono text-[10.5px] uppercase tracking-[0.12em] text-paper-300">
                  {photo.caption}
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox for optional real certificate images */}
      <AnimatePresence>
        {previewImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewImg(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal-950/90 p-6 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
          >
            <button
              type="button"
              onClick={() => setPreviewImg(null)}
              aria-label="Close certificate preview"
              className="absolute right-6 top-6 rounded-sm border border-charcoal-600 p-2 text-paper-100 hover:border-lime-accent"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={previewImg.src}
              alt={previewImg.alt}
              className="max-h-[85vh] max-w-full rounded-sm border border-charcoal-700 object-contain"
              onClick={(event) => event.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
