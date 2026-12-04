import React from 'react';
import { ArrowLeft, Search, Globe, X, Sparkles, CheckCircle2 } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../translations';

interface HeaderProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onResetToHome: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  language,
  onLanguageChange,
  searchQuery,
  onSearchChange,
  onResetToHome,
}) => {
  const t = translations[language];

  return (
    <header className="sticky top-0 z-40 bg-slate-900 border-b border-slate-800 text-white backdrop-blur-md bg-opacity-95 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between py-4 gap-4">
          {/* Top Left: Back Navigation & Main Title */}
          <div className="flex items-center space-x-3">
            <button
              id="back-nav-btn"
              onClick={onResetToHome}
              className="inline-flex items-center space-x-2 text-slate-300 hover:text-white bg-slate-800/80 hover:bg-slate-700/80 px-3 py-2 rounded-lg border border-slate-700 transition-colors text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
              title={t.back}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{t.back}</span>
            </button>

            <div className="h-6 w-px bg-slate-700 hidden sm:block" />

            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
                  <span className="bg-gradient-to-r from-blue-400 to-indigo-300 bg-clip-text text-transparent">
                    {t.headerTitle}
                  </span>
                </h1>
                <span className="hidden sm:inline-flex items-center gap-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full text-xs font-semibold">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                  {t.quickStats.supportStatus}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 mt-0.5 line-clamp-1">
                {t.headerSubtitle}
              </p>
            </div>
          </div>

          {/* Top Right: Search Bar & Language Switcher */}
          <div className="flex items-center space-x-3 w-full md:w-auto">
            {/* Search Input */}
            <div className="relative flex-1 md:w-80">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <Search className="w-4 h-4" />
              </div>
              <input
                id="global-search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="w-full pl-9 pr-8 py-2 bg-slate-800/90 text-white placeholder-slate-400 text-sm rounded-lg border border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all shadow-inner"
              />
              {searchQuery && (
                <button
                  id="clear-search-btn"
                  onClick={() => onSearchChange('')}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-white"
                  title={t.clearSearch}
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Language Switcher */}
            <div className="flex items-center bg-slate-800 p-1 rounded-lg border border-slate-700 shrink-0">
              <Globe className="w-4 h-4 text-slate-400 ml-1.5 mr-1" />
              <button
                id="lang-btn-en"
                onClick={() => onLanguageChange('en')}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-all ${
                  language === 'en'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                English
              </button>
              <button
                id="lang-btn-bn"
                onClick={() => onLanguageChange('bn')}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-all ${
                  language === 'bn'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                বাংলা
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
