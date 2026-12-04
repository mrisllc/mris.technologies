import React, { useState } from 'react';
import { 
  Cloud, 
  Code2, 
  Smartphone, 
  Sparkles, 
  ShieldCheck, 
  Palette, 
  ArrowRight, 
  Check, 
  X, 
  Clock, 
  DollarSign,
  Cpu
} from 'lucide-react';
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

  const getIcon = (name: string) => {
    switch (name) {
      case 'Cloud': return <Cloud className="w-6 h-6 text-blue-400" />;
      case 'Code2': return <Code2 className="w-6 h-6 text-indigo-400" />;
      case 'Smartphone': return <Smartphone className="w-6 h-6 text-emerald-400" />;
      case 'Sparkles': return <Sparkles className="w-6 h-6 text-purple-400" />;
      case 'ShieldCheck': return <ShieldCheck className="w-6 h-6 text-red-400" />;
      case 'Palette': return <Palette className="w-6 h-6 text-amber-400" />;
      default: return <Cpu className="w-6 h-6 text-blue-400" />;
    }
  };

  const categories = [
    { key: 'all', label: currentLang === 'en' ? 'All Capabilities' : 'সকল সার্ভিস' },
    { key: 'Infrastructure', label: currentLang === 'en' ? 'Cloud & DevOps' : 'ক্লাউড ও ডেভঅপস' },
    { key: 'Development', label: currentLang === 'en' ? 'Software & Web' : 'সফটওয়্যার ও ওয়েব' },
    { key: 'Mobile', label: currentLang === 'en' ? 'Mobile Apps' : 'মোবাইল অ্যাপস' },
    { key: 'AI & Data', label: currentLang === 'en' ? 'Enterprise AI' : 'এন্টারপ্রাইজ এআই' },
    { key: 'Cybersecurity', label: currentLang === 'en' ? 'Cybersecurity' : 'সাইবার সিকিউরিটি' },
    { key: 'Design', label: currentLang === 'en' ? 'UI/UX Design' : 'ইউআই/ইউএক্স ডিজাইন' }
  ];

  const filteredServices = activeCategory === 'all'
    ? servicesData
    : servicesData.filter(s => s.category === activeCategory);

  return (
    <section id="services-section" className="py-20 bg-slate-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/80 border border-blue-500/30 text-blue-300 text-xs font-semibold uppercase tracking-wider">
            {t.services.badge}
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-100">
            {t.services.title}
          </h2>
          <p className="text-slate-400 text-base leading-relaxed">
            {t.services.subtitle}
          </p>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map(cat => (
            <button
              key={cat.key}
              type="button"
              id={`service-cat-${cat.key}`}
              onClick={() => setActiveCategory(cat.key)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                activeCategory === cat.key
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30 font-semibold'
                  : 'bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map(service => {
            const title = currentLang === 'en' ? service.titleEn : service.titleBn;
            const shortDesc = currentLang === 'en' ? service.shortDescEn : service.shortDescBn;
            const startingPrice = currentLang === 'en' ? service.startingPriceEn : service.startingPriceBn;
            const timeline = currentLang === 'en' ? service.timelineEn : service.timelineBn;
            const features = currentLang === 'en' ? service.featuresEn : service.featuresBn;

            return (
              <div
                key={service.id}
                id={`service-card-${service.id}`}
                className="rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-blue-500/50 p-6 flex flex-col justify-between transition-all hover:shadow-xl hover:shadow-blue-950/30 group"
              >
                <div>
                  {/* Top Bar: Icon & Category */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 group-hover:border-blue-500/30 transition-colors">
                      {getIcon(service.icon)}
                    </div>
                    <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-slate-800 text-slate-400 border border-slate-700">
                      {service.category}
                    </span>
                  </div>

                  {/* Title & Short Description */}
                  <h3 className="text-lg font-bold text-slate-100 group-hover:text-blue-300 transition-colors leading-snug">
                    {title}
                  </h3>
                  <p className="text-slate-400 text-xs sm:text-sm mt-2 leading-relaxed">
                    {shortDesc}
                  </p>

                  {/* Quick Feature Highlights */}
                  <div className="mt-4 pt-4 border-t border-slate-800 space-y-2">
                    {features.slice(0, 3).map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                        <Check className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack Badges */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {service.technologies.slice(0, 4).map((tech, idx) => (
                      <span key={idx} className="text-[10px] px-2 py-0.5 rounded bg-slate-950 text-slate-400 border border-slate-800 font-mono">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Pricing & Action */}
                <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-500 block uppercase">
                      {t.services.startingFrom}
                    </span>
                    <span className="text-xs font-bold text-slate-200 font-mono">
                      {startingPrice}
                    </span>
                  </div>

                  <button
                    type="button"
                    id={`btn-detail-${service.id}`}
                    onClick={() => setSelectedService(service)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-blue-400 hover:text-blue-300 group-hover:translate-x-0.5 transition-all"
                  >
                    <span>{t.services.learnMore}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Global Services Bottom CTA */}
        <div className="mt-14 p-8 rounded-2xl bg-gradient-to-r from-blue-950/60 via-indigo-950/40 to-slate-900 border border-blue-900/50 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h4 className="text-xl font-bold text-white">
              {currentLang === 'en' 
                ? 'Require a Custom Multi-Service Architecture?' 
                : 'একাধিক সার্ভিসের সমন্বয়ে কাস্টম আর্কিটেকচার প্রয়োজন?'}
            </h4>
            <p className="text-sm text-slate-400 mt-1 max-w-xl">
              {currentLang === 'en'
                ? 'Our principal solution architects will formulate a tailored technical roadmap and scope of work.'
                : 'আমাদের সলিউশন আর্কিটেক্টদের সাথে আলোচনা করে আপনার জন্য নির্দিষ্ট রোডম্যাপ ও পরিকল্পনা চূড়ান্ত করুন।'}
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenConsultation}
            className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm shadow-lg shadow-blue-600/30 whitespace-nowrap transition-all"
          >
            {t.services.requestQuote}
          </button>
        </div>
      </div>

      {/* Service Detail Modal */}
      {selectedService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-slate-900 border border-slate-750 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6 text-left">
            {/* Modal Header */}
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                  {getIcon(selectedService.icon)}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">
                    {currentLang === 'en' ? selectedService.titleEn : selectedService.titleBn}
                  </h3>
                  <span className="text-xs text-blue-400 font-mono">
                    {selectedService.category} Architecture
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Description */}
            <div className="text-slate-300 text-sm leading-relaxed">
              {currentLang === 'en' ? selectedService.fullDescEn : selectedService.fullDescBn}
            </div>

            {/* Capabilities */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                {t.services.featuresTitle}
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {(currentLang === 'en' ? selectedService.featuresEn : selectedService.featuresBn).map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-slate-200 bg-slate-950/50 p-2.5 rounded-lg border border-slate-800">
                    <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Deliverables */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                {t.services.deliverablesTitle}
              </h4>
              <div className="space-y-2">
                {(currentLang === 'en' ? selectedService.deliverablesEn : selectedService.deliverablesBn).map((del, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                    <span>{del}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tech Stack */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                {t.services.technologiesTitle}
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {selectedService.technologies.map((t, idx) => (
                  <span key={idx} className="text-xs px-2.5 py-1 rounded-md bg-slate-950 text-blue-300 border border-slate-800 font-mono">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4 text-xs text-slate-400">
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-blue-400" />
                  <span>{currentLang === 'en' ? selectedService.timelineEn : selectedService.timelineBn}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <DollarSign className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{currentLang === 'en' ? selectedService.startingPriceEn : selectedService.startingPriceBn}</span>
                </div>
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  className="w-full sm:w-auto px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium"
                >
                  {t.services.closeModal}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedService(null);
                    onOpenConsultation();
                  }}
                  className="w-full sm:w-auto px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md shadow-blue-600/30"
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
