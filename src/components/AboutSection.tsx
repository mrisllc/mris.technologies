import React from 'react';
import { 
  Building2, 
  Target, 
  Compass, 
  Award, 
  ShieldCheck, 
  HeartHandshake, 
  Lightbulb, 
  Sparkles,
  Calendar
} from 'lucide-react';
import { Language } from '../types';
import { translations } from '../translations';
import { milestonesData } from '../data';

interface AboutSectionProps {
  currentLang: Language;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ currentLang }) => {
  const t = translations[currentLang];

  const valueIcons = [
    <ShieldCheck className="w-5 h-5 text-blue-400" key="1" />,
    <HeartHandshake className="w-5 h-5 text-emerald-400" key="2" />,
    <Award className="w-5 h-5 text-amber-400" key="3" />,
    <Lightbulb className="w-5 h-5 text-indigo-400" key="4" />
  ];

  return (
    <section id="about-section" className="py-20 bg-slate-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/80 border border-blue-500/30 text-blue-300 text-xs font-semibold uppercase tracking-wider">
            <Building2 className="w-3.5 h-3.5" />
            <span>{t.about.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-100">
            {t.about.title}
          </h2>
          <p className="text-slate-400 text-base leading-relaxed">
            {t.about.subtitle}
          </p>
        </div>

        {/* Story & Vision/Mission Bento Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-16">
          {/* Company Story (7 Cols) */}
          <div className="lg:col-span-7 rounded-3xl bg-slate-900/80 border border-slate-800 p-8 sm:p-10 flex flex-col justify-between text-left">
            <div className="space-y-4">
              <span className="text-xs font-mono uppercase tracking-wider text-blue-400">
                {t.about.storyTitle}
              </span>
              <h3 className="text-2xl font-bold text-slate-100 leading-snug">
                {currentLang === 'en'
                  ? 'Architecting High-Availability Systems Since 2018'
                  : '২০১৮ সাল থেকে বিশ্বমানের ক্লাউড আর্কিটেকচার বিনির্মাণ'}
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                {t.about.storyP1}
              </p>
              <p className="text-slate-400 text-sm leading-relaxed">
                {t.about.storyP2}
              </p>
            </div>

            {/* Badges */}
            <div className="mt-8 pt-6 border-t border-slate-800 grid grid-cols-3 gap-4 text-center">
              <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
                <div className="text-xl font-bold text-blue-400 font-mono">8+ Years</div>
                <div className="text-[11px] text-slate-400 mt-0.5">{currentLang === 'en' ? 'Industry Track' : 'অভিজ্ঞতা'}</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
                <div className="text-xl font-bold text-emerald-400 font-mono">150+</div>
                <div className="text-[11px] text-slate-400 mt-0.5">{currentLang === 'en' ? 'Clients' : 'ক্লায়েন্ট'}</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
                <div className="text-xl font-bold text-indigo-400 font-mono">100%</div>
                <div className="text-[11px] text-slate-400 mt-0.5">{currentLang === 'en' ? 'In-House' : 'নিজস্ব টিম'}</div>
              </div>
            </div>
          </div>

          {/* Vision & Mission Cards (5 Cols) */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
            {/* Vision */}
            <div className="rounded-2xl bg-gradient-to-br from-blue-950/60 to-slate-900 border border-blue-900/50 p-6 sm:p-7 text-left flex-1">
              <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center mb-4 border border-blue-400/30">
                <Compass className="w-5 h-5" />
              </div>
              <h4 className="text-lg font-bold text-slate-100">
                {t.about.visionTitle}
              </h4>
              <p className="text-slate-300 text-xs sm:text-sm mt-2 leading-relaxed">
                {t.about.visionText}
              </p>
            </div>

            {/* Mission */}
            <div className="rounded-2xl bg-gradient-to-br from-indigo-950/60 to-slate-900 border border-indigo-900/50 p-6 sm:p-7 text-left flex-1">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center mb-4 border border-indigo-400/30">
                <Target className="w-5 h-5" />
              </div>
              <h4 className="text-lg font-bold text-slate-100">
                {t.about.missionTitle}
              </h4>
              <p className="text-slate-300 text-xs sm:text-sm mt-2 leading-relaxed">
                {t.about.missionText}
              </p>
            </div>
          </div>
        </div>

        {/* Core Values Grid */}
        <div className="mb-20">
          <div className="text-center mb-10">
            <h3 className="text-2xl font-bold text-slate-100">
              {t.about.valuesTitle}
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.about.values.map((val, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-slate-900/60 border border-slate-800 p-6 text-left hover:border-blue-500/40 transition-all group"
              >
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 w-fit mb-4 group-hover:border-blue-500/40 transition-colors">
                  {valueIcons[idx % valueIcons.length]}
                </div>
                <h4 className="text-base font-bold text-slate-100 group-hover:text-blue-300 transition-colors">
                  {val.title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-400 mt-2 leading-relaxed">
                  {val.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Milestones Growth Timeline */}
        <div className="rounded-3xl bg-slate-900/40 border border-slate-800 p-8 sm:p-10 text-left">
          <div className="text-center mb-10">
            <h3 className="text-2xl font-bold text-slate-100 flex items-center justify-center gap-2">
              <Calendar className="w-5 h-5 text-blue-400" />
              <span>{t.about.milestonesTitle}</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
            {milestonesData.map((m, idx) => {
              const title = currentLang === 'en' ? m.titleEn : m.titleBn;
              const desc = currentLang === 'en' ? m.descEn : m.descBn;

              return (
                <div key={idx} className="p-5 rounded-2xl bg-slate-950 border border-slate-800 hover:border-slate-700 transition-all flex flex-col justify-between">
                  <div>
                    <span className="text-xl font-mono font-extrabold text-blue-400 block mb-2">
                      {m.year}
                    </span>
                    <h4 className="text-sm font-bold text-slate-200 leading-snug">
                      {title}
                    </h4>
                    <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                      {desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
