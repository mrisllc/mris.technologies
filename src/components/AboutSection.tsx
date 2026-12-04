import React, { useState } from 'react';
import { Language } from '../types';
import { translations } from '../translations';
import { milestonesData } from '../data';
import { assetUrl } from '../utils/assetUrl';

interface AboutSectionProps {
  currentLang: Language;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ currentLang }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const t = translations[currentLang];

  return (
    <section id="about-section" className="py-20 bg-[#090B10] text-slate-100 border-b border-white/[0.08]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Section Header */}
        <div className="max-w-3xl space-y-3 text-left">
          <p className="text-xs font-medium text-blue-400">{t.about.badge}</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            {t.about.title}
          </h2>
          <p className="text-slate-400 text-base leading-relaxed">
            {t.about.subtitle}
          </p>
        </div>

        {/* Institutional Story & Campus Visual Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6 text-left">
            <div className="space-y-4">
              <p className="text-xs font-mono text-slate-400">{t.about.storyTitle}</p>
              <h3 className="font-display text-2xl font-bold text-white leading-snug">
                {currentLang === 'en'
                  ? 'Architecting High-Availability Systems Since 2018'
                  : '২০১৮ সাল থেকে বিশ্বমানের ক্লাউড আর্কিটেকচার বিনির্মাণ'}
              </h3>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {t.about.storyP1}
              </p>
              <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                {t.about.storyP2}
              </p>
            </div>

            {/* Clean Hairline Metrics Row (No Nested Cards) */}
            <div className="pt-6 border-t border-white/[0.08] grid grid-cols-3 gap-6">
              <div>
                <div className="font-mono text-2xl font-bold text-white tabular-nums">
                  {currentLang === 'en' ? '8+ Yrs' : '৮+ বছর'}
                </div>
                <div className="text-xs text-slate-400 mt-1">
                  {currentLang === 'en' ? 'Engineering Track' : 'অভিজ্ঞতা'}
                </div>
              </div>
              <div>
                <div className="font-mono text-2xl font-bold text-white tabular-nums">
                  {currentLang === 'en' ? '150+' : '১৫০+'}
                </div>
                <div className="text-xs text-slate-400 mt-1">
                  {currentLang === 'en' ? 'Enterprise Clients' : 'এন্টারপ্রাইজ ক্লায়েন্ট'}
                </div>
              </div>
              <div>
                <div className="font-mono text-2xl font-bold text-white tabular-nums">100%</div>
                <div className="text-xs text-slate-400 mt-1">
                  {currentLang === 'en' ? 'In-House Principals' : 'নিজস্ব আর্কিটেক্ট টিম'}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Generated Global Campus Photograph */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full min-h-[280px] lg:h-full rounded-xl overflow-hidden bg-[#11151E] border border-white/[0.08]">
              {!imgFailed ? (
                <img
                  src={assetUrl('images/about_global_campus_1796384631459.jpg')}
                  alt={
                    currentLang === 'en'
                      ? 'MRIS Technologies international engineering campus atrium'
                      : 'এমআরআইএস টেকনোলজিস আন্তর্জাতিক ইঞ্জিনিয়ারিং ক্যাম্পাস'
                  }
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full min-h-[280px] bg-[#11151E]" />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#090B10]/80 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-4 right-4 text-xs text-slate-300">
                {currentLang === 'en'
                  ? 'Global Engineering Research Campus'
                  : 'গ্লোবাল ইঞ্জিনিয়ারিং রিসার্চ ক্যাম্পাস'}
              </div>
            </div>
          </div>
        </div>

        {/* Vision & Mission Two-Column Hairline Split */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-xl bg-[#11151E] border border-white/[0.08] p-7 text-left space-y-2">
            <h3 className="font-display text-lg font-bold text-white">{t.about.visionTitle}</h3>
            <p className="text-slate-300 text-sm leading-relaxed">{t.about.visionText}</p>
          </div>
          <div className="rounded-xl bg-[#11151E] border border-white/[0.08] p-7 text-left space-y-2">
            <h3 className="font-display text-lg font-bold text-white">{t.about.missionTitle}</h3>
            <p className="text-slate-300 text-sm leading-relaxed">{t.about.missionText}</p>
          </div>
        </div>

        {/* Core Engineering Principles */}
        <div className="space-y-8 text-left">
          <h3 className="font-display text-2xl font-bold text-white">{t.about.valuesTitle}</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 border-t border-white/[0.08] pt-8">
            {t.about.values.map((val, idx) => (
              <div key={idx} className="space-y-2">
                <span className="font-mono text-xs text-blue-400 tabular-nums">
                  {String(idx + 1).padStart(2, '0')}.
                </span>
                <h4 className="text-base font-bold text-white">{val.title}</h4>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Milestones Timeline */}
        <div className="space-y-8 text-left">
          <h3 className="font-display text-2xl font-bold text-white">{t.about.milestonesTitle}</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {milestonesData.map((m, idx) => {
              const title = currentLang === 'en' ? m.titleEn : m.titleBn;
              const desc = currentLang === 'en' ? m.descEn : m.descBn;
              return (
                <div
                  key={idx}
                  className="p-6 rounded-xl bg-[#11151E] border border-white/[0.08] flex flex-col justify-between space-y-3"
                >
                  <span className="font-mono text-xl font-bold text-blue-400 tabular-nums">
                    {m.year}
                  </span>
                  <div className="space-y-1.5">
                    <h4 className="text-sm font-bold text-white leading-snug">{title}</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">{desc}</p>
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
