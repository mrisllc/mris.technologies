import React from 'react';
import { WifiOff } from 'lucide-react';
import { Language } from '../types';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

interface OfflineIndicatorProps {
  currentLang: Language;
}

export const OfflineIndicator: React.FC<OfflineIndicatorProps> = ({ currentLang }) => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-lg bg-[#11151E] border border-amber-500/40 px-3.5 py-2 text-xs font-medium text-amber-300 shadow-lg"
    >
      <WifiOff className="w-3.5 h-3.5 text-amber-400 shrink-0" aria-hidden="true" />
      <span>
        {currentLang === 'en'
          ? 'Offline Mode — Cached resources active'
          : 'অফলাইন মোড — সংরক্ষিত ডেটা চালু আছে'}
      </span>
    </div>
  );
};
