import React, { useState } from 'react';
import { 
  GraduationCap, 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft, 
  Copy, 
  Check, 
  Smartphone, 
  GitBranch, 
  Zap, 
  PlayCircle,
  RotateCcw
} from 'lucide-react';
import { Tutorial, Language } from '../types';
import { translations } from '../translations';

interface TutorialsViewProps {
  tutorials: Tutorial[];
  language: Language;
  searchQuery: string;
}

export const TutorialsView: React.FC<TutorialsViewProps> = ({
  tutorials,
  language,
  searchQuery,
}) => {
  const t = translations[language];
  const [activeTutorialId, setActiveTutorialId] = useState<string>(tutorials[0]?.id || 'tut-1');
  const [currentStepIndex, setCurrentStepIndex] = useState<{ [tutId: string]: number }>({});
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const activeTutorial = tutorials.find((tut) => tut.id === activeTutorialId) || tutorials[0];
  const stepIdx = currentStepIndex[activeTutorial.id] || 0;
  const currentSteps = language === 'en' ? activeTutorial.stepsEn : activeTutorial.stepsBn;
  const activeStep = currentSteps[stepIdx];

  const handleStepChange = (tutId: string, newIdx: number) => {
    setCurrentStepIndex((prev) => ({
      ...prev,
      [tutId]: Math.max(0, Math.min(newIdx, currentSteps.length - 1)),
    }));
  };

  const handleCopyCode = (code: string, idx: number) => {
    navigator.clipboard.writeText(code);
    setCopiedIndex(idx);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const getTutorialIcon = (icon: string) => {
    switch (icon) {
      case 'Smartphone':
        return Smartphone;
      case 'GitBranch':
        return GitBranch;
      case 'Zap':
      default:
        return Zap;
    }
  };

  const filteredTutorials = tutorials.filter((tut) => {
    const title = language === 'en' ? tut.titleEn : tut.titleBn;
    const desc = language === 'en' ? tut.descriptionEn : tut.descriptionBn;
    return (
      searchQuery === '' ||
      title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      desc.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header Banner */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs">
        <div className="inline-flex items-center space-x-2 bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full text-xs font-semibold mb-2">
          <GraduationCap className="w-3.5 h-3.5" />
          <span>{t.tutorials.title}</span>
        </div>
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
          {t.tutorials.title}
        </h2>
        <p className="text-slate-600 text-sm mt-1">
          {t.tutorials.subtitle}
        </p>

        {/* Tutorial Selector Tabs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-6">
          {filteredTutorials.map((tut) => {
            const Icon = getTutorialIcon(tut.icon);
            const isSelected = tut.id === activeTutorial.id;
            const title = language === 'en' ? tut.titleEn : tut.titleBn;
            const diff = language === 'en' ? tut.difficultyEn : tut.difficultyBn;
            const duration = language === 'en' ? tut.durationEn : tut.durationBn;

            return (
              <button
                key={tut.id}
                id={`tut-select-${tut.id}`}
                onClick={() => setActiveTutorialId(tut.id)}
                className={`p-4 rounded-xl text-left border transition-all duration-200 flex flex-col justify-between ${
                  isSelected
                    ? 'bg-blue-50/80 border-blue-500 shadow-xs ring-2 ring-blue-500/20'
                    : 'bg-slate-50 hover:bg-slate-100 border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div
                    className={`p-2 rounded-lg ${
                      isSelected ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex items-center space-x-2 text-xs font-semibold">
                    <span className="bg-white/80 px-2 py-0.5 rounded border border-slate-200 text-slate-600">
                      {duration}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded ${
                        tut.difficultyEn === 'Beginner'
                          ? 'bg-emerald-100 text-emerald-800'
                          : tut.difficultyEn === 'Intermediate'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-rose-100 text-rose-800'
                      }`}
                    >
                      {diff}
                    </span>
                  </div>
                </div>
                <h4 className="text-sm font-bold text-slate-900 line-clamp-2">{title}</h4>
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Step-by-Step Walkthrough Card */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs">
        {/* Progress Bar & Header */}
        <div className="border-b border-slate-100 pb-6 mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2.5 py-1 rounded-md border border-blue-200">
                {t.tutorials.stepOf} {stepIdx + 1} {t.tutorials.of} {currentSteps.length}
              </span>
              <h3 className="text-lg font-bold text-slate-900">
                {language === 'en' ? activeTutorial.titleEn : activeTutorial.titleBn}
              </h3>
            </div>
            <button
              onClick={() => handleStepChange(activeTutorial.id, 0)}
              className="inline-flex items-center text-xs text-slate-500 hover:text-slate-700 font-medium"
            >
              <RotateCcw className="w-3 h-3 mr-1" />
              <span>{language === 'en' ? 'Restart' : 'পুনরায় শুরু'}</span>
            </button>
          </div>

          {/* Progress Indicator */}
          <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
            <div
              className="bg-blue-600 h-2 transition-all duration-300 rounded-full"
              style={{
                width: `${((stepIdx + 1) / currentSteps.length) * 100}%`,
              }}
            />
          </div>
        </div>

        {/* Step Content */}
        <div className="space-y-6">
          <div className="flex items-start space-x-4">
            <span className="flex items-center justify-center w-8 h-8 rounded-xl bg-blue-600 text-white font-bold text-sm shrink-0 shadow-sm">
              {stepIdx + 1}
            </span>
            <div className="flex-1">
              <h4 className="text-lg font-bold text-slate-900 mb-2">{activeStep.title}</h4>
              <p className="text-slate-600 text-sm leading-relaxed">{activeStep.desc}</p>
            </div>
          </div>

          {/* Optional Code Block */}
          {activeStep.code && (
            <div className="bg-slate-900 text-slate-100 rounded-xl p-4 font-mono text-xs overflow-x-auto relative border border-slate-800 shadow-inner">
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800 text-slate-400">
                <span className="text-[11px] font-sans font-semibold uppercase">Terminal Command</span>
                <button
                  onClick={() => handleCopyCode(activeStep.code!, stepIdx)}
                  className="inline-flex items-center space-x-1 bg-slate-800 hover:bg-slate-700 text-slate-200 px-2.5 py-1 rounded text-[11px] font-sans transition-colors"
                >
                  {copiedIndex === stepIdx ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-400" />
                      <span className="text-emerald-400">{t.tutorials.copiedCode}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>{t.tutorials.copyCode}</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="text-emerald-400 leading-relaxed">{activeStep.code}</pre>
            </div>
          )}

          {/* Step Navigation Buttons */}
          <div className="flex items-center justify-between pt-6 border-t border-slate-100">
            <button
              id="tut-prev-step-btn"
              disabled={stepIdx === 0}
              onClick={() => handleStepChange(activeTutorial.id, stepIdx - 1)}
              className={`inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all ${
                stepIdx === 0
                  ? 'opacity-40 cursor-not-allowed bg-slate-50 text-slate-400 border-slate-200'
                  : 'bg-white text-slate-700 hover:bg-slate-50 border-slate-300'
              }`}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{t.tutorials.previousStep}</span>
            </button>

            {stepIdx < currentSteps.length - 1 ? (
              <button
                id="tut-next-step-btn"
                onClick={() => handleStepChange(activeTutorial.id, stepIdx + 1)}
                className="inline-flex items-center space-x-1.5 px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-blue-600 hover:bg-blue-700 text-white shadow-sm transition-all"
              >
                <span>{t.tutorials.nextStep}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <div className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-emerald-600 text-white shadow-sm">
                <CheckCircle2 className="w-4 h-4" />
                <span>{t.tutorials.completed}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
