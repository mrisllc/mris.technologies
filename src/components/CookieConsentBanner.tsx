import React, { useState, useEffect } from 'react';
import { Shield } from 'lucide-react';
import { Language } from '../types';

interface CookieConsentBannerProps {
  currentLang: Language;
  onOpenPrivacy: () => void;
}

const STORAGE_KEY = 'mris_cookie_consent_v1';

export const CookieConsentBanner: React.FC<CookieConsentBannerProps> = ({
  currentLang,
  onOpenPrivacy
}) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) setVisible(true);
    } catch {
      setVisible(false);
    }
  }, []);

  const handleChoice = (choice: 'essential' | 'all') => {
    try {
      window.localStorage.setItem(STORAGE_KEY, choice);
    } catch {
      // Ignore storage failures in restricted contexts
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label={currentLang === 'en' ? 'Privacy preferences' : 'গোপনীয়তা পছন্দসমূহ'}
      className="fixed bottom-4 right-4 left-4 sm:left-auto sm:max-w-md z-40 rounded-xl bg-[#11151E] border border-white/[0.12] p-4 shadow-2xl text-left"
    >
      <div className="flex items-start gap-3">
        <Shield className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
        <div className="space-y-2.5 flex-1">
          <p className="text-xs text-slate-300 leading-relaxed">
            {currentLang === 'en'
              ? 'We use essential local storage for language, offline caching, and security compliance.'
              : 'ভাষা নির্বাচন, অফলাইন ক্যাশিং ও নিরাপত্তা বজায় রাখতে প্রয়োজনীয় লোকাল স্টোরেজ ব্যবহার করা হয়।'}
          </p>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="text-xs font-medium text-blue-400 hover:text-blue-300 underline underline-offset-2"
            >
              {currentLang === 'en' ? 'Privacy Policy' : 'গোপনীয়তা নীতি'}
            </button>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleChoice('essential')}
                className="px-2.5 py-1.5 rounded-lg bg-[#090B10] hover:bg-white/[0.06] border border-white/[0.08] text-xs font-medium text-slate-300 transition-colors"
              >
                {currentLang === 'en' ? 'Essential Only' : 'শুধু প্রয়োজনীয়'}
              </button>
              <button
                type="button"
                onClick={() => handleChoice('all')}
                className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white transition-colors"
              >
                {currentLang === 'en' ? 'Accept' : 'সম্মতি দিন'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
