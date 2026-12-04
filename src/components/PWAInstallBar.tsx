import React, { useState, useEffect } from 'react';
import { Download, Smartphone, Share, PlusSquare, MonitorDown, X } from 'lucide-react';
import { Language } from '../types';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { assetUrl } from '../utils/assetUrl';

interface PWAInstallProps {
  currentLang: Language;
}

export const PWAInstallBar: React.FC<PWAInstallProps> = ({ currentLang }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [dismissed, setDismissed] = useState(false);
  const [showGuideModal, setShowGuideModal] = useState(false);

  useEffect(() => {
    if (!showGuideModal) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowGuideModal(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showGuideModal]);

  if (isInstalled || dismissed) {
    return null;
  }

  const handleInstallClick = async () => {
    if (isInstallable) {
      const accepted = await install();
      if (!accepted) return;
    } else {
      setShowGuideModal(true);
    }
  };

  return (
    <>
      <div
        role="region"
        aria-label={currentLang === 'en' ? 'App installation banner' : 'অ্যাপ ইনস্টল বার্তা'}
        className="bg-[#0D121C] border-b border-white/[0.08] text-slate-200"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 min-h-10 py-1.5 flex items-center justify-between gap-2.5 sm:gap-3 text-xs">
          <div className="flex items-center gap-2 min-w-0">
            <Smartphone className="w-3.5 h-3.5 text-blue-400 shrink-0" aria-hidden="true" />
            <p className="text-slate-300 leading-snug">
              <span className="sm:hidden">
                {currentLang === 'en' ? 'Install as an app' : 'অ্যাপ হিসেবে ইনস্টল করুন'}
              </span>
              <span className="hidden sm:inline">
                {currentLang === 'en'
                  ? 'Install MRIS Technologies as a fast desktop or mobile app with offline access.'
                  : 'অফলাইন সুবিধাসহ দ্রুত ব্যবহারের জন্য ওয়েবসাইটটি সরাসরি অ্যাপ হিসেবে ইনস্টল করুন।'}
              </span>
            </p>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              id="pwa-top-install-btn"
              onClick={handleInstallClick}
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-md bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs whitespace-nowrap transition-colors"
            >
              <Download className="w-3 h-3" aria-hidden="true" />
              <span>{currentLang === 'en' ? 'Install App' : 'অ্যাপ ইনস্টল করুন'}</span>
            </button>

            <button
              type="button"
              onClick={() => setDismissed(true)}
              aria-label={currentLang === 'en' ? 'Dismiss install bar' : 'বার্তা বন্ধ করুন'}
              className="p-1 rounded-md text-slate-400 hover:text-white hover:bg-white/[0.06] transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {showGuideModal && (
        <PWAInstallGuideModal
          currentLang={currentLang}
          isIOS={isIOS}
          onClose={() => setShowGuideModal(false)}
        />
      )}
    </>
  );
};

export const PWAInstallButton: React.FC<{
  currentLang: Language;
  className?: string;
}> = ({ currentLang, className }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuideModal, setShowGuideModal] = useState(false);

  useEffect(() => {
    if (!showGuideModal) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowGuideModal(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showGuideModal]);

  if (isInstalled) {
    return (
      <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#090B10] border border-emerald-500/30 text-emerald-400 text-xs sm:text-sm font-semibold">
        {currentLang === 'en' ? 'Installed as Standalone App' : 'অ্যাপ হিসেবে ইনস্টল করা আছে'}
      </span>
    );
  }

  const handleAction = async () => {
    if (isInstallable) {
      await install();
    } else {
      setShowGuideModal(true);
    }
  };

  return (
    <>
      <button
        type="button"
        id="btn-pwa-install"
        onClick={handleAction}
        className={
          className ??
          'inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs sm:text-sm whitespace-nowrap transition-colors'
        }
      >
        <Download className="w-4 h-4" aria-hidden="true" />
        <span>{currentLang === 'en' ? 'Install Web App' : 'অ্যাপ হিসেবে ইনস্টল করুন'}</span>
      </button>

      {showGuideModal && (
        <PWAInstallGuideModal
          currentLang={currentLang}
          isIOS={isIOS}
          onClose={() => setShowGuideModal(false)}
        />
      )}
    </>
  );
};

interface PWAInstallGuideModalProps {
  currentLang: Language;
  isIOS: boolean;
  onClose: () => void;
}

const PWAInstallGuideModal: React.FC<PWAInstallGuideModalProps> = ({
  currentLang,
  isIOS,
  onClose,
}) => {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={currentLang === 'en' ? 'Install Web Application' : 'ওয়েব অ্যাপ ইনস্টলেশন গাইড'}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#090B10]/85 backdrop-blur-sm"
    >
      <div className="relative w-full max-w-md bg-[#11151E] border border-white/[0.12] rounded-xl p-6 space-y-5 text-left text-slate-100">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src={assetUrl('pwa-192x192.png')}
              alt="MRIS Technologies"
              className="w-10 h-10 rounded-lg border border-white/[0.1]"
            />
            <div>
              <h3 className="font-display text-base font-bold text-white">
                {currentLang === 'en' ? 'Install MRIS Technologies App' : 'এমআরআইএস টেকনোলজিস অ্যাপ ইনস্টল'}
              </h3>
              <p className="text-xs text-slate-400">
                {currentLang === 'en' ? 'Progressive Web App (W3C Standard)' : 'প্রগ্রেসিভ ওয়েব অ্যাপ (আন্তর্জাতিক মান)'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={currentLang === 'en' ? 'Close' : 'বন্ধ করুন'}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.06]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {isIOS ? (
          <div className="space-y-3 text-xs sm:text-sm text-slate-300">
            <div className="p-3.5 rounded-lg bg-[#090B10] border border-white/[0.06] flex items-start gap-3">
              <Share className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
              <span>
                {currentLang === 'en'
                  ? '1. Tap the Share button in the Safari browser toolbar.'
                  : '১. সাফারি ব্রাউজারের টুলবারে থাকা Share আইকনে ট্যাপ করুন।'}
              </span>
            </div>
            <div className="p-3.5 rounded-lg bg-[#090B10] border border-white/[0.06] flex items-start gap-3">
              <PlusSquare className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
              <span>
                {currentLang === 'en'
                  ? '2. Scroll down and choose "Add to Home Screen", then tap Add.'
                  : '২. নিচে স্ক্রল করে "Add to Home Screen" নির্বাচন করুন এবং Add চাপুন।'}
              </span>
            </div>
          </div>
        ) : (
          <div className="space-y-3 text-xs sm:text-sm text-slate-300">
            <div className="p-3.5 rounded-lg bg-[#090B10] border border-white/[0.06] flex items-start gap-3">
              <MonitorDown className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
              <span>
                {currentLang === 'en'
                  ? 'Desktop (Chrome / Edge): Open this site in a direct browser tab and click the Install App icon in the top address bar.'
                  : 'ডেস্কটপ (Chrome / Edge): সরাসরি ব্রাউজার ট্যাবে ওয়েবসাইটটি খুলে উপরের অ্যাড্রেস বারের Install আইকনে ক্লিক করুন।'}
              </span>
            </div>
            <div className="p-3.5 rounded-lg bg-[#090B10] border border-white/[0.06] flex items-start gap-3">
              <Smartphone className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
              <span>
                {currentLang === 'en'
                  ? 'Android (Chrome): Tap the browser menu (⋮) and select "Install app" or "Add to Home screen".'
                  : 'অ্যান্ড্রয়েড (Chrome): ব্রাউজারের মেনু (⋮) খুলে "Install app" অথবা "Add to Home screen" নির্বাচন করুন।'}
              </span>
            </div>
          </div>
        )}

        <div className="pt-2 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors"
          >
            {currentLang === 'en' ? 'Got it' : 'বুঝেছি'}
          </button>
        </div>
      </div>
    </div>
  );
};
