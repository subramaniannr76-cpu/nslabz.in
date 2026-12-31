import { X } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import type { LegalDocType, StudioTranslations } from '../types/studio';

interface LegalModalProps {
  t: StudioTranslations;
  docType: LegalDocType | null;
  onClose: () => void;
  onSelectDoc: (doc: LegalDocType) => void;
}

const LEGAL_TAB_IDS: LegalDocType[] = ['privacy', 'terms', 'disclaimer', 'cookies'];

export function LegalModal({ t, docType, onClose, onSelectDoc }: LegalModalProps) {
  if (!docType) return null;

  const activeDoc = t.legal.docs[docType];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={t.legal.titleSuffix}
    >
      <div className="flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-700 bg-[#060d1b] shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4">
          <h2 className="text-base font-bold text-white">
            {SITE_CONFIG.brandName} · {t.legal.titleSuffix}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.legal.closeAria}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700 text-slate-300 hover:border-slate-500 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto border-b border-slate-800 bg-[#0a1426] px-5 py-2.5">
          {LEGAL_TAB_IDS.map((tabId) => (
            <button
              key={tabId}
              type="button"
              onClick={() => onSelectDoc(tabId)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                docType === tabId
                  ? 'bg-[#14b8a6] text-[#04111d]'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              {t.legal.tabs[tabId]}
            </button>
          ))}
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto px-6 py-5 text-sm leading-relaxed text-slate-300">
          <h3 className="text-lg font-semibold text-white">{activeDoc.heading}</h3>
          <p className="text-xs text-slate-400">{t.legal.lastUpdated}</p>
          {activeDoc.paragraphs.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
          {docType === 'privacy' && (
            <p className="text-xs text-slate-400">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="text-[#e8c468] underline underline-offset-2"
              >
                {SITE_CONFIG.email}
              </a>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
