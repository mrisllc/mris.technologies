import React from 'react';
import { MessageSquare, Star, Quote, CheckCircle2 } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../translations';
import { testimonialsData } from '../data';

interface TestimonialsSectionProps {
  currentLang: Language;
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ currentLang }) => {
  const t = translations[currentLang];

  return (
    <section className="py-20 bg-slate-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/80 border border-blue-500/30 text-blue-300 text-xs font-semibold uppercase tracking-wider">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>{t.testimonials.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-100">
            {t.testimonials.title}
          </h2>
          <p className="text-slate-400 text-base leading-relaxed">
            {t.testimonials.subtitle}
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonialsData.map((tItem) => {
            const quote = currentLang === 'en' ? tItem.quoteEn : tItem.quoteBn;
            const author = currentLang === 'en' ? tItem.authorEn : tItem.authorBn;
            const role = currentLang === 'en' ? tItem.roleEn : tItem.roleBn;
            const project = currentLang === 'en' ? tItem.projectEn : tItem.projectBn;

            return (
              <div
                key={tItem.id}
                className="rounded-2xl bg-slate-900/80 border border-slate-800 p-6 flex flex-col justify-between text-left hover:border-slate-700 transition-all hover:shadow-xl hover:shadow-blue-950/20"
              >
                <div>
                  {/* Rating Stars */}
                  <div className="flex items-center gap-1 text-amber-400 mb-4">
                    {[...Array(tItem.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>

                  {/* Quote */}
                  <p className="text-slate-300 text-sm leading-relaxed italic">
                    "{quote}"
                  </p>
                </div>

                {/* Author Info & Deliverable */}
                <div className="mt-6 pt-4 border-t border-slate-800 space-y-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={tItem.avatar}
                      alt={author}
                      referrerPolicy="no-referrer"
                      className="w-11 h-11 rounded-full object-cover border border-slate-700"
                    />
                    <div>
                      <h4 className="text-sm font-bold text-slate-100">{author}</h4>
                      <p className="text-[11px] text-slate-400">{role}</p>
                      <p className="text-[11px] text-blue-400 font-medium">{tItem.company}</p>
                    </div>
                  </div>

                  <div className="text-[10px] text-slate-400 bg-slate-950/60 p-2 rounded-lg border border-slate-800/80 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>Project: <strong className="text-slate-200">{project}</strong></span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
