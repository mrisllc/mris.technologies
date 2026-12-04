import React, { useState, useId } from 'react';
import { Calculator, Check, ArrowRight, ShieldAlert, Clock, Sparkles } from 'lucide-react';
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
      setSelectedFeatures(selectedFeatures.filter(f => f !== feat));
    } else {
      setSelectedFeatures([...selectedFeatures, feat]);
    }
  };

  // Calculations
  const rawFeaturesSum = selectedFeatures.reduce((acc, feat) => acc + (featureCosts[feat] || 0), 0);
  const subtotal = (basePlatformCost[platform] + rawFeaturesSum) * complianceMultiplier[complianceLevel];
  const finalEstimate = Math.round(subtotal * timelineMultiplier[timelineUrgency].factor);
  const minRange = Math.round(finalEstimate * 0.9);
  const maxRange = Math.round(finalEstimate * 1.15);

  const formattedRange = currentLang === 'en'
    ? `$${minRange.toLocaleString()} - $${maxRange.toLocaleString()}`
    : `$${minRange.toLocaleString()} - $${maxRange.toLocaleString()}`;

  return (
    <div id="cost-estimator-panel" className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl">
      <div className="text-center max-w-3xl mx-auto mb-10 space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-semibold uppercase tracking-wider">
          <Calculator className="w-3.5 h-3.5" />
          <span>{t.estimator.badge}</span>
        </div>
        <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
          {t.estimator.title}
        </h3>
        <p className="text-sm text-slate-400">
          {t.estimator.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left 7 cols: Interactive Selectors */}
        <div className="lg:col-span-7 space-y-6 text-left">
          {/* Step 1: Platform */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-3">
              {t.estimator.step1Title}
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {(['web', 'mobile', 'cloud', 'ai'] as const).map((key) => (
                <button
                  key={key}
                  type="button"
                  id={`calc-platform-${key}`}
                  onClick={() => setPlatform(key)}
                  className={`p-3.5 rounded-xl text-left text-xs font-semibold border transition-all flex items-center justify-between ${
                    platform === key
                      ? 'bg-blue-600/20 border-blue-500 text-blue-300 shadow-md'
                      : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <span>{t.estimator.platforms[key]}</span>
                  {platform === key && <Check className="w-4 h-4 text-blue-400 shrink-0" />}
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Features */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-3">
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
                    className={`p-3 rounded-xl text-left text-xs border transition-all flex items-center justify-between ${
                      isSelected
                        ? 'bg-indigo-950/40 border-indigo-500/60 text-indigo-200'
                        : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <span>{t.estimator.features[featKey as keyof typeof t.estimator.features]}</span>
                    <div className={`w-4 h-4 rounded flex items-center justify-center border ${
                      isSelected ? 'bg-indigo-600 border-indigo-500 text-white' : 'border-slate-700'
                    }`}>
                      {isSelected && <Check className="w-3 h-3" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 3: Compliance & Security */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-3">
              {t.estimator.step3Title}
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {(['standard', 'hipaa', 'military'] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  id={`calc-comp-${lvl}`}
                  onClick={() => setComplianceLevel(lvl)}
                  className={`p-3 rounded-xl text-left text-xs border transition-all ${
                    complianceLevel === lvl
                      ? 'bg-emerald-950/40 border-emerald-500/60 text-emerald-300'
                      : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <div className="font-semibold">{t.estimator.compliance[lvl]}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Step 4: Urgency */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-3">
              {t.estimator.step4Title}
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {(['standard', 'accelerated', 'enterprise'] as const).map((urg) => (
                <button
                  key={urg}
                  type="button"
                  id={`calc-urg-${urg}`}
                  onClick={() => setTimelineUrgency(urg)}
                  className={`p-3 rounded-xl text-left text-xs border transition-all ${
                    timelineUrgency === urg
                      ? 'bg-amber-950/40 border-amber-500/60 text-amber-300'
                      : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <div className="font-semibold">{t.estimator.timeline[urg]}</div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right 5 cols: Live Summary Card */}
        <div className="lg:col-span-5">
          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 sm:p-7 space-y-6 text-left sticky top-24 shadow-xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                {t.estimator.summaryTitle}
              </span>
              <span className="text-[11px] px-2 py-0.5 rounded bg-blue-500/20 text-blue-400 font-mono">
                Agile Estimate
              </span>
            </div>

            {/* Investment Range Big Display */}
            <div>
              <span className="text-xs text-slate-400 block mb-1">
                {t.estimator.estimatedTotal}
              </span>
              <div className="text-2xl sm:text-3xl font-extrabold text-blue-400 font-mono">
                {formattedRange}
              </div>
            </div>

            {/* Timeline */}
            <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2.5 text-xs text-slate-300">
                <Clock className="w-4 h-4 text-amber-400" />
                <span>{t.estimator.estimatedWeeks}</span>
              </div>
              <span className="text-xs font-bold text-slate-100 font-mono">
                {timelineMultiplier[timelineUrgency].weeks} {t.estimator.weeksUnit}
              </span>
            </div>

            {/* Cost Breakdown */}
            <div className="space-y-2 text-xs">
              <div className="flex justify-between text-slate-400">
                <span>{t.estimator.baseArch}</span>
                <span className="font-mono text-slate-300">${basePlatformCost[platform].toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>{t.estimator.modulesCost} ({selectedFeatures.length})</span>
                <span className="font-mono text-slate-300">${rawFeaturesSum.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>{t.estimator.complianceCost}</span>
                <span className="font-mono text-slate-300">x{complianceMultiplier[complianceLevel]}</span>
              </div>
            </div>

            {/* Proposal CTA */}
            <button
              type="button"
              id="calc-submit-proposal"
              onClick={onOpenConsultation}
              className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs sm:text-sm shadow-lg shadow-blue-600/30 flex items-center justify-center gap-2 transition-all active:scale-95"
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
