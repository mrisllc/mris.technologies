import React, { useState, useEffect, useRef } from 'react';
import { CheckCircle2, ArrowUp, ShieldCheck } from 'lucide-react';
import { Language, NavTab } from '../types';
import { translations } from '../translations';
import { LegalDocKey } from '../legalData';

interface FooterProps {
  currentLang: Language;
  onNavigate: (tab: NavTab) => void;
  onOpenLegal: (doc: LegalDocKey) => void;
}

export const Footer: React.FC<FooterProps> = ({ currentLang, onNavigate, onOpenLegal }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const timerRef = useRef<number | null>(null);
  const t = translations[currentLang];

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes('@')) return;
    setSubscribed(true);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setEmail('');
      setSubscribed(false);
    }, 3000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const serviceLinks =
    currentLang === 'en'
      ? [
          'Cloud & Kubernetes DevOps',
          'Custom Enterprise Software',
          'Cross-Platform Mobile Apps',
          'Enterprise AI & RAG Agents',
          'Zero-Trust Cybersecurity',
          'UI/UX Design Systems'
        ]
      : [
          'ক্লাউড ও কুবারনেটিস ডেভঅপস',
          'কাস্টম এন্টারপ্রাইজ সফটওয়্যার',
          'ক্রস-প্ল্যাটফর্ম মোবাইল অ্যাপস',
          'এন্টারপ্রাইজ এআই ও আরএজি এজেন্ট',
          'জিরো-ট্রাস্ট সাইবার সিকিউরিটি',
          'ইউআই/ইউএক্স ডিজাইন সিস্টেম'
        ];

  return (
    <footer className="bg-[#090B10] text-slate-100 pt-16 pb-12 text-left">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <svg
                width="28"
                height="28"
                viewBox="0 0 28 28"
                fill="none"
                aria-hidden="true"
                className="shrink-0"
              >
                <rect width="28" height="28" rx="6" fill="#2563EB" />
                <path
                  d="M7 20V8H9.8L14 14.5L18.2 8H21V20H18.4V12.2L14 18.6L9.6 12.2V20H7Z"
                  fill="white"
                />
              </svg>
              <span className="font-display text-lg font-bold tracking-tight text-white">
                {t.brandName}
              </span>
            </div>

            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed max-w-sm">
              {t.footer.brandDesc}
            </p>

            <div className="pt-2 flex items-center gap-2 text-xs font-mono text-slate-400">
              <ShieldCheck className="w-4 h-4 text-blue-400 shrink-0" aria-hidden="true" />
              <span>
                {currentLang === 'en'
                  ? 'ISO 27001 · SOC 2 Type II · GDPR'
                  : 'আইএসও ২৭০০১ · এসওসি ২ টাইপ ২ · জিডিপিআর'}
              </span>
            </div>
          </div>

          {/* Navigation Column */}
          <div>
            <h4 className="text-xs font-semibold text-slate-200 mb-4">
              {t.footer.quickLinks}
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              {(['home', 'services', 'portfolio', 'about', 'team', 'pricing', 'careers', 'blog', 'contact', 'support'] as NavTab[]).map((tab) => (
                <li key={tab}>
                  <button
                    type="button"
                    onClick={() => onNavigate(tab)}
                    className="hover:text-white transition-colors"
                  >
                    {t.nav[tab]}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Capabilities Column */}
          <div>
            <h4 className="text-xs font-semibold text-slate-200 mb-4">
              {t.footer.servicesLinks}
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              {serviceLinks.map((item) => (
                <li key={item}>
                  <button
                    type="button"
                    onClick={() => onNavigate('services')}
                    className="hover:text-white transition-colors text-left"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Column */}
          <div>
            <h4 className="text-xs font-semibold text-slate-200 mb-3">
              {t.footer.newsletterTitle}
            </h4>
            <p className="text-xs text-slate-400 mb-3 leading-relaxed">
              {t.footer.newsletterDesc}
            </p>

            {subscribed ? (
              <div className="p-3 rounded-lg bg-[#11151E] border border-emerald-500/40 flex items-center gap-2 text-xs text-emerald-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{t.footer.subscribedMsg}</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <input
                  type="email"
                  required
                  placeholder={t.footer.newsletterPlaceholder}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-[#11151E] border border-white/[0.1] text-xs text-slate-100 focus:outline-none focus:border-blue-500"
                />
                <button
                  type="submit"
                  className="w-full py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors"
                >
                  {t.footer.subscribeBtn}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Quiet Bottom Bar with Legal & Governance Links */}
        <div className="pt-8 border-t border-white/[0.08] flex flex-col lg:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>{t.footer.copyright}</p>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-slate-400">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-white transition-colors"
            >
              {t.footer.privacy}
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="hover:text-white transition-colors"
            >
              {t.footer.terms}
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('security')}
              className="hover:text-white transition-colors"
            >
              {t.footer.security}
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('sla')}
              className="hover:text-white transition-colors"
            >
              {t.footer.sla}
            </button>
            <button
              type="button"
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-[#11151E] hover:bg-white/[0.06] text-slate-400 hover:text-white border border-white/[0.08] transition-colors"
              aria-label={currentLang === 'en' ? 'Back to top' : 'উপরে ফিরুন'}
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
