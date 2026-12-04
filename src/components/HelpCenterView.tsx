import React, { useState } from 'react';
import { 
  BookOpen, 
  Smartphone, 
  Globe, 
  Cpu, 
  Wrench, 
  Clock, 
  ThumbsUp, 
  ThumbsDown, 
  ArrowRight, 
  CheckCircle2, 
  Mail, 
  MessageSquare, 
  FileCode,
  Sparkles 
} from 'lucide-react';
import { HelpArticle, Language } from '../types';
import { translations } from '../translations';

interface HelpCenterViewProps {
  articles: HelpArticle[];
  language: Language;
  searchQuery: string;
  onNavigateToReport: () => void;
  onNavigateToTutorials: () => void;
  onNavigateToGithub: () => void;
}

export const HelpCenterView: React.FC<HelpCenterViewProps> = ({
  articles,
  language,
  searchQuery,
  onNavigateToReport,
  onNavigateToTutorials,
  onNavigateToGithub,
}) => {
  const t = translations[language];
  const [selectedArticle, setSelectedArticle] = useState<HelpArticle | null>(null);
  const [feedbackGiven, setFeedbackGiven] = useState<{ [key: string]: boolean }>({});
  const [activeTag, setActiveTag] = useState<string>('all');

  const filteredArticles = articles.filter((art) => {
    const title = language === 'en' ? art.titleEn : art.titleBn;
    const summary = language === 'en' ? art.summaryEn : art.summaryBn;
    const matchesSearch =
      searchQuery === '' ||
      title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesTag = activeTag === 'all' || art.tags.includes(activeTag);

    return matchesSearch && matchesTag;
  });

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Smartphone':
        return Smartphone;
      case 'Globe':
        return Globe;
      case 'Cpu':
        return Cpu;
      case 'Wrench':
      default:
        return Wrench;
    }
  };

  const handleFeedback = (artId: string) => {
    setFeedbackGiven((prev) => ({ ...prev, [artId]: true }));
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Top Banner / Headline */}
      <div className="bg-gradient-to-r from-blue-900 to-indigo-900 rounded-2xl p-6 sm:p-8 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center space-x-2 bg-blue-500/20 text-blue-200 border border-blue-400/30 px-3 py-1 rounded-full text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5 text-blue-300" />
            <span>{t.helpCenter.popularTopics}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-2">
            {t.helpCenter.title}
          </h2>
          <p className="text-blue-100 text-sm sm:text-base leading-relaxed">
            {t.helpCenter.subtitle}
          </p>

          {/* Quick Action Badges */}
          <div className="mt-5 flex flex-wrap gap-2">
            <button
              onClick={onNavigateToGithub}
              className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-white text-xs font-medium px-3 py-1.5 rounded-lg border border-white/20 transition-colors"
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>app-debug.apk</span>
            </button>
            <button
              onClick={onNavigateToGithub}
              className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-white text-xs font-medium px-3 py-1.5 rounded-lg border border-white/20 transition-colors"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>GitHub Pages</span>
            </button>
            <button
              onClick={onNavigateToTutorials}
              className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-white text-xs font-medium px-3 py-1.5 rounded-lg border border-white/20 transition-colors"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>CI/CD Automation</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      {selectedArticle ? (
        /* Detailed Article View */
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
          <button
            id="back-to-articles-btn"
            onClick={() => setSelectedArticle(null)}
            className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-800 mb-6 group"
          >
            <ArrowRight className="w-4 h-4 mr-1 rotate-180 transition-transform group-hover:-translate-x-1" />
            <span>{t.helpCenter.backToList}</span>
          </button>

          <div className="border-b border-slate-100 pb-6 mb-6">
            <div className="flex items-center gap-2 mb-3">
              {selectedArticle.tags.map((tag) => (
                <span
                  key={tag}
                  className="bg-blue-50 text-blue-700 text-xs font-semibold px-2.5 py-0.5 rounded-md border border-blue-200"
                >
                  {tag}
                </span>
              ))}
              <span className="flex items-center text-xs text-slate-500 ml-auto">
                <Clock className="w-3.5 h-3.5 mr-1" />
                {selectedArticle.readTime}
              </span>
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-3">
              {language === 'en' ? selectedArticle.titleEn : selectedArticle.titleBn}
            </h3>
            <p className="text-slate-600 text-base leading-relaxed">
              {language === 'en' ? selectedArticle.summaryEn : selectedArticle.summaryBn}
            </p>
          </div>

          <div className="space-y-4 mb-8">
            {(language === 'en' ? selectedArticle.contentEn : selectedArticle.contentBn).map(
              (step, idx) => (
                <div
                  key={idx}
                  className="flex items-start space-x-3 p-4 bg-slate-50 border border-slate-200/80 rounded-xl"
                >
                  <span className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-600 text-white text-xs font-bold shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <p className="text-slate-800 text-sm leading-relaxed">{step}</p>
                </div>
              )
            )}
          </div>

          {/* Helpful Feedback Box */}
          <div className="border-t border-slate-100 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-sm font-medium text-slate-700">
              {t.helpCenter.helpfulQuestion}
            </span>
            {feedbackGiven[selectedArticle.id] ? (
              <div className="flex items-center text-emerald-600 text-sm font-semibold gap-1.5 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200">
                <CheckCircle2 className="w-4 h-4" />
                <span>{t.helpCenter.thanksFeedback}</span>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <button
                  id="vote-helpful-yes"
                  onClick={() => handleFeedback(selectedArticle.id)}
                  className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 text-slate-700 hover:bg-blue-50 hover:text-blue-600 border border-slate-200 transition-colors"
                >
                  <ThumbsUp className="w-3.5 h-3.5" />
                  <span>{t.helpCenter.yes}</span>
                </button>
                <button
                  id="vote-helpful-no"
                  onClick={() => handleFeedback(selectedArticle.id)}
                  className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200 transition-colors"
                >
                  <ThumbsDown className="w-3.5 h-3.5" />
                  <span>{t.helpCenter.no}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Article Grid List */
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-900">
              {t.helpCenter.browseByCategory}
            </h3>
            <span className="text-xs text-slate-500 font-medium">
              {filteredArticles.length} {language === 'en' ? 'articles available' : 'টি আর্টিকেল পাওয়া গেছে'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredArticles.map((article) => {
              const Icon = getIcon(article.icon);
              return (
                <div
                  key={article.id}
                  id={`article-card-${article.id}`}
                  onClick={() => setSelectedArticle(article)}
                  className="group p-5 bg-white border border-slate-200 rounded-2xl hover:border-blue-300 hover:shadow-md transition-all duration-200 cursor-pointer flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600 border border-blue-100 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="flex items-center space-x-2 text-xs text-slate-400">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{article.readTime}</span>
                      </div>
                    </div>
                    <h4 className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors mb-2 line-clamp-2">
                      {language === 'en' ? article.titleEn : article.titleBn}
                    </h4>
                    <p className="text-sm text-slate-600 leading-relaxed line-clamp-2 mb-4">
                      {language === 'en' ? article.summaryEn : article.summaryBn}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                    <div className="flex items-center space-x-1.5">
                      {article.tags.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="bg-slate-100 text-slate-600 text-[11px] font-medium px-2 py-0.5 rounded-md"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="inline-flex items-center text-xs font-bold text-blue-600 group-hover:translate-x-0.5 transition-transform">
                      {t.helpCenter.readArticle}
                      <ArrowRight className="w-3.5 h-3.5 ml-1" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Direct Contact / Support Section */}
      <div className="border-t border-slate-200 pt-8">
        <div className="bg-slate-900 rounded-2xl p-6 sm:p-8 text-white">
          <div className="max-w-xl mb-6">
            <h4 className="text-lg font-bold text-white mb-1">
              {t.helpCenter.needLiveHelp}
            </h4>
            <p className="text-sm text-slate-400 leading-relaxed">
              {t.helpCenter.liveHelpDesc}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <button
              onClick={onNavigateToReport}
              className="flex items-center space-x-3 p-4 rounded-xl bg-slate-800/90 hover:bg-slate-700/90 border border-slate-700 transition-all text-left group"
            >
              <div className="p-2 rounded-lg bg-red-500/20 text-red-400 group-hover:bg-red-500 group-hover:text-white transition-colors">
                <MessageSquare className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs text-slate-400">{t.categories['report-problem']}</p>
                <p className="text-sm font-semibold text-white">{t.report.formTitle}</p>
              </div>
            </button>

            <a
              href="mailto:designwebsite190@gmail.com"
              className="flex items-center space-x-3 p-4 rounded-xl bg-slate-800/90 hover:bg-slate-700/90 border border-slate-700 transition-all text-left group"
            >
              <div className="p-2 rounded-lg bg-blue-500/20 text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                <Mail className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs text-slate-400">{t.helpCenter.contactEmail}</p>
                <p className="text-sm font-semibold text-white">designwebsite190@gmail.com</p>
              </div>
            </a>

            <button
              onClick={onNavigateToGithub}
              className="flex items-center space-x-3 p-4 rounded-xl bg-slate-800/90 hover:bg-slate-700/90 border border-slate-700 transition-all text-left group"
            >
              <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                <FileCode className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs text-slate-400">{t.categories['github-page']}</p>
                <p className="text-sm font-semibold text-white">{t.github.apkSectionTitle}</p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
