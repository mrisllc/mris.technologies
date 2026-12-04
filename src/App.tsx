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
import { Language, NavTab } from './types';

export default function App() {
  const [currentLang, setCurrentLang] = useState<Language>('bn');
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [consultationModalOpen, setConsultationModalOpen] = useState(false);

  // Scroll to top whenever tab changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-blue-600 selection:text-white">
      {/* Sticky Header with Language Switcher and Direct Root APK link */}
      <Navbar
        currentLang={currentLang}
        onLanguageChange={setCurrentLang}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onOpenConsultation={() => setConsultationModalOpen(true)}
      />

      {/* Main Content Area */}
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

      {/* Global Enterprise Consultation / Quote Modal */}
      <ConsultationModal
        isOpen={consultationModalOpen}
        onClose={() => setConsultationModalOpen(false)}
        currentLang={currentLang}
      />

      {/* Corporate Footer */}
      <Footer
        currentLang={currentLang}
        onNavigate={setActiveTab}
      />
    </div>
  );
}
