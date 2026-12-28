import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, FileText, Mail, X } from 'lucide-react';
import { profile } from '../data/profile';

interface ResumeNoticeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeNoticeModal({ isOpen, onClose }: ResumeNoticeModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-5"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-charcoal-950/80 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            className="relative z-10 w-full max-w-md rounded-sm border border-charcoal-700 bg-charcoal-900 p-7 text-paper-100 shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close dialog"
              className="absolute right-4 top-4 rounded-sm border border-charcoal-700 p-1.5 text-ink-400 hover:border-lime-accent hover:text-paper-100"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="inline-flex h-10 w-10 items-center justify-center rounded-sm bg-charcoal-800 text-lime-accent">
              <FileText className="h-5 w-5" />
            </span>

            <h3 id="resume-modal-title" className="mt-5 text-2xl font-semibold tracking-tight">
              Résumé Upload Pending
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-paper-300">
              {profile.resumePlaceholderNote}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`mailto:${profile.email}?subject=Request%20for%20Resume%20%E2%80%94%20Muhil%20Vannan%20J%20S`}
                className="inline-flex items-center gap-2 rounded-sm bg-lime-accent px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-charcoal-950 hover:bg-lime-hover"
              >
                <Mail className="h-3.5 w-3.5" />
                Request via Email
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm border border-charcoal-600 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-paper-100 hover:border-paper-300"
              >
                LinkedIn
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
