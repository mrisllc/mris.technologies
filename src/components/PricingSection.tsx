import React from 'react';
import { Tag, Check, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';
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
    <section id="pricing-section" className="py-20 bg-slate-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/80 border border-blue-500/30 text-blue-300 text-xs font-semibold uppercase tracking-wider">
            <Tag className="w-3.5 h-3.5" />
            <span>{t.pricing.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-100">
            {t.pricing.title}
          </h2>
          <p className="text-slate-400 text-base leading-relaxed">
            {t.pricing.subtitle}
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20 items-stretch">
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
                className={`rounded-3xl p-8 flex flex-col justify-between text-left transition-all relative ${
                  plan.popular
                    ? 'bg-gradient-to-b from-blue-950/70 via-slate-900 to-slate-900 border-2 border-blue-500 shadow-2xl shadow-blue-950/50 -translate-y-2'
                    : 'bg-slate-900/70 border border-slate-800 hover:border-slate-700'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-blue-600 text-white text-[11px] font-bold uppercase tracking-wider shadow-md">
                    {currentLang === 'en' ? 'Most Popular for Enterprises' : 'এন্টারপ্রাইজদের জন্য সর্বাধিক জনপ্রিয়'}
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold text-slate-100">{name}</h3>
                  </div>

                  <p className="text-xs text-slate-400 mt-2 min-h-[32px]">
                    {tagline}
                  </p>

                  {/* Price */}
                  <div className="mt-6 pb-6 border-b border-slate-800">
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl sm:text-4xl font-extrabold font-mono text-white tracking-tight">
                        {price}
                      </span>
                      <span className="text-xs text-slate-400 font-medium">
                        {period}
                      </span>
                    </div>
                  </div>

                  {/* Features Checklist */}
                  <div className="mt-6 space-y-3">
                    {features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                        <Check className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Button */}
                <div className="mt-8 pt-4">
                  <button
                    type="button"
                    onClick={onOpenConsultation}
                    className={`w-full py-3 rounded-xl font-semibold text-xs sm:text-sm transition-all active:scale-95 flex items-center justify-center gap-2 ${
                      plan.popular
                        ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/30'
                        : 'bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white'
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

        {/* Embedded Interactive Cost Calculator */}
        <CostEstimator currentLang={currentLang} onOpenConsultation={onOpenConsultation} />
      </div>
    </section>
  );
};
