import React, { useState } from 'react';
import { 
  ChevronDown, 
  HelpCircle, 
  Search, 
  Send, 
  Sparkles, 
  Check, 
  Copy,
  Tag
} from 'lucide-react';
import { FAQItem, Language } from '../types';
import { translations } from '../translations';

interface FAQViewProps {
  faqs: FAQItem[];
  language: Language;
  searchQuery: string;
  onNavigateToReport: () => void;
}

export const FAQView: React.FC<FAQViewProps> = ({
  faqs,
  language,
  searchQuery,
  onNavigateToReport,
}) => {
  const t = translations[language];
  const [openIds, setOpenIds] = useState<{ [key: string]: boolean }>({ 'faq-1': true, 'faq-2': true });
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const toggleFAQ = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCopy = (faq: FAQItem) => {
    const text = `${language === 'en' ? faq.questionEn : faq.questionBn}\n\n${
      language === 'en' ? faq.answerEn : faq.answerBn
    }`;
    navigator.clipboard.writeText(text);
    setCopiedId(faq.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filterOptions = [
    { id: 'all', label: t.faq.filterAll },
    { id: 'apk', label: t.faq.filterApk },
    { id: 'github', label: t.faq.filterGithub },
    { id: 'troubleshooting', label: t.faq.filterTroubleshooting },
    { id: 'general', label: t.faq.filterGeneral },
  ];

  const filteredFaqs = faqs.filter((item) => {
    const q = language === 'en' ? item.questionEn : item.questionBn;
    const a = language === 'en' ? item.answerEn : item.answerBn;
    const matchesSearch =
      searchQuery === '' ||
      q.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesFilter = activeFilter === 'all' || item.category === activeFilter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header Banner */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold mb-2">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>{t.faq.title}</span>
            </div>
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
              {t.faq.title}
            </h2>
            <p className="text-slate-600 text-sm mt-1">
              {t.faq.subtitle}
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-1.5">
            {filterOptions.map((opt) => (
              <button
                key={opt.id}
                id={`faq-filter-${opt.id}`}
                onClick={() => setActiveFilter(opt.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  activeFilter === opt.id
                    ? 'bg-blue-600 text-white shadow-xs font-semibold'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Accordion FAQ Items */}
      <div className="space-y-3">
        {filteredFaqs.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl border border-slate-200 p-8">
            <Search className="w-8 h-8 text-slate-400 mx-auto mb-3" />
            <p className="text-slate-600 text-sm font-medium">{t.faq.noResults}</p>
          </div>
        ) : (
          filteredFaqs.map((faq) => {
            const isOpen = !!openIds[faq.id];
            const question = language === 'en' ? faq.questionEn : faq.questionBn;
            const answer = language === 'en' ? faq.answerEn : faq.answerBn;

            return (
              <div
                key={faq.id}
                id={`faq-item-${faq.id}`}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden transition-all duration-200 hover:border-slate-300 shadow-xs"
              >
                <button
                  onClick={() => toggleFAQ(faq.id)}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 focus:outline-none focus:bg-slate-50 transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-100 text-blue-700 text-xs font-bold shrink-0">
                      ?
                    </span>
                    <span className="text-sm sm:text-base font-semibold text-slate-900">
                      {question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-blue-600' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/50">
                    <p className="text-slate-700">{answer}</p>

                    <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-200/60">
                      <div className="flex items-center space-x-1.5">
                        <Tag className="w-3 h-3 text-slate-400" />
                        {faq.tags.map((tag) => (
                          <span
                            key={tag}
                            className="bg-slate-200/80 text-slate-600 text-[10px] font-medium px-2 py-0.5 rounded"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <button
                        onClick={() => handleCopy(faq)}
                        className="inline-flex items-center space-x-1 text-xs text-slate-500 hover:text-blue-600 font-medium"
                      >
                        {copiedId === faq.id ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                            <span className="text-emerald-600 font-bold">
                              {language === 'en' ? 'Copied' : 'কপি হয়েছে'}
                            </span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>{language === 'en' ? 'Copy Answer' : 'উত্তর কপি করুন'}</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Still need help callout */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h4 className="text-base font-bold text-slate-900">
            {t.faq.haveMoreQuestions}
          </h4>
          <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
            {t.faq.reportPrompt}
          </p>
        </div>
        <button
          id="faq-jump-report-btn"
          onClick={onNavigateToReport}
          className="inline-flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold shadow-sm transition-colors shrink-0"
        >
          <Send className="w-4 h-4" />
          <span>{t.categories['report-problem']}</span>
        </button>
      </div>
    </div>
  );
};
