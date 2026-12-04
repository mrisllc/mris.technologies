import React, { useState } from 'react';
import { Menu, X, ChevronRight } from 'lucide-react';
import { Language, NavTab } from '../types';
import { translations } from '../translations';
import { PWAInstallButton } from './PWAInstallBar';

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

  // Primary 5 single-line links adhering to Top Bar Contract
  const primaryNavLinks: { key: NavTab; label: string }[] = [
    { key: 'services', label: currentLang === 'en' ? 'Capabilities' : 'সার্ভিসসমূহ' },
    { key: 'portfolio', label: currentLang === 'en' ? 'Case Studies' : 'পোর্টফোলিও' },
    { key: 'pricing', label: currentLang === 'en' ? 'Pricing' : 'প্রাইসিং' },
    { key: 'about', label: currentLang === 'en' ? 'Company' : 'প্রতিষ্ঠান' },
    { key: 'support', label: currentLang === 'en' ? 'Support' : 'সাপোর্ট' }
  ];

  // Complete route directory for mobile drawer
  const allNavLinks: { key: NavTab; label: string }[] = [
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

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-[#090B10]/90 backdrop-blur-md border-b border-white/[0.08] text-slate-100">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="min-h-16 py-2 flex items-center justify-between gap-2 sm:gap-4 lg:gap-8">
          {/* Zone 1: Single-line Wordmark */}
          <button
            type="button"
            id="brand-logo-btn"
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2 sm:gap-2.5 text-left min-w-0 group"
          >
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
            <span className="font-display text-sm sm:text-base lg:text-lg font-bold tracking-tight text-white truncate">
              {currentLang === 'en' ? 'MRIS Technologies' : 'এমআরআইএস টেকনোলজিস'}
            </span>
          </button>

          {/* Zone 2: 5 concise single-line text links */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Primary Navigation">
            {primaryNavLinks.map((link) => {
              const isActive = activeTab === link.key;
              return (
                <button
                  key={link.key}
                  type="button"
                  id={`nav-link-${link.key}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => handleNavClick(link.key)}
                  className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                    isActive ? 'text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute left-0 right-0 -bottom-0.5 h-[2px] bg-blue-500 transition-opacity duration-150 ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Language Switcher + Primary CTA */}
          <div className="flex items-center gap-3 shrink-0">
            <div
              className="flex items-center p-0.5 rounded-lg bg-[#11151E] border border-white/[0.08]"
              role="group"
              aria-label="Language selection"
            >
              <button
                type="button"
                id="lang-btn-en"
                onClick={() => onLanguageChange('en')}
                className={`px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  currentLang === 'en'
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                id="lang-btn-bn"
                onClick={() => onLanguageChange('bn')}
                className={`px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  currentLang === 'bn'
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                বাংলা
              </button>
            </div>

            <button
              type="button"
              id="navbar-cta-consult"
              onClick={onOpenConsultation}
              className="hidden md:inline-flex items-center justify-center px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors"
            >
              {t.hero.ctaQuote}
            </button>

            <button
              type="button"
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-[#11151E]"
              aria-label={currentLang === 'en' ? 'Toggle menu' : 'মেনু খুলুন'}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0D1017] border-t border-white/[0.08] px-4 py-4 space-y-3">
          <div className="grid grid-cols-2 gap-2">
            {allNavLinks.map((link) => (
              <button
                key={link.key}
                type="button"
                id={`mobile-nav-${link.key}`}
                onClick={() => handleNavClick(link.key)}
                className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-medium text-left transition-colors ${
                  activeTab === link.key
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-300 hover:bg-[#161B26] hover:text-white bg-[#11151E]'
                }`}
              >
                <span className="truncate">{link.label}</span>
                <ChevronRight className="w-3.5 h-3.5 opacity-60 shrink-0" />
              </button>
            ))}
          </div>

          <div className="space-y-2">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenConsultation();
              }}
              className="w-full py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold text-center transition-colors"
            >
              {t.hero.ctaQuote}
            </button>

            <PWAInstallButton
              currentLang={currentLang}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#11151E] hover:bg-white/[0.06] text-slate-200 border border-white/[0.08] text-xs font-semibold transition-colors"
            />
          </div>
        </div>
      )}
    </header>
  );
};
