import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, TrendingUp, X, Target, Cpu } from 'lucide-react';
import { Language, PortfolioItem } from '../types';
import { translations } from '../translations';
import { portfolioData } from '../data';

interface PortfolioSectionProps {
  currentLang: Language;
  onOpenConsultation: () => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  currentLang,
  onOpenConsultation
}) => {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [selectedCase, setSelectedCase] = useState<PortfolioItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const t = translations[currentLang];

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCase(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const filters = [
    { key: 'all', label: t.portfolio.filterAll },
    { key: 'fintech', label: t.portfolio.filterFintech },
    { key: 'healthcare', label: t.portfolio.filterHealthcare },
    { key: 'ecommerce', label: t.portfolio.filterEcommerce },
    { key: 'saas', label: t.portfolio.filterSaas }
  ];

  const filteredCases =
    activeFilter === 'all'
      ? portfolioData
      : portfolioData.filter((c) => c.category === activeFilter);

  const getCategoryLabel = (cat: string) => {
    if (currentLang === 'en') {
      const map: Record<string, string> = {
        fintech: 'FinTech & Banking',
        healthcare: 'Healthcare',
        ecommerce: 'E-Commerce',
        saas: 'Enterprise SaaS'
      };
      return map[cat] || cat;
    }
    const mapBn: Record<string, string> = {
      fintech: 'ফিনটেক ও ব্যাংকিং',
      healthcare: 'স্বাস্থ্যসেবা',
      ecommerce: 'ই-কমার্স',
      saas: 'এন্টারপ্রাইজ সাস'
    };
    return mapBn[cat] || cat;
  };

  return (
    <section id="portfolio-section" className="py-20 bg-[#0D1017] text-slate-100 border-b border-white/[0.08]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 text-left">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-medium text-blue-400">{t.portfolio.badge}</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              {t.portfolio.title}
            </h2>
            <p className="text-slate-400 text-base leading-relaxed">
              {t.portfolio.subtitle}
            </p>
          </div>

          {/* Segmented Filter Controls */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#11151E] border border-white/[0.08] w-fit max-w-full">
            {filters.map((flt) => (
              <button
                key={flt.key}
                type="button"
                id={`portfolio-filter-${flt.key}`}
                onClick={() => setActiveFilter(flt.key)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  activeFilter === flt.key
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {flt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredCases.map((item) => {
            const title = currentLang === 'en' ? item.titleEn : item.titleBn;
            const client = currentLang === 'en' ? item.clientEn : item.clientBn;
            const impact = currentLang === 'en' ? item.impactEn : item.impactBn;
            const summary = currentLang === 'en' ? item.summaryEn : item.summaryBn;
            const hasFailed = failedImages[item.id];

            return (
              <article
                key={item.id}
                id={`case-card-${item.id}`}
                className="rounded-xl bg-[#11151E] border border-white/[0.08] hover:border-white/[0.16] overflow-hidden flex flex-col justify-between transition-colors group"
              >
                <div className="relative h-56 w-full overflow-hidden bg-[#090B10]">
                  {!hasFailed ? (
                    <img
                      src={item.image}
                      alt={title}
                      referrerPolicy="no-referrer"
                      onError={() => setFailedImages((prev) => ({ ...prev, [item.id]: true }))}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#11151E] to-[#090B10] p-6">
                      <span className="font-display text-lg font-semibold text-slate-300">{title}</span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#11151E] via-[#11151E]/35 to-transparent" />

                  <div className="absolute bottom-3 left-5 right-5 flex items-start gap-2 text-xs font-semibold text-emerald-300">
                    <TrendingUp className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span className="leading-snug">{impact}</span>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between text-left space-y-4">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-400 font-mono tabular-nums">
                      <span className="text-blue-400">{getCategoryLabel(item.category)}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.year}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-sans">{client}</span>
                    </div>

                    <h3 className="font-display text-xl font-bold text-white leading-snug">
                      {title}
                    </h3>

                    <p className="text-slate-300 text-sm leading-relaxed">
                      {summary}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-white/[0.06] flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-slate-400">
                    {item.tags.map((tg, idx) => (
                      <React.Fragment key={tg}>
                        {idx > 0 && <span aria-hidden="true" className="text-slate-600">·</span>}
                        <span>{tg}</span>
                      </React.Fragment>
                    ))}
                  </div>

                  <button
                    type="button"
                    id={`btn-case-${item.id}`}
                    onClick={() => setSelectedCase(item)}
                    className="w-full py-2.5 px-4 rounded-lg bg-[#090B10] hover:bg-blue-600 text-slate-200 hover:text-white border border-white/[0.08] hover:border-blue-600 text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <span>{t.portfolio.viewCaseStudy}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Case Study Modal */}
      {selectedCase && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedCase(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#090B10]/85 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#11151E] border border-white/[0.12] rounded-xl p-6 sm:p-8 space-y-6 text-left"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-mono text-blue-400 tabular-nums">
                  {getCategoryLabel(selectedCase.category)} · {selectedCase.year}
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-white mt-1">
                  {currentLang === 'en' ? selectedCase.titleEn : selectedCase.titleBn}
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  {t.portfolio.client}: {currentLang === 'en' ? selectedCase.clientEn : selectedCase.clientBn}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCase(null)}
                className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-white/[0.06]"
                aria-label={t.portfolio.closeModal}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 rounded-lg bg-[#090B10] border border-emerald-500/30 flex items-center gap-3">
              <TrendingUp className="w-5 h-5 text-emerald-400 shrink-0" />
              <div>
                <span className="text-xs text-emerald-400 font-semibold block">
                  {t.portfolio.impact}
                </span>
                <span className="text-sm sm:text-base font-bold text-white">
                  {currentLang === 'en' ? selectedCase.impactEn : selectedCase.impactBn}
                </span>
              </div>
            </div>

            <div className="space-y-4 text-sm">
              <div className="p-4 rounded-lg bg-[#090B10] border border-white/[0.06]">
                <h4 className="text-xs font-semibold text-slate-400 mb-1.5 flex items-center gap-1.5">
                  <Target className="w-3.5 h-3.5 text-amber-400" />
                  <span>{t.portfolio.challenge}</span>
                </h4>
                <p className="text-slate-300 leading-relaxed">
                  {currentLang === 'en' ? selectedCase.challengeEn : selectedCase.challengeBn}
                </p>
              </div>

              <div className="p-4 rounded-lg bg-[#090B10] border border-white/[0.06]">
                <h4 className="text-xs font-semibold text-slate-400 mb-1.5 flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5 text-blue-400" />
                  <span>{t.portfolio.solution}</span>
                </h4>
                <p className="text-slate-300 leading-relaxed">
                  {currentLang === 'en' ? selectedCase.solutionEn : selectedCase.solutionBn}
                </p>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-slate-400 mb-3">
                {t.portfolio.resultsAchieved}
              </h4>
              <div className="space-y-2">
                {(currentLang === 'en' ? selectedCase.resultsEn : selectedCase.resultsBn).map((res, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200 p-3 rounded-lg bg-[#090B10] border border-white/[0.06]">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{res}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setSelectedCase(null)}
                className="px-4 py-2 rounded-lg bg-[#090B10] hover:bg-white/[0.06] text-slate-300 text-xs font-medium border border-white/[0.08]"
              >
                {t.portfolio.closeModal}
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedCase(null);
                  onOpenConsultation();
                }}
                className="px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors"
              >
                {currentLang === 'en' ? 'Discuss Similar Project' : 'অনুরূপ প্রজেক্ট নিয়ে আলোচনা করুন'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
