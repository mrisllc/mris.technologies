import React, { useState } from 'react';
import { ArrowRight, Check, X, Clock, DollarSign } from 'lucide-react';
import { Language, ServiceItem } from '../types';
import { translations } from '../translations';
import { servicesData } from '../data';

interface ServicesSectionProps {
  currentLang: Language;
  onOpenConsultation: () => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  currentLang,
  onOpenConsultation
}) => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const t = translations[currentLang];

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedService(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const categories = [
    { key: 'all', label: currentLang === 'en' ? 'All Capabilities' : 'সকল সার্ভিস' },
    { key: 'Infrastructure', label: currentLang === 'en' ? 'Cloud & DevOps' : 'ক্লাউড ও ডেভঅপস' },
    { key: 'Development', label: currentLang === 'en' ? 'Software & Web' : 'সফটওয়্যার ও ওয়েব' },
    { key: 'Mobile', label: currentLang === 'en' ? 'Mobile Apps' : 'মোবাইল অ্যাপস' },
    { key: 'AI & Data', label: currentLang === 'en' ? 'Enterprise AI' : 'এন্টারপ্রাইজ এআই' },
    { key: 'Cybersecurity', label: currentLang === 'en' ? 'Cybersecurity' : 'সাইবার সিকিউরিটি' },
    { key: 'Design', label: currentLang === 'en' ? 'UI/UX Design' : 'ইউআই/ইউএক্স ডিজাইন' }
  ];

  const filteredServices =
    activeCategory === 'all'
      ? servicesData
      : servicesData.filter((s) => s.category === activeCategory);

  const getBentoSpan = (index: number, total: number) => {
    if (total === 1) return 'lg:col-span-12';
    if (total === 6) {
      return index === 0 || index === 3 || index === 4 ? 'lg:col-span-7' : 'lg:col-span-5';
    }
    return 'lg:col-span-6';
  };

  return (
    <section id="services-section" className="py-20 bg-[#090B10] text-slate-100 border-b border-white/[0.08]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 text-left">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-medium text-blue-400">{t.services.badge}</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              {t.services.title}
            </h2>
            <p className="text-slate-400 text-base leading-relaxed">
              {t.services.subtitle}
            </p>
          </div>

          {/* Interactive Segmented Filter Bar */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#11151E] border border-white/[0.08] w-fit max-w-full">
            {categories.map((cat) => (
              <button
                key={cat.key}
                type="button"
                id={`service-cat-${cat.key}`}
                onClick={() => setActiveCategory(cat.key)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  activeCategory === cat.key
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
          {filteredServices.map((service, index) => {
            const title = currentLang === 'en' ? service.titleEn : service.titleBn;
            const shortDesc = currentLang === 'en' ? service.shortDescEn : service.shortDescBn;
            const startingPrice = currentLang === 'en' ? service.startingPriceEn : service.startingPriceBn;
            const timeline = currentLang === 'en' ? service.timelineEn : service.timelineBn;
            const features = currentLang === 'en' ? service.featuresEn : service.featuresBn;
            const editorialNum = String(index + 1).padStart(2, '0');
            const spanClass = getBentoSpan(index, filteredServices.length);

            return (
              <article
                key={service.id}
                id={`service-card-${service.id}`}
                className={`${spanClass} rounded-xl bg-[#11151E] border border-white/[0.08] hover:border-white/[0.16] p-6 sm:p-8 flex flex-col justify-between text-left transition-colors`}
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-400 mb-4">
                    <span className="font-mono text-blue-400 tabular-nums">
                      {editorialNum}. {service.category}
                    </span>
                    <span className="font-mono tabular-nums">{timeline}</span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-white leading-snug">
                    {title}
                  </h3>

                  <p className="text-slate-300 text-sm mt-2.5 leading-relaxed">
                    {shortDesc}
                  </p>

                  <div className="mt-5 pt-5 border-t border-white/[0.06] grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {features.slice(0, 4).map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                        <Check className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-slate-400">
                    {service.technologies.slice(0, 5).map((tech, idx) => (
                      <React.Fragment key={tech}>
                        {idx > 0 && <span aria-hidden="true" className="text-slate-600">·</span>}
                        <span>{tech}</span>
                      </React.Fragment>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-white/[0.08] flex items-center justify-between gap-4">
                  <div>
                    <span className="text-xs text-slate-400 block">{t.services.startingFrom}</span>
                    <span className="font-mono text-sm font-semibold text-white tabular-nums">
                      {startingPrice}
                    </span>
                  </div>

                  <button
                    type="button"
                    id={`btn-detail-${service.id}`}
                    onClick={() => setSelectedService(service)}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-blue-400 hover:text-blue-300 whitespace-nowrap shrink-0 transition-colors"
                  >
                    <span>{t.services.learnMore}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Custom Architecture Callout */}
        <div className="mt-12 p-8 rounded-xl bg-[#11151E] border border-white/[0.08] flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-left">
          <div className="space-y-1.5">
            <h3 className="font-display text-xl font-bold text-white">
              {currentLang === 'en'
                ? 'Require a Custom Multi-Service Architecture?'
                : 'একাধিক সার্ভিসের সমন্বয়ে কাস্টম আর্কিটেকচার প্রয়োজন?'}
            </h3>
            <p className="text-sm text-slate-400 max-w-2xl">
              {currentLang === 'en'
                ? 'Our principal solution architects will formulate a tailored technical roadmap and formal Statement of Work.'
                : 'আমাদের সলিউশন আর্কিটেক্টদের সাথে আলোচনা করে আপনার জন্য নির্দিষ্ট রোডম্যাপ ও পরিকল্পনা চূড়ান্ত করুন।'}
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenConsultation}
            className="px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm whitespace-nowrap shrink-0 transition-colors"
          >
            {t.services.requestQuote}
          </button>
        </div>
      </div>

      {/* Service Detail Modal */}
      {selectedService && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedService(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#090B10]/85 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#11151E] border border-white/[0.12] rounded-xl p-6 sm:p-8 space-y-6 text-left"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-mono text-blue-400">
                  {selectedService.category} · {currentLang === 'en' ? selectedService.timelineEn : selectedService.timelineBn}
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-white mt-1">
                  {currentLang === 'en' ? selectedService.titleEn : selectedService.titleBn}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-white/[0.06]"
                aria-label={t.services.closeModal}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-slate-300 text-sm leading-relaxed">
              {currentLang === 'en' ? selectedService.fullDescEn : selectedService.fullDescBn}
            </p>

            <div>
              <h4 className="text-xs font-semibold text-slate-400 mb-3">
                {t.services.featuresTitle}
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {(currentLang === 'en' ? selectedService.featuresEn : selectedService.featuresBn).map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-slate-200 p-3 rounded-lg bg-[#090B10] border border-white/[0.06]">
                    <Check className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-slate-400 mb-3">
                {t.services.deliverablesTitle}
              </h4>
              <div className="space-y-2">
                {(currentLang === 'en' ? selectedService.deliverablesEn : selectedService.deliverablesBn).map((del, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                    <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>{del}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-slate-400 pt-2 border-t border-white/[0.06]">
              <span className="text-slate-300 font-sans font-semibold">{t.services.technologiesTitle}:</span>
              {selectedService.technologies.map((tech, idx) => (
                <React.Fragment key={tech}>
                  {idx > 0 && <span aria-hidden="true">·</span>}
                  <span>{tech}</span>
                </React.Fragment>
              ))}
            </div>

            <div className="pt-4 border-t border-white/[0.08] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-5 text-xs text-slate-300 font-mono tabular-nums">
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-blue-400" />
                  <span>{currentLang === 'en' ? selectedService.timelineEn : selectedService.timelineBn}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <DollarSign className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{currentLang === 'en' ? selectedService.startingPriceEn : selectedService.startingPriceBn}</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  className="px-4 py-2 rounded-lg bg-[#090B10] hover:bg-white/[0.06] text-slate-300 text-xs font-medium border border-white/[0.08] sm:whitespace-nowrap"
                >
                  {t.services.closeModal}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedService(null);
                    onOpenConsultation();
                  }}
                  className="px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold sm:whitespace-nowrap transition-colors"
                >
                  {t.services.modalConsultBtn}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
