import React, { useState } from 'react';
import { Check, ArrowRight, Clock } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../translations';

interface CostEstimatorProps {
  currentLang: Language;
  onOpenConsultation: () => void;
}

export const CostEstimator: React.FC<CostEstimatorProps> = ({
  currentLang,
  onOpenConsultation
}) => {
  const t = translations[currentLang];

  const [platform, setPlatform] = useState<'web' | 'mobile' | 'cloud' | 'ai'>('web');
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>(['auth', 'database', 'analytics']);
  const [complianceLevel, setComplianceLevel] = useState<'standard' | 'hipaa' | 'military'>('standard');
  const [timelineUrgency, setTimelineUrgency] = useState<'standard' | 'accelerated' | 'enterprise'>('standard');

  const basePlatformCost = {
    web: 5000,
    mobile: 6500,
    cloud: 4500,
    ai: 7000
  };

  const featureCosts: Record<string, number> = {
    auth: 800,
    payments: 1200,
    analytics: 900,
    aiChat: 1800,
    database: 1100,
    audit: 1400
  };

  const complianceMultiplier = {
    standard: 1.0,
    hipaa: 1.25,
    military: 1.5
  };

  const timelineMultiplier = {
    standard: { factor: 1.0, weeks: '8 - 12' },
    accelerated: { factor: 1.3, weeks: '4 - 6' },
    enterprise: { factor: 1.6, weeks: '16 - 24' }
  };

  const toggleFeature = (feat: string) => {
    if (selectedFeatures.includes(feat)) {
      setSelectedFeatures(selectedFeatures.filter((f) => f !== feat));
    } else {
      setSelectedFeatures([...selectedFeatures, feat]);
    }
  };

  const rawFeaturesSum = selectedFeatures.reduce((acc, feat) => acc + (featureCosts[feat] || 0), 0);
  const subtotal = (basePlatformCost[platform] + rawFeaturesSum) * complianceMultiplier[complianceLevel];
  const finalEstimate = Math.round(subtotal * timelineMultiplier[timelineUrgency].factor);
  const minRange = Math.round(finalEstimate * 0.9);
  const maxRange = Math.round(finalEstimate * 1.15);

  const formattedRange = `$${minRange.toLocaleString()} - $${maxRange.toLocaleString()}`;

  return (
    <div id="cost-estimator-panel" className="bg-[#11151E] border border-white/[0.08] rounded-xl p-6 sm:p-10">
      <div className="max-w-2xl mb-10 space-y-2 text-left">
        <p className="text-xs font-medium text-blue-400">{t.estimator.badge}</p>
        <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
          {t.estimator.title}
        </h3>
        <p className="text-sm text-slate-400 leading-relaxed">
          {t.estimator.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Interactive Selectors */}
        <div className="lg:col-span-7 space-y-6 text-left">
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-3">
              {t.estimator.step1Title}
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {(['web', 'mobile', 'cloud', 'ai'] as const).map((key) => (
                <button
                  key={key}
                  type="button"
                  id={`calc-platform-${key}`}
                  onClick={() => setPlatform(key)}
                  className={`p-3.5 rounded-lg text-left text-xs font-medium border transition-colors flex items-center justify-between gap-2 ${
                    platform === key
                      ? 'bg-blue-600/15 border-blue-500 text-white'
                      : 'bg-[#090B10] border-white/[0.08] text-slate-300 hover:border-white/[0.16]'
                  }`}
                >
                  <span>{t.estimator.platforms[key]}</span>
                  {platform === key && <Check className="w-4 h-4 text-blue-400 shrink-0" />}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-3">
              {t.estimator.step2Title}
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {Object.keys(t.estimator.features).map((featKey) => {
                const isSelected = selectedFeatures.includes(featKey);
                return (
                  <button
                    key={featKey}
                    type="button"
                    id={`calc-feat-${featKey}`}
                    onClick={() => toggleFeature(featKey)}
                    className={`p-3 rounded-lg text-left text-xs border transition-colors flex items-center justify-between gap-2 ${
                      isSelected
                        ? 'bg-blue-600/10 border-blue-500/60 text-white'
                        : 'bg-[#090B10] border-white/[0.08] text-slate-400 hover:border-white/[0.16]'
                    }`}
                  >
                    <span>{t.estimator.features[featKey as keyof typeof t.estimator.features]}</span>
                    <div
                      className={`w-4 h-4 rounded flex items-center justify-center border shrink-0 ${
                        isSelected ? 'bg-blue-600 border-blue-500 text-white' : 'border-slate-700'
                      }`}
                    >
                      {isSelected && <Check className="w-3 h-3" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-3">
              {t.estimator.step3Title}
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {(['standard', 'hipaa', 'military'] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  id={`calc-comp-${lvl}`}
                  onClick={() => setComplianceLevel(lvl)}
                  className={`p-3 rounded-lg text-left text-xs border transition-colors ${
                    complianceLevel === lvl
                      ? 'bg-blue-600/15 border-blue-500 text-white'
                      : 'bg-[#090B10] border-white/[0.08] text-slate-400 hover:border-white/[0.16]'
                  }`}
                >
                  <div className="font-medium">{t.estimator.compliance[lvl]}</div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-3">
              {t.estimator.step4Title}
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {(['standard', 'accelerated', 'enterprise'] as const).map((urg) => (
                <button
                  key={urg}
                  type="button"
                  id={`calc-urg-${urg}`}
                  onClick={() => setTimelineUrgency(urg)}
                  className={`p-3 rounded-lg text-left text-xs border transition-colors ${
                    timelineUrgency === urg
                      ? 'bg-blue-600/15 border-blue-500 text-white'
                      : 'bg-[#090B10] border-white/[0.08] text-slate-400 hover:border-white/[0.16]'
                  }`}
                >
                  <div className="font-medium">{t.estimator.timeline[urg]}</div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Live Summary Panel */}
        <div className="lg:col-span-5">
          <div className="bg-[#090B10] border border-white/[0.08] rounded-xl p-6 sm:p-7 space-y-6 text-left sticky top-24">
            <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
              <span className="text-xs font-semibold text-slate-300">
                {t.estimator.summaryTitle}
              </span>
              <span className="text-xs font-mono text-blue-400">
                {currentLang === 'en' ? 'Preliminary Scope' : 'প্রাথমিক হিসাব'}
              </span>
            </div>

            <div>
              <span className="text-xs text-slate-400 block mb-1">
                {t.estimator.estimatedTotal}
              </span>
              <div className="font-mono text-2xl sm:text-3xl font-bold text-white tabular-nums">
                {formattedRange}
              </div>
            </div>

            <div className="p-3.5 rounded-lg bg-[#11151E] border border-white/[0.06] flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <Clock className="w-4 h-4 text-blue-400" />
                <span>{t.estimator.estimatedWeeks}</span>
              </div>
              <span className="text-xs font-bold text-white font-mono tabular-nums">
                {timelineMultiplier[timelineUrgency].weeks} {t.estimator.weeksUnit}
              </span>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between text-slate-400">
                <span>{t.estimator.baseArch}</span>
                <span className="font-mono text-slate-200 tabular-nums">${basePlatformCost[platform].toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>{t.estimator.modulesCost} ({selectedFeatures.length})</span>
                <span className="font-mono text-slate-200 tabular-nums">${rawFeaturesSum.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>{t.estimator.complianceCost}</span>
                <span className="font-mono text-slate-200 tabular-nums">x{complianceMultiplier[complianceLevel]}</span>
              </div>
            </div>

            <button
              type="button"
              id="calc-submit-proposal"
              onClick={onOpenConsultation}
              className="w-full py-3 px-4 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors"
            >
              <span>{t.estimator.requestDetailedProposal}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
