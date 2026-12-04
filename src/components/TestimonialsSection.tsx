import React from 'react';
import { Language } from '../types';
import { translations } from '../translations';
import { testimonialsData } from '../data';

interface TestimonialsSectionProps {
  currentLang: Language;
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ currentLang }) => {
  const t = translations[currentLang];

  return (
    <section className="py-20 bg-[#090B10] text-slate-100 border-b border-white/[0.08]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-3 mb-12 text-left">
          <p className="text-xs font-medium text-blue-400">{t.testimonials.badge}</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            {t.testimonials.title}
          </h2>
          <p className="text-slate-400 text-base leading-relaxed">
            {t.testimonials.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonialsData.map((tItem) => {
            const quote = currentLang === 'en' ? tItem.quoteEn : tItem.quoteBn;
            const author = currentLang === 'en' ? tItem.authorEn : tItem.authorBn;
            const role = currentLang === 'en' ? tItem.roleEn : tItem.roleBn;
            const project = currentLang === 'en' ? tItem.projectEn : tItem.projectBn;

            return (
              <article
                key={tItem.id}
                className="rounded-xl bg-[#11151E] border border-white/[0.08] p-6 sm:p-7 flex flex-col justify-between text-left"
              >
                <div className="space-y-4">
                  <p className="text-xs font-mono text-blue-400">{project}</p>
                  <blockquote className="text-slate-200 text-sm sm:text-base leading-relaxed">
                    "{quote}"
                  </blockquote>
                </div>

                <div className="mt-6 pt-5 border-t border-white/[0.08] flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#090B10] border border-white/[0.1] flex items-center justify-center font-display text-xs font-bold text-slate-200 shrink-0">
                    {tItem.avatar}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white">{author}</h3>
                    <p className="text-xs text-slate-400">
                      {role} · {tItem.company}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
