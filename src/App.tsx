import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TrustBar } from './components/TrustBar';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { AboutSection } from './components/AboutSection';
import { TeamSection } from './components/TeamSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { PricingSection } from './components/PricingSection';
import { CareersSection } from './components/CareersSection';
import { BlogSection } from './components/BlogSection';
import { ContactSection } from './components/ContactSection';
import { SupportHubSection } from './components/SupportHubSection';
import { ConsultationModal } from './components/ConsultationModal';
import { Footer } from './components/Footer';
import { PWAInstallBar } from './components/PWAInstallBar';
import { OfflineIndicator } from './components/OfflineIndicator';
import { LegalModal } from './components/LegalModal';
import { CookieConsentBanner } from './components/CookieConsentBanner';
import { ErrorBoundary } from './components/ErrorBoundary';
import { LegalDocKey } from './legalData';
import { Language, NavTab } from './types';

const VALID_TABS: NavTab[] = [
  'home',
  'services',
  'portfolio',
  'about',
  'team',
  'pricing',
  'careers',
  'blog',
  'contact',
  'support'
];

function getInitialTab(): NavTab {
  if (typeof window === 'undefined') return 'home';
  const hash = window.location.hash.replace('#', '') as NavTab;
  return VALID_TABS.includes(hash) ? hash : 'home';
}

function getInitialLang(): Language {
  if (typeof window === 'undefined') return 'en';
  try {
    const stored = window.localStorage.getItem('mris_lang');
    if (stored === 'bn' || stored === 'en') return stored;
  } catch {
    // Ignore storage read error
  }
  return 'en';
}

export default function App() {
  const [currentLang, setCurrentLang] = useState<Language>(getInitialLang);
  const [activeTab, setActiveTab] = useState<NavTab>(getInitialTab);
  const [consultationModalOpen, setConsultationModalOpen] = useState(false);
  const [activeLegalDoc, setActiveLegalDoc] = useState<LegalDocKey | null>(null);

  // Sync document language, persistence, and localized title
  useEffect(() => {
    document.documentElement.lang = currentLang;
    document.title =
      currentLang === 'en'
        ? 'MRIS Technologies Co LIMITED — Enterprise Cloud & AI'
        : 'এমআরআইএস টেকনোলজিস কো লিমিটেড — এন্টারপ্রাইজ ক্লাউড ও এআই';
    try {
      window.localStorage.setItem('mris_lang', currentLang);
    } catch {
      // Ignore storage write error
    }
  }, [currentLang]);

  // Sync browser URL hash and scroll on tab change
  useEffect(() => {
    const nextHash = activeTab === 'home' ? '' : `#${activeTab}`;
    if (window.location.hash !== nextHash) {
      window.history.replaceState(null, '', nextHash || window.location.pathname);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') as NavTab;
      setActiveTab(VALID_TABS.includes(hash) ? hash : 'home');
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-[#090B10] text-slate-100 flex flex-col font-sans selection:bg-blue-600 selection:text-white">
      <PWAInstallBar currentLang={currentLang} />
      <Navbar
        currentLang={currentLang}
        onLanguageChange={setCurrentLang}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onOpenConsultation={() => setConsultationModalOpen(true)}
      />

      <main className="flex-1 w-full">
        {activeTab === 'home' && (
          <>
            <HeroSection
              currentLang={currentLang}
              onNavigate={setActiveTab}
              onOpenConsultation={() => setConsultationModalOpen(true)}
            />
            <TrustBar currentLang={currentLang} />
            <ServicesSection
              currentLang={currentLang}
              onOpenConsultation={() => setConsultationModalOpen(true)}
            />
            <PortfolioSection
              currentLang={currentLang}
              onOpenConsultation={() => setConsultationModalOpen(true)}
            />
            <AboutSection currentLang={currentLang} />
            <TeamSection currentLang={currentLang} />
            <TestimonialsSection currentLang={currentLang} />
            <PricingSection
              currentLang={currentLang}
              onOpenConsultation={() => setConsultationModalOpen(true)}
            />
            <CareersSection currentLang={currentLang} />
            <BlogSection currentLang={currentLang} />
            <ContactSection currentLang={currentLang} />
          </>
        )}

        {activeTab === 'services' && (
          <div className="py-6">
            <ServicesSection
              currentLang={currentLang}
              onOpenConsultation={() => setConsultationModalOpen(true)}
            />
          </div>
        )}

        {activeTab === 'portfolio' && (
          <div className="py-6">
            <PortfolioSection
              currentLang={currentLang}
              onOpenConsultation={() => setConsultationModalOpen(true)}
            />
          </div>
        )}

        {activeTab === 'about' && (
          <div className="py-6">
            <AboutSection currentLang={currentLang} />
          </div>
        )}

        {activeTab === 'team' && (
          <div className="py-6">
            <TeamSection currentLang={currentLang} />
          </div>
        )}

        {activeTab === 'pricing' && (
          <div className="py-6">
            <PricingSection
              currentLang={currentLang}
              onOpenConsultation={() => setConsultationModalOpen(true)}
            />
          </div>
        )}

        {activeTab === 'careers' && (
          <div className="py-6">
            <CareersSection currentLang={currentLang} />
          </div>
        )}

        {activeTab === 'blog' && (
          <div className="py-6">
            <BlogSection currentLang={currentLang} />
          </div>
        )}

        {activeTab === 'contact' && (
          <div className="py-6">
            <ContactSection currentLang={currentLang} />
          </div>
        )}

        {activeTab === 'support' && (
          <div className="py-6">
            <SupportHubSection currentLang={currentLang} />
          </div>
        )}
      </main>

      <ConsultationModal
        isOpen={consultationModalOpen}
        onClose={() => setConsultationModalOpen(false)}
        currentLang={currentLang}
      />

      <Footer
        currentLang={currentLang}
        onNavigate={setActiveTab}
        onOpenLegal={setActiveLegalDoc}
      />

      <LegalModal
        activeDoc={activeLegalDoc}
        onSelectDoc={setActiveLegalDoc}
        onClose={() => setActiveLegalDoc(null)}
        currentLang={currentLang}
      />

      <CookieConsentBanner
        currentLang={currentLang}
        onOpenPrivacy={() => setActiveLegalDoc('privacy')}
      />

      <OfflineIndicator currentLang={currentLang} />
      </div>
    </ErrorBoundary>
  );
}
