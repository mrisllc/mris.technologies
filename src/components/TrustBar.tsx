import React from 'react';
import { Language } from '../types';
import { translations } from '../translations';

interface TrustBarProps {
  currentLang: Language;
}

export const TrustBar: React.FC<TrustBarProps> = ({ currentLang }) => {
  const t = translations[currentLang];

  const partners = [
    {
      name: currentLang === 'en' ? 'Aura Financial Group' : 'অরা ফিন্যান্সিয়াল গ্রুপ',
      sector: currentLang === 'en' ? 'Tier-1 Banking' : 'টিয়ার-১ ব্যাংকিং'
    },
    {
      name: currentLang === 'en' ? 'BioHealth Systems' : 'বায়োহেলথ সিস্টেমস',
      sector: currentLang === 'en' ? 'Healthcare & EHR' : 'স্বাস্থ্যসেবা ও ইএইচআর'
    },
    {
      name: currentLang === 'en' ? 'Nordic Retail Brands' : 'নর্ডিক রিটেল ব্র্যান্ডস',
      sector: currentLang === 'en' ? 'Global Commerce' : 'গ্লোবাল কমার্স'
    },
    {
      name: currentLang === 'en' ? 'Vanguard Analytics' : 'ভ্যানগার্ড অ্যানালিটিক্স',
      sector: currentLang === 'en' ? 'Enterprise SaaS' : 'এন্টারপ্রাইজ সাস'
    },
    {
      name: currentLang === 'en' ? 'Apex Logistics Global' : 'অ্যাপেক্স লজিস্টিকস গ্লোবাল',
      sector: currentLang === 'en' ? 'Supply Chain' : 'সাপ্লাই চেইন'
    }
  ];

  const complianceItems =
    currentLang === 'en'
      ? ['ISO/IEC 27001:2022', 'SOC 2 Type II Audited', 'HIPAA Compliant Cloud', 'GDPR & CCPA Verified']
      : ['আইএসও ২৭০০১:২০২২', 'এসওসি ২ টাইপ ২ অডিটেড', 'এইচআইপিএএ কমপ্লায়েন্ট ক্লাউড', 'জিডিপিআর ও সিসিপিএ যাচাইকৃত'];

  return (
    <section className="bg-[#0D1017] border-b border-white/[0.08] py-12">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 text-left">
          <div>
            <h2 className="text-sm font-semibold text-slate-200">{t.trust.title}</h2>
            <p className="text-xs text-slate-400 mt-1">{t.trust.subtitle}</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400">
            {complianceItems.map((item, idx) => (
              <React.Fragment key={item}>
                {idx > 0 && <span aria-hidden="true" className="text-slate-600">·</span>}
                <span>{item}</span>
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {partners.map((p, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-[#11151E] border border-white/[0.06] text-left"
            >
              <div className="text-sm font-semibold text-slate-100">{p.name}</div>
              <div className="text-xs text-slate-400 mt-1">{p.sector}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
