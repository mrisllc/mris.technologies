import React from 'react';
import { 
  ArrowRight, 
  ShieldCheck, 
  Sparkles, 
  Calculator, 
  Layers, 
  CheckCircle2,
  TrendingUp,
  Cpu,
  Server,
  Zap
} from 'lucide-react';
import { Language, NavTab } from '../types';
import { translations } from '../translations';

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
  const t = translations[currentLang];

  return (
    <section className="relative overflow-hidden bg-slate-950 text-white pt-12 pb-20 lg:pt-20 lg:pb-28 border-b border-slate-800">
      {/* Background Subtle Gradient & Grid Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(59,130,246,0.15),rgba(255,255,255,0))] pointer-events-none" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Core Value Proposition */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Top Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-950/80 border border-blue-500/30 text-blue-300 text-xs sm:text-sm font-medium shadow-inner">
              <Sparkles className="w-3.5 h-3.5 text-blue-400" />
              <span>{t.hero.badge}</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-extrabold tracking-tight leading-[1.15]">
              <span className="text-slate-100">{t.hero.headlinePrefix} </span>
              <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-sky-400 bg-clip-text text-transparent">
                {t.hero.headlineHighlight}
              </span>
              <span className="text-slate-100"> {t.hero.headlineSuffix}</span>
            </h1>

            {/* Subheadline */}
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
              {t.hero.subheadline}
            </p>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-3 sm:gap-4">
              <button
                type="button"
                id="hero-cta-quote"
                onClick={onOpenConsultation}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm sm:text-base shadow-lg shadow-blue-600/30 transition-all active:scale-95"
              >
                <span>{t.hero.ctaQuote}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                id="hero-cta-estimator"
                onClick={() => onNavigate('pricing')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white font-semibold text-sm sm:text-base border border-slate-700 transition-all active:scale-95"
              >
                <Calculator className="w-4 h-4 text-blue-400" />
                <span>{t.hero.ctaEstimator}</span>
              </button>

              <button
                type="button"
                id="hero-cta-services"
                onClick={() => onNavigate('services')}
                className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl text-slate-400 hover:text-white font-medium text-sm transition-colors"
              >
                <span>{t.hero.ctaExplore}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Mini Trust Highlights */}
            <div className="pt-4 grid grid-cols-2 sm:grid-cols-3 gap-3 border-t border-slate-800/80 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{currentLang === 'en' ? '99.99% Cloud SLA' : '৯৯.৯৯% ক্লাউড এসএলএ'}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{currentLang === 'en' ? 'Zero-Downtime Migration' : 'জিরো-ডাউনটাইম মাইগ্রেশন'}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{currentLang === 'en' ? 'SOC2 & HIPAA Compliant' : 'এসওসি২ ও কমপ্লায়েন্ট'}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Architecture Visual Dashboard Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl bg-slate-900/90 border border-slate-800 p-6 shadow-2xl shadow-blue-950/40 backdrop-blur-xl">
              {/* Card Header */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                    {currentLang === 'en' ? 'Live System Telemetry' : 'সরাসরি সিস্টেম টেলিমেট্রি'}
                  </span>
                </div>
                <span className="text-[11px] px-2 py-0.5 rounded bg-blue-500/20 text-blue-400 font-mono border border-blue-500/30">
                  Tier-4 Infrastructure
                </span>
              </div>

              {/* Architecture Nodes Matrix */}
              <div className="py-5 space-y-4">
                {/* Node 1 */}
                <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950/70 border border-slate-800">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20">
                      <Server className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-200">
                        {currentLang === 'en' ? 'Multi-Region Kubernetes Core' : 'মাল্টি-রিজিয়ন কুবারনেটিস কোর'}
                      </div>
                      <div className="text-[11px] text-slate-400">
                        {currentLang === 'en' ? 'us-east1 / eu-west1 / ap-south1' : 'ইউএস / ইউরোপ / এশিয়া ক্লাস্টার'}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-mono text-emerald-400 font-bold">99.99%</div>
                    <div className="text-[10px] text-slate-400">Healthy</div>
                  </div>
                </div>

                {/* Node 2 */}
                <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950/70 border border-slate-800">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                      <Cpu className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-200">
                        {currentLang === 'en' ? 'Enterprise AI & Vector RAG' : 'এন্টারপ্রাইজ এআই ও ভেক্টর আরএজি'}
                      </div>
                      <div className="text-[11px] text-slate-400">
                        {currentLang === 'en' ? 'Gemini 2.5 Flash + pgvector' : 'জেমিনি ২.৫ ফ্ল্যাশ + ভেক্টর পাইপলাইন'}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-mono text-indigo-400 font-bold">&lt; 35ms</div>
                    <div className="text-[10px] text-slate-400">Latency</div>
                  </div>
                </div>

                {/* Node 3 */}
                <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950/70 border border-slate-800">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-sky-500/10 text-sky-400 border border-sky-500/20">
                      <Zap className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-200">
                        {currentLang === 'en' ? 'Distributed Microservices Gateway' : 'ডিস্ট্রিবিউটেড মাইক্রোসার্ভিস গেটওয়ে'}
                      </div>
                      <div className="text-[11px] text-slate-400">
                        {currentLang === 'en' ? '42k req/sec throughput' : '৪২ হাজার রিকোয়েস্ট/সেকেন্ড'}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-mono text-sky-400 font-bold">0 Loss</div>
                    <div className="text-[10px] text-slate-400">Zero Error</div>
                  </div>
                </div>
              </div>

              {/* Bottom Quick Callout */}
              <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
                <span className="text-slate-400">
                  {currentLang === 'en' ? 'Automated Security Baseline' : 'স্বয়ংক্রিয় সিকিউরিটি গার্ডরেইল'}
                </span>
                <span className="text-emerald-400 font-semibold flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Active Zero-Trust
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Strip */}
        <div className="mt-16 pt-10 border-t border-slate-800/80 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {t.stats.map((st, idx) => (
            <div key={idx} className="p-4 rounded-xl bg-slate-900/40 border border-slate-800 text-left">
              <div className="text-2xl sm:text-3xl font-extrabold text-blue-400 font-mono tracking-tight">
                {st.value}
              </div>
              <div className="text-sm font-semibold text-slate-200 mt-1">
                {st.label}
              </div>
              <div className="text-xs text-slate-400 mt-0.5">
                {st.desc}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
