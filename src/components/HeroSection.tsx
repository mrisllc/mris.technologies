import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { Language, NavTab } from '../types';
import { translations } from '../translations';
import { assetUrl } from '../utils/assetUrl';

interface HeroSectionProps {
  currentLang: Language;
  onNavigate: (tab: NavTab) => void;
  onOpenConsultation: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  currentLang,
  onNavigate,
  onOpenConsultation
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const t = translations[currentLang];

  return (
    <section className="bg-[#090B10] text-slate-100 pt-14 pb-20 lg:pt-20 lg:pb-24 border-b border-white/[0.08]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Value Proposition */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6 text-left">
            <p className="text-xs sm:text-sm font-medium text-blue-400 tracking-wide">
              {currentLang === 'en'
                ? 'MRIS Technologies Co LIMITED · ISO 27001 & SOC 2 Type II Certified'
                : 'এমআরআইএস টেকনোলজিস কো লিমিটেড · আইএসও ২৭০০১ ও এসওসি২ সার্টিফাইড'}
            </p>

            <h1
              className={`font-display font-bold tracking-tight text-white ${
                currentLang === 'bn'
                  ? 'text-[clamp(1.75rem,3.6vw,3.25rem)] leading-[1.28]'
                  : 'text-[clamp(2.1rem,4vw,3.65rem)] leading-[1.12]'
              }`}
            >
              {t.hero.headlinePrefix}{' '}
              <span className="text-blue-400">{t.hero.headlineHighlight}</span>{' '}
              {t.hero.headlineSuffix}
            </h1>

            <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
              {t.hero.subheadline}
            </p>

            {/* Primary Action + Quiet Secondary Action */}
            <div className="pt-2 flex flex-wrap items-center gap-3 sm:gap-4">
              <button
                type="button"
                id="hero-cta-quote"
                onClick={onOpenConsultation}
                className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm max-w-full whitespace-normal sm:whitespace-nowrap text-center transition-colors"
              >
                <span>{t.hero.ctaQuote}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>

              <button
                type="button"
                id="hero-cta-estimator"
                onClick={() => onNavigate('pricing')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#11151E] hover:bg-[#171C28] text-slate-200 hover:text-white font-medium text-sm border border-white/[0.08] max-w-full whitespace-normal sm:whitespace-nowrap text-center transition-colors"
              >
                <span>{t.hero.ctaEstimator}</span>
              </button>
            </div>

            {/* Clean Inline SLA Trust Row */}
            <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-400">
              <div className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                <span>{currentLang === 'en' ? '99.98% Tier-4 Cloud SLA' : '৯৯.৯৮% টিয়ার-৪ ক্লাউড এসএলএ'}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                <span>{currentLang === 'en' ? 'Zero-Downtime Migration' : 'জিরো-ডাউনটাইম মাইগ্রেশন'}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                <span>{currentLang === 'en' ? 'HIPAA & PCI-DSS Ready' : 'এইচআইপিএএ ও পিসিআই-ডিএসএস প্রস্তুত'}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Full-Height Architectural Hero Photograph */}
          <div className="lg:col-span-5 flex">
            <div className="relative w-full min-h-[300px] lg:h-full rounded-xl overflow-hidden bg-[#11151E] border border-white/[0.08]">
              {!imgFailed ? (
                <img
                  src={assetUrl('images/hero_enterprise_hq_1796384630140.jpg')}
                  alt={
                    currentLang === 'en'
                      ? 'MRIS Technologies Co LIMITED global engineering headquarters'
                      : 'এমআরআইএস টেকনোলজিস কো লিমিটেড গ্লোবাল ইঞ্জিনিয়ারিং হেডকোয়ার্টার'
                  }
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full min-h-[320px] flex flex-col justify-end p-6 bg-gradient-to-br from-[#11151E] via-[#0E131D] to-[#090B10]">
                  <p className="font-display text-lg font-semibold text-white">
                    {currentLang === 'en' ? 'Global Engineering Operations' : 'বৈশ্বিক ইঞ্জিনিয়ারিং অপারেশন'}
                  </p>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#090B10]/90 via-[#090B10]/20 to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-slate-300">
                <span className="font-medium">
                  {currentLang === 'en'
                    ? 'New York · London · Singapore'
                    : 'নিউইয়র্ক · লন্ডন · সিঙ্গাপুর'}
                </span>
                <span className="font-mono text-slate-400 tabular-nums">2018 — 2026</span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column KPI Strip */}
        <div className="mt-14 pt-10 border-t border-white/[0.08] grid grid-cols-2 lg:grid-cols-4 gap-6">
          {t.stats.map((st, idx) => (
            <div key={idx} className="text-left space-y-1">
              <div className="font-mono text-2xl sm:text-3xl font-bold text-white tabular-nums tracking-tight">
                {st.value}
              </div>
              <div className="text-sm font-semibold text-slate-200">
                {st.label}
              </div>
              <div className="text-xs text-slate-400 leading-relaxed">
                {st.desc}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
