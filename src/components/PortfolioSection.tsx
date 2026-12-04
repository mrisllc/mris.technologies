import React, { useState } from 'react';
import { 
  Briefcase, 
  ArrowUpRight, 
  CheckCircle2, 
  TrendingUp, 
  X, 
  Calendar,
  Building,
  Target,
  Cpu
} from 'lucide-react';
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
  const t = translations[currentLang];

  const filters = [
    { key: 'all', label: t.portfolio.filterAll },
    { key: 'fintech', label: t.portfolio.filterFintech },
    { key: 'healthcare', label: t.portfolio.filterHealthcare },
    { key: 'ecommerce', label: t.portfolio.filterEcommerce },
    { key: 'saas', label: t.portfolio.filterSaas }
  ];

  const filteredCases = activeFilter === 'all'
    ? portfolioData
    : portfolioData.filter(c => c.category === activeFilter);

  return (
    <section id="portfolio-section" className="py-20 bg-slate-900/60 text-white relative border-y border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/80 border border-blue-500/30 text-blue-300 text-xs font-semibold uppercase tracking-wider">
            <Briefcase className="w-3.5 h-3.5" />
            <span>{t.portfolio.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-100">
            {t.portfolio.title}
          </h2>
          <p className="text-slate-400 text-base leading-relaxed">
            {t.portfolio.subtitle}
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {filters.map(flt => (
            <button
              key={flt.key}
              type="button"
              id={`portfolio-filter-${flt.key}`}
              onClick={() => setActiveFilter(flt.key)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                activeFilter === flt.key
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30 font-semibold'
                  : 'bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800'
              }`}
            >
              {flt.label}
            </button>
          ))}
        </div>

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredCases.map(item => {
            const title = currentLang === 'en' ? item.titleEn : item.titleBn;
            const client = currentLang === 'en' ? item.clientEn : item.clientBn;
            const impact = currentLang === 'en' ? item.impactEn : item.impactBn;
            const summary = currentLang === 'en' ? item.summaryEn : item.summaryBn;

            return (
              <div
                key={item.id}
                id={`case-card-${item.id}`}
                className="rounded-2xl bg-slate-950/90 border border-slate-800 hover:border-slate-700 overflow-hidden flex flex-col justify-between transition-all group hover:shadow-2xl hover:shadow-blue-950/20"
              >
                {/* Image & Overlay */}
                <div className="relative h-56 w-full overflow-hidden bg-slate-900">
                  <img
                    src={item.image}
                    alt={title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
                  
                  {/* Top Badges */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                    <span className="text-[11px] font-mono uppercase px-3 py-1 rounded-full bg-slate-900/90 text-blue-400 border border-slate-700 backdrop-blur-md">
                      {item.category}
                    </span>
                    <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-slate-900/80 text-slate-300 border border-slate-750 backdrop-blur-md">
                      {item.year}
                    </span>
                  </div>

                  {/* Impact Metric Banner */}
                  <div className="absolute bottom-3 left-4 right-4 p-2.5 rounded-xl bg-slate-900/95 border border-slate-700/80 backdrop-blur-md flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span className="text-xs font-semibold text-emerald-300 truncate">
                      {impact}
                    </span>
                  </div>
                </div>

                {/* Content Details */}
                <div className="p-6 flex-1 flex flex-col justify-between text-left space-y-4">
                  <div>
                    <div className="text-xs text-slate-400 flex items-center gap-1.5 mb-1">
                      <Building className="w-3.5 h-3.5 text-slate-500" />
                      <span>{client}</span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold text-slate-100 group-hover:text-blue-300 transition-colors leading-snug">
                      {title}
                    </h3>

                    <p className="text-slate-400 text-xs sm:text-sm mt-2 leading-relaxed">
                      {summary}
                    </p>
                  </div>

                  {/* Tags */}
                  <div className="pt-3 border-t border-slate-800/80 flex flex-wrap gap-1.5">
                    {item.tags.map((tg, idx) => (
                      <span key={idx} className="text-[10px] px-2 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800 font-mono">
                        {tg}
                      </span>
                    ))}
                  </div>

                  {/* Action Button */}
                  <button
                    type="button"
                    id={`btn-case-${item.id}`}
                    onClick={() => setSelectedCase(item)}
                    className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-blue-600/20 text-slate-300 hover:text-blue-300 border border-slate-800 hover:border-blue-500/40 text-xs font-semibold flex items-center justify-center gap-1.5 transition-all"
                  >
                    <span>{t.portfolio.viewCaseStudy}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Case Study Full Modal */}
      {selectedCase && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-slate-900 border border-slate-750 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6 text-left">
            {/* Modal Header */}
            <div className="flex items-start justify-between">
              <div>
                <span className="text-xs text-blue-400 font-mono uppercase">
                  {selectedCase.category} Case Study • {selectedCase.year}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">
                  {currentLang === 'en' ? selectedCase.titleEn : selectedCase.titleBn}
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  {t.portfolio.client}: {currentLang === 'en' ? selectedCase.clientEn : selectedCase.clientBn}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCase(null)}
                className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Impact Metric Bar */}
            <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/40 flex items-center gap-3">
              <TrendingUp className="w-5 h-5 text-emerald-400 shrink-0" />
              <div>
                <span className="text-xs text-emerald-400 font-semibold block uppercase">
                  {t.portfolio.impact}
                </span>
                <span className="text-sm sm:text-base font-bold text-emerald-200">
                  {currentLang === 'en' ? selectedCase.impactEn : selectedCase.impactBn}
                </span>
              </div>
            </div>

            {/* Challenge & Solution */}
            <div className="space-y-4 text-sm">
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1 flex items-center gap-1.5">
                  <Target className="w-3.5 h-3.5 text-amber-400" />
                  <span>{t.portfolio.challenge}</span>
                </h4>
                <p className="text-slate-300 leading-relaxed">
                  {currentLang === 'en' ? selectedCase.challengeEn : selectedCase.challengeBn}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1 flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5 text-blue-400" />
                  <span>{t.portfolio.solution}</span>
                </h4>
                <p className="text-slate-300 leading-relaxed">
                  {currentLang === 'en' ? selectedCase.solutionEn : selectedCase.solutionBn}
                </p>
              </div>
            </div>

            {/* Measurable Results */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                {t.portfolio.resultsAchieved}
              </h4>
              <div className="space-y-2">
                {(currentLang === 'en' ? selectedCase.resultsEn : selectedCase.resultsBn).map((res, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200 bg-slate-950/60 p-3 rounded-lg border border-slate-800">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{res}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setSelectedCase(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium"
              >
                {t.portfolio.closeModal}
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedCase(null);
                  onOpenConsultation();
                }}
                className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md shadow-blue-600/30"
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
