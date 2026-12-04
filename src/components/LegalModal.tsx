import React, { useEffect } from 'react';
import { X, ShieldCheck, FileText, Lock, Clock } from 'lucide-react';
import { Language } from '../types';
import { LegalDocKey, legalDocuments } from '../legalData';

interface LegalModalProps {
  activeDoc: LegalDocKey | null;
  onSelectDoc: (doc: LegalDocKey) => void;
  onClose: () => void;
  currentLang: Language;
}

export const LegalModal: React.FC<LegalModalProps> = ({
  activeDoc,
  onSelectDoc,
  onClose,
  currentLang
}) => {
  useEffect(() => {
    if (!activeDoc) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeDoc, onClose]);

  if (!activeDoc) return null;

  const doc = legalDocuments[activeDoc];
  const docTabs: { key: LegalDocKey; Icon: React.ElementType }[] = [
    { key: 'privacy', Icon: Lock },
    { key: 'terms', Icon: FileText },
    { key: 'security', Icon: ShieldCheck },
    { key: 'sla', Icon: Clock }
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={currentLang === 'en' ? doc.titleEn : doc.titleBn}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#090B10]/85 backdrop-blur-sm"
    >
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#11151E] border border-white/[0.12] rounded-xl p-6 sm:p-8 space-y-6 text-left text-slate-100">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-mono text-blue-400">
              {currentLang === 'en' ? doc.updatedEn : doc.updatedBn}
            </p>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-white mt-1">
              {currentLang === 'en' ? doc.titleEn : doc.titleBn}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={currentLang === 'en' ? 'Close' : 'বন্ধ করুন'}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.06]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5 p-1 rounded-lg bg-[#090B10] border border-white/[0.08]">
          {docTabs.map(({ key, Icon }) => {
            const tabDoc = legalDocuments[key];
            const isSelected = key === activeDoc;
            return (
              <button
                key={key}
                type="button"
                onClick={() => onSelectDoc(key)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-colors ${
                  isSelected
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{currentLang === 'en' ? tabDoc.titleEn : tabDoc.titleBn}</span>
              </button>
            );
          })}
        </div>

        <div className="space-y-4">
          {doc.sections.map((sec, idx) => (
            <div
              key={idx}
              className="p-4 rounded-lg bg-[#090B10] border border-white/[0.06] space-y-2"
            >
              <h4 className="text-sm font-semibold text-white">
                {currentLang === 'en' ? sec.headingEn : sec.headingBn}
              </h4>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {currentLang === 'en' ? sec.bodyEn : sec.bodyBn}
              </p>
            </div>
          ))}
        </div>

        <div className="pt-4 border-t border-white/[0.08] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors"
          >
            {currentLang === 'en' ? 'Close Document' : 'ডকুমেন্ট বন্ধ করুন'}
          </button>
        </div>
      </div>
    </div>
  );
};
