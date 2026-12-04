import React, { useState } from 'react';
import { 
  Building2, 
  Menu, 
  X, 
  Globe2, 
  Download, 
  PhoneCall,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import { Language, NavTab } from '../types';
import { translations } from '../translations';

interface NavbarProps {
  currentLang: Language;
  onLanguageChange: (lang: Language) => void;
  activeTab: NavTab;
  onTabChange: (tab: NavTab) => void;
  onOpenConsultation: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentLang,
  onLanguageChange,
  activeTab,
  onTabChange,
  onOpenConsultation
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = translations[currentLang];

  const navLinks: { key: NavTab; label: string }[] = [
    { key: 'home', label: t.nav.home },
    { key: 'services', label: t.nav.services },
    { key: 'portfolio', label: t.nav.portfolio },
    { key: 'about', label: t.nav.about },
    { key: 'team', label: t.nav.team },
    { key: 'pricing', label: t.nav.pricing },
    { key: 'careers', label: t.nav.careers },
    { key: 'blog', label: t.nav.blog },
    { key: 'contact', label: t.nav.contact },
    { key: 'support', label: t.nav.support }
  ];

  const handleNavClick = (tab: NavTab) => {
    onTabChange(tab);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 text-white transition-colors">
      {/* Top corporate notice bar */}
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 py-1.5 px-4 text-xs border-b border-indigo-900/50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 font-medium text-[11px] border border-blue-400/30">
              <ShieldCheck className="w-3 h-3 mr-1 text-blue-400" />
              ISO 27001 & SOC2 Type II Certified
            </span>
            <span className="hidden md:inline text-slate-300">
              {currentLang === 'en' 
                ? 'Empowering 150+ Fortune 500 Enterprises Worldwide' 
                : 'বিশ্বের ১৫০+ শীর্ষস্থানীয় এন্টারপ্রাইজের নির্ভরযোগ্য প্রযুক্তি সঙ্গী'}
            </span>
          </div>

          <div className="flex items-center gap-4">
            {/* Direct single file HTML and root APK download buttons */}
            <div className="flex items-center gap-3">
              <a 
                href="/mris-technologies-full.html"
                download="mris-technologies-full.html"
                id="header-singlefile-download"
                className="inline-flex items-center gap-1 text-cyan-400 hover:text-cyan-300 font-medium hover:underline text-[11px] transition-colors"
                title={currentLang === 'en' ? 'Download Complete Single File Webpage' : 'সম্পূর্ণ ওয়েবসাইট একটি ফাইলে ডাউনলোড করুন'}
              >
                <Download className="w-3 h-3" />
                <span>Single File (.html)</span>
              </a>

              <a 
                href="/app-debug.apk"
                download="app-debug.apk"
                id="header-apk-download"
                className="inline-flex items-center gap-1 text-emerald-400 hover:text-emerald-300 font-medium hover:underline text-[11px] transition-colors"
                title={currentLang === 'en' ? 'Download Root Android Package (app-debug.apk)' : 'রুট ডিরেক্টরি app-debug.apk ডাউনলোড করুন'}
              >
                <Download className="w-3 h-3" />
                <span>app-debug.apk</span>
              </a>
            </div>

            {/* Strict Bilingual Language Toggle */}
            <div className="flex items-center bg-slate-800 rounded-lg p-0.5 border border-slate-700">
              <button
                type="button"
                id="lang-btn-en"
                onClick={() => onLanguageChange('en')}
                className={`px-2 py-0.5 rounded text-[11px] font-semibold transition-all ${
                  currentLang === 'en'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                English
              </button>
              <button
                type="button"
                id="lang-btn-bn"
                onClick={() => onLanguageChange('bn')}
                className={`px-2 py-0.5 rounded text-[11px] font-semibold transition-all ${
                  currentLang === 'bn'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                বাংলা
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">
          {/* Brand Logo */}
          <div 
            className="flex items-center gap-3 cursor-pointer select-none"
            onClick={() => handleNavClick('home')}
            id="brand-logo-btn"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/20 border border-blue-400/30">
              <Building2 className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight text-white flex items-center gap-1.5">
                {t.brandName}
              </span>
              <span className="block text-[10px] text-blue-300 font-medium tracking-wider uppercase">
                {currentLang === 'en' ? 'Enterprise Technology' : 'কর্পোরেট টেক সলিউশন'}
              </span>
            </div>
          </div>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
            {navLinks.map((link) => {
              const isActive = activeTab === link.key;
              return (
                <button
                  key={link.key}
                  id={`nav-link-${link.key}`}
                  onClick={() => handleNavClick(link.key)}
                  className={`px-3 py-2 rounded-lg text-xs xl:text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30 shadow-sm'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Right CTA Button */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              type="button"
              id="navbar-cta-consult"
              onClick={onOpenConsultation}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs xl:text-sm font-semibold shadow-md shadow-blue-600/30 transition-all active:scale-95"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>{t.hero.ctaQuote}</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center lg:hidden">
            <button
              type="button"
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6 text-white" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-slate-900 border-b border-slate-800 px-4 pt-2 pb-6 space-y-2 animate-in slide-in-from-top duration-200">
          <div className="grid grid-cols-2 gap-2 pb-3">
            {navLinks.map((link) => (
              <button
                key={link.key}
                id={`mobile-nav-${link.key}`}
                onClick={() => handleNavClick(link.key)}
                className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-medium ${
                  activeTab === link.key
                    ? 'bg-blue-600 text-white font-semibold'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white bg-slate-800/40'
                }`}
              >
                <span>{link.label}</span>
                <ChevronRight className="w-3.5 h-3.5 opacity-60" />
              </button>
            ))}
          </div>

          <div className="pt-2 border-t border-slate-800 flex flex-col gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenConsultation();
              }}
              className="w-full py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold text-center shadow-md flex items-center justify-center gap-2"
            >
              <PhoneCall className="w-4 h-4" />
              <span>{t.hero.ctaQuote}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
