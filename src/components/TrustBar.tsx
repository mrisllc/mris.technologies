import React from 'react';
import { ShieldCheck, Award, Lock, Database, Globe } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../translations';

interface TrustBarProps {
  currentLang: Language;
}

export const TrustBar: React.FC<TrustBarProps> = ({ currentLang }) => {
  const t = translations[currentLang];

  const partners = [
    { name: 'Aura Financial Group', badge: 'Tier-1 Banking' },
    { name: 'BioHealth Systems', badge: 'Healthcare & EHR' },
    { name: 'Nordic Retail Brands', badge: 'Global E-Com' },
    { name: 'Vanguard Analytics', badge: 'Enterprise SaaS' },
    { name: 'Apex Logistics Global', badge: 'Supply Chain' }
  ];

  return (
    <section className="bg-slate-900 border-b border-slate-800 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-2 mb-8">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-400">
            {t.trust.title}
          </p>
          <p className="text-sm text-slate-400">
            {t.trust.subtitle}
          </p>
        </div>

        {/* Partners Grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 items-center">
          {partners.map((p, idx) => (
            <div 
              key={idx} 
              className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80 hover:border-slate-700 text-center transition-all group"
            >
              <div className="text-sm font-bold text-slate-200 group-hover:text-blue-300 transition-colors">
                {p.name}
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">
                {p.badge}
              </div>
            </div>
          ))}
        </div>

        {/* Compliance Badges Row */}
        <div className="mt-8 pt-6 border-t border-slate-800/60 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span className="font-medium">ISO/IEC 27001:2022</span>
          </div>
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-blue-400" />
            <span className="font-medium">SOC 2 Type II Certified</span>
          </div>
          <div className="flex items-center gap-2">
            <Database className="w-4 h-4 text-indigo-400" />
            <span className="font-medium">HIPAA Compliant Cloud</span>
          </div>
          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4 text-sky-400" />
            <span className="font-medium">GDPR & CCPA Verified</span>
          </div>
        </div>
      </div>
    </section>
  );
};
