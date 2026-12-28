import { motion } from 'framer-motion';
import { ArrowUpRight, FileBadge2 } from 'lucide-react';
import { certifications } from '../data/certifications';

export function Certifications() {
  return (
    <section
      id="certifications"
      className="border-y border-paper-300 bg-paper-200 py-24 text-ink-900 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mb-12 flex items-center justify-between border-b border-paper-400/70 pb-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-500">
            06 / Certifications &amp; Job Simulations
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-500">
            {certifications.length} Credentials
          </span>
        </div>

        <div className="mb-14 max-w-3xl">
          <h2 className="text-balance text-3xl font-semibold leading-[1.1] tracking-editorial text-ink-900 sm:text-5xl">
            Applied Learning &amp;{' '}
            <span className="font-serif font-normal italic text-ink-700">
              Job Simulations.
            </span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-500">
            Practical exposure across consulting, project management, product thinking, markets,
            digital transformation, and cybersecurity.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, index) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.04 }}
              className="flex flex-col justify-between rounded-sm border border-paper-300 bg-paper-50 p-6 transition-all hover:border-charcoal-900/50 hover:shadow-md"
            >
              <div>
                {/* Issuer Badge or Certificate Thumbnail */}
                <div className="mb-6 flex items-start justify-between gap-4">
                  {cert.certificateImage ? (
                    <img
                      src={cert.certificateImage}
                      alt={`${cert.title} certificate`}
                      className="h-14 w-20 rounded-sm border border-paper-300 object-cover"
                    />
                  ) : (
                    <div className="flex h-12 min-w-12 items-center justify-center rounded-sm bg-charcoal-900 px-3 font-mono text-xs font-semibold tracking-[0.12em] text-lime-accent">
                      {cert.issuerMonogram}
                    </div>
                  )}

                  <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-500">
                    <FileBadge2 className="h-3.5 w-3.5" />
                    {cert.category}
                  </span>
                </div>

                <h3 className="text-lg font-semibold leading-snug text-ink-900">{cert.title}</h3>

                <dl className="mt-4 space-y-2 border-t border-paper-300/80 pt-4 text-xs">
                  <div className="flex items-baseline justify-between gap-2">
                    <dt className="font-mono uppercase tracking-[0.12em] text-ink-500">
                      Issuer
                    </dt>
                    <dd
                      className={
                        cert.issuer
                          ? 'font-semibold text-ink-900'
                          : 'italic text-ink-400'
                      }
                    >
                      {cert.issuer ?? 'Details pending'}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-2">
                    <dt className="font-mono uppercase tracking-[0.12em] text-ink-500">
                      Completed
                    </dt>
                    <dd
                      className={
                        cert.completionDate
                          ? 'font-medium text-ink-900'
                          : 'italic text-ink-400'
                      }
                    >
                      {cert.completionDate ?? 'To be updated'}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6 border-t border-paper-300 pt-4">
                {cert.credentialUrl ? (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-ink-900 hover:text-lime-deep"
                  >
                    Verify Credential
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span className="font-mono text-[10.5px] text-ink-400">
                    Verification link available on request
                  </span>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
