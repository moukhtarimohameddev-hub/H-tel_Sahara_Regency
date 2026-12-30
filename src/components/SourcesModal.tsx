'use client';

import { useEffect } from 'react';
import { X } from 'lucide-react';
import { Language, VERIFICATION_MATRIX } from '../config/hotel';
import { Translations } from '../i18n/translations';

interface SourcesModalProps {
  lang: Language;
  t: Translations;
  open: boolean;
  onClose: () => void;
}

export function SourcesModal({ lang, t, open, onClose }: SourcesModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sources-modal-title"
    >
      <div
        className="absolute inset-0 bg-[#0E1B29]/75 backdrop-blur-xs"
        onClick={onClose}
      />
      <div className="relative z-10 max-h-[88vh] w-full max-w-3xl overflow-y-auto bg-[#F8F6F1] border hairline-navy p-7 md:p-10 shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b hairline-navy pb-5">
          <div>
            <h2
              id="sources-modal-title"
              className="font-display text-2xl font-medium text-[#17283B] md:text-3xl"
            >
              {t.sourcesModal.title}
            </h2>
            <p className="mt-1.5 text-sm text-[#5A5650]">
              {t.sourcesModal.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.sourcesModal.close}
            className="inline-flex h-10 w-10 items-center justify-center text-[#5A5650] hover:text-[#17283B] shrink-0 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-7 space-y-7 text-sm">
          <div>
            <h3 className="font-sans text-xs font-semibold tracking-[0.12em] uppercase text-[#17283B]">
              {t.sourcesModal.verifiedTitle}
            </h3>
            <ul className="mt-3 space-y-2 text-[#252525]">
              {VERIFICATION_MATRIX.verifiedFromDirectories.map((item) => (
                <li key={item.en} className="border-b hairline-navy/60 pb-2">
                  {item[lang]}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-sans text-xs font-semibold tracking-[0.12em] uppercase text-[#977A48]">
              {t.sourcesModal.pendingTitle}
            </h3>
            <ul className="mt-3 space-y-2 text-[#252525]">
              {VERIFICATION_MATRIX.pendingConfirmation.map((item) => (
                <li key={item.en} className="border-b hairline-navy/60 pb-2">
                  {item[lang]}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-sans text-xs font-semibold tracking-[0.12em] uppercase text-[#17283B]">
              {t.sourcesModal.assetsTitle}
            </h3>
            <ul className="mt-3 space-y-2 text-[#5A5650]">
              {VERIFICATION_MATRIX.destinationReferences.map((ref) => (
                <li key={ref.label}>
                  <span className="font-medium text-[#17283B]">{ref.label}</span>
                  {' · '}
                  <span>{ref.note}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="border-t hairline-navy pt-5 text-xs leading-relaxed text-[#5A5650]">
            {t.sourcesModal.licenseNote}
          </p>
        </div>

        <div className="mt-7 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="bg-[#17283B] px-6 py-2.5 text-xs font-semibold tracking-[0.05em] text-[#F8F6F1] hover:bg-[#B99A65] hover:text-[#17283B] cursor-pointer"
          >
            {t.sourcesModal.close}
          </button>
        </div>
      </div>
    </div>
  );
}
