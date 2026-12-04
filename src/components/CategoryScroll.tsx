import React, { useRef } from 'react';
import { 
  BookOpen, 
  HelpCircle, 
  GraduationCap, 
  AlertTriangle, 
  Github, 
  ChevronLeft, 
  ChevronRight 
} from 'lucide-react';
import { CategoryId, Language } from '../types';
import { translations } from '../translations';

interface CategoryScrollProps {
  activeCategory: CategoryId;
  onSelectCategory: (category: CategoryId) => void;
  language: Language;
}

interface CategoryItem {
  id: CategoryId;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
}

const CATEGORIES: CategoryItem[] = [
  { id: 'help-center', icon: BookOpen },
  { id: 'faq', icon: HelpCircle, badge: '6' },
  { id: 'tutorials', icon: GraduationCap, badge: '3' },
  { id: 'report-problem', icon: AlertTriangle },
  { id: 'github-page', icon: Github, badge: 'APK' },
];

export const CategoryScroll: React.FC<CategoryScrollProps> = ({
  activeCategory,
  onSelectCategory,
  language,
}) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const t = translations[language];

  const handleScroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 240;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="relative border-b border-slate-200 bg-white shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative flex items-center">
        {/* Scroll Left Button */}
        <button
          id="scroll-left-btn"
          onClick={() => handleScroll('left')}
          className="hidden md:flex absolute left-1 z-10 p-1.5 rounded-full bg-white border border-slate-200 text-slate-600 hover:text-slate-900 shadow-sm hover:bg-slate-50 transition-colors"
          aria-label="Scroll left"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        {/* Scrollable List */}
        <div
          ref={scrollContainerRef}
          id="category-scroll-container"
          className="flex space-x-2 sm:space-x-4 overflow-x-auto py-3 no-scrollbar scroll-smooth w-full px-1"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeCategory === cat.id;
            const label = t.categories[cat.id];

            return (
              <button
                key={cat.id}
                id={`cat-btn-${cat.id}`}
                onClick={() => onSelectCategory(cat.id)}
                className={`group flex items-center space-x-2.5 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all duration-200 shrink-0 border ${
                  isActive
                    ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/20 ring-2 ring-blue-500/30'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <Icon
                  className={`w-4 h-4 transition-transform group-hover:scale-110 ${
                    isActive ? 'text-white' : 'text-slate-500 group-hover:text-blue-600'
                  }`}
                />
                <span className="font-semibold">{label}</span>
                {cat.badge && (
                  <span
                    className={`text-[11px] font-bold px-1.5 py-0.5 rounded-full ${
                      isActive
                        ? 'bg-blue-800/80 text-blue-100'
                        : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    {cat.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Scroll Right Button */}
        <button
          id="scroll-right-btn"
          onClick={() => handleScroll('right')}
          className="hidden md:flex absolute right-1 z-10 p-1.5 rounded-full bg-white border border-slate-200 text-slate-600 hover:text-slate-900 shadow-sm hover:bg-slate-50 transition-colors"
          aria-label="Scroll right"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
