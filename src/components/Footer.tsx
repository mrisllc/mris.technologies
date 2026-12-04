import React, { useState } from 'react';
import { 
  Building2, 
  Download, 
  Send, 
  CheckCircle2, 
  Globe, 
  ShieldCheck, 
  Lock,
  ArrowUp
} from 'lucide-react';
import { Language, NavTab } from '../types';
import { translations } from '../translations';

interface FooterProps {
  currentLang: Language;
  onNavigate: (tab: NavTab) => void;
}

export const Footer: React.FC<FooterProps> = ({ currentLang, onNavigate }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const t = translations[currentLang];

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setTimeout(() => {
      setEmail('');
      setSubscribed(false);
    }, 3000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-white border-t border-slate-800 pt-16 pb-12 text-left relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Top 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Col (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center border border-blue-400/30">
                <Building2 className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                {t.brandName}
              </span>
            </div>

            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed max-w-sm">
              {t.footer.brandDesc}
            </p>

            {/* Root APK & Single File HTML Download Buttons in Footer */}
            <div className="pt-2 flex flex-col sm:flex-row gap-2">
              <a
                href="/mris-technologies-full.html"
                download="mris-technologies-full.html"
                id="footer-singlefile-download"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Download Single File (.html)</span>
              </a>

              <a
                href="/app-debug.apk"
                download="app-debug.apk"
                id="footer-apk-download"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-semibold text-emerald-400 hover:text-emerald-300 transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Download app-debug.apk</span>
              </a>
            </div>
          </div>

          {/* Nav Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-4">
              {t.footer.quickLinks}
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <button type="button" onClick={() => onNavigate('home')} className="hover:text-blue-400 transition-colors">
                  {t.nav.home}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('services')} className="hover:text-blue-400 transition-colors">
                  {t.nav.services}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('portfolio')} className="hover:text-blue-400 transition-colors">
                  {t.nav.portfolio}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('about')} className="hover:text-blue-400 transition-colors">
                  {t.nav.about}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('team')} className="hover:text-blue-400 transition-colors">
                  {t.nav.team}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('pricing')} className="hover:text-blue-400 transition-colors">
                  {t.nav.pricing}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('careers')} className="hover:text-blue-400 transition-colors">
                  {t.nav.careers}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('support')} className="hover:text-blue-400 transition-colors">
                  {t.nav.support}
                </button>
              </li>
            </ul>
          </div>

          {/* Capabilities */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-4">
              {t.footer.servicesLinks}
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>Cloud & Kubernetes DevOps</li>
              <li>Custom Enterprise Web Systems</li>
              <li>Cross-Platform Mobile Apps</li>
              <li>Enterprise AI & RAG Agents</li>
              <li>Zero-Trust Cybersecurity</li>
              <li>Tokenized UI/UX Design Systems</li>
            </ul>
          </div>

          {/* Newsletter Subscribe */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-3">
              {t.footer.newsletterTitle}
            </h4>
            <p className="text-xs text-slate-400 mb-3">
              {t.footer.newsletterDesc}
            </p>

            {subscribed ? (
              <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/40 flex items-center gap-2 text-xs text-emerald-300">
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
                  onChange={e => setEmail(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-100 focus:outline-none focus:border-blue-500"
                />
                <button
                  type="submit"
                  className="w-full py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md transition-all"
                >
                  {t.footer.subscribeBtn}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>{t.footer.copyright}</p>

          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-slate-400">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              ISO 27001 Certified
            </span>
            <button
              type="button"
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white"
              title="Back to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
