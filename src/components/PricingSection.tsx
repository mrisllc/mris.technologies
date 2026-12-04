import React from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../translations';
import { pricingPlans } from '../data';
import { CostEstimator } from './CostEstimator';

interface PricingSectionProps {
  currentLang: Language;
  onOpenConsultation: () => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({
  currentLang,
  onOpenConsultation
}) => {
  const t = translations[currentLang];

  return (
    <section id="pricing-section" className="py-20 bg-[#0D1017] text-slate-100 border-b border-white/[0.08]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-3 mb-12 text-left">
          <p className="text-xs font-medium text-blue-400">{t.pricing.badge}</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            {t.pricing.title}
          </h2>
          <p className="text-slate-400 text-base leading-relaxed">
            {t.pricing.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-16 items-stretch">
          {pricingPlans.map((plan) => {
            const name = currentLang === 'en' ? plan.nameEn : plan.nameBn;
            const tagline = currentLang === 'en' ? plan.taglineEn : plan.taglineBn;
            const price = currentLang === 'en' ? plan.priceEn : plan.priceBn;
            const period = currentLang === 'en' ? plan.periodEn : plan.periodBn;
            const features = currentLang === 'en' ? plan.featuresEn : plan.featuresBn;
            const btnText = currentLang === 'en' ? plan.buttonTextEn : plan.buttonTextBn;

            return (
              <div
                key={plan.id}
                id={`pricing-card-${plan.id}`}
                className={`rounded-xl p-7 flex flex-col justify-between text-left bg-[#11151E] ${
                  plan.popular
                    ? 'border border-blue-500'
                    : 'border border-white/[0.08]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-xl font-bold text-white">{name}</h3>
                    {plan.popular && (
                      <span className="text-xs font-medium text-blue-400 whitespace-nowrap">
                        {currentLang === 'en' ? 'Recommended' : 'প্রস্তাবিত'}
                      </span>
                    )}
                  </div>

                  <p className="text-xs sm:text-sm text-slate-400 mt-2 min-h-[40px]">
                    {tagline}
                  </p>

                  <div className="mt-6 pb-6 border-b border-white/[0.08]">
                    <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-1">
                      <span className="font-mono text-3xl sm:text-4xl font-bold text-white tabular-nums tracking-tight">
                        {price}
                      </span>
                      <span className="text-xs text-slate-400">
                        {period}
                      </span>
                    </div>
                  </div>

                  <div className="mt-6 space-y-3">
                    {features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                        <Check className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-4">
                  <button
                    type="button"
                    onClick={onOpenConsultation}
                    className={`w-full py-2.5 px-4 rounded-lg font-semibold text-xs sm:text-sm transition-colors flex items-center justify-center gap-2 ${
                      plan.popular
                        ? 'bg-blue-600 hover:bg-blue-500 text-white'
                        : 'bg-[#090B10] hover:bg-white/[0.06] text-slate-200 border border-white/[0.08]'
                    }`}
                  >
                    <span>{btnText}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <CostEstimator currentLang={currentLang} onOpenConsultation={onOpenConsultation} />
      </div>
    </section>
  );
};
