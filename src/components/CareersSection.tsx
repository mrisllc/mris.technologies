import React, { useState, useEffect, useRef } from 'react';
import { MapPin, DollarSign, CheckCircle2, X, Send, Briefcase } from 'lucide-react';
import { Language, JobOpening } from '../types';
import { translations } from '../translations';
import { jobOpeningsData } from '../data';

interface CareersSectionProps {
  currentLang: Language;
}

export const CareersSection: React.FC<CareersSectionProps> = ({ currentLang }) => {
  const [selectedJob, setSelectedJob] = useState<JobOpening | null>(null);
  const [applyingJob, setApplyingJob] = useState<JobOpening | null>(null);
  const [appliedSuccess, setAppliedSuccess] = useState(false);
  const timerRef = useRef<number | null>(null);
  const t = translations[currentLang];

  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [applicantUrl, setApplicantUrl] = useState('');
  const [coverNote, setCoverNote] = useState('');

  useEffect(() => {
    if (!selectedJob && !applyingJob) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (applyingJob) {
          setApplyingJob(null);
          setAppliedSuccess(false);
        } else {
          setSelectedJob(null);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedJob, applyingJob]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAppliedSuccess(true);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setAppliedSuccess(false);
      setApplyingJob(null);
      setApplicantName('');
      setApplicantEmail('');
      setApplicantUrl('');
      setCoverNote('');
    }, 2500);
  };

  return (
    <section id="careers-section" className="py-20 bg-[#090B10] text-slate-100 border-b border-white/[0.08]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-3 mb-12 text-left">
          <p className="text-xs font-medium text-blue-400">{t.careers.badge}</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            {t.careers.title}
          </h2>
          <p className="text-slate-400 text-base leading-relaxed">
            {t.careers.subtitle}
          </p>
        </div>

        <div className="space-y-4">
          {jobOpeningsData.map((job) => {
            const title = currentLang === 'en' ? job.titleEn : job.titleBn;
            const department = currentLang === 'en' ? job.departmentEn : job.departmentBn;
            const location = currentLang === 'en' ? job.locationEn : job.locationBn;
            const type = currentLang === 'en' ? job.typeEn : job.typeBn;
            const experience = currentLang === 'en' ? job.experienceEn : job.experienceBn;
            const salary = currentLang === 'en' ? job.salaryEn : job.salaryBn;
            const description = currentLang === 'en' ? job.descriptionEn : job.descriptionBn;

            return (
              <article
                key={job.id}
                id={`job-card-${job.id}`}
                className="rounded-xl bg-[#11151E] border border-white/[0.08] hover:border-white/[0.16] p-6 sm:p-7 text-left transition-colors flex flex-col md:flex-row md:items-center justify-between gap-6"
              >
                <div className="space-y-2.5 flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-400">
                    <span className="text-blue-400">{department}</span>
                    <span aria-hidden="true">·</span>
                    <span>{type}</span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-white">
                    {title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-3xl">
                    {description}
                  </p>

                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-400 pt-2">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-500" />
                      <span>{location}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Briefcase className="w-3.5 h-3.5 text-slate-500" />
                      <span>{experience}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-emerald-400 font-mono tabular-nums font-medium">
                      <DollarSign className="w-3.5 h-3.5" />
                      <span>{salary}</span>
                    </div>
                  </div>
                </div>

                <div className="flex sm:flex-row md:flex-col gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setSelectedJob(job)}
                    className="px-4 py-2 rounded-lg bg-[#090B10] hover:bg-white/[0.06] text-slate-300 text-xs font-medium border border-white/[0.08] whitespace-nowrap shrink-0 transition-colors"
                  >
                    {t.careers.viewDetails}
                  </button>
                  <button
                    type="button"
                    onClick={() => setApplyingJob(job)}
                    className="px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold whitespace-nowrap shrink-0 transition-colors"
                  >
                    {t.careers.applyNow}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Job Requirements Modal */}
      {selectedJob && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={currentLang === 'en' ? selectedJob.titleEn : selectedJob.titleBn}
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedJob(null);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#090B10]/85 backdrop-blur-sm"
        >
          <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#11151E] border border-white/[0.12] rounded-xl p-6 sm:p-8 space-y-6 text-left">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-mono text-blue-400">
                  {currentLang === 'en' ? selectedJob.departmentEn : selectedJob.departmentBn}
                </p>
                <h3 className="font-display text-xl font-bold text-white mt-1">
                  {currentLang === 'en' ? selectedJob.titleEn : selectedJob.titleBn}
                </h3>
                <p className="text-xs text-emerald-400 font-mono tabular-nums mt-0.5">
                  {currentLang === 'en' ? selectedJob.salaryEn : selectedJob.salaryBn}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedJob(null)}
                className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-white/[0.06]"
                aria-label={currentLang === 'en' ? 'Close' : 'বন্ধ করুন'}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-slate-400 mb-3">
                {t.careers.requirements}
              </h4>
              <div className="space-y-2">
                {(currentLang === 'en' ? selectedJob.requirementsEn : selectedJob.requirementsBn).map((req, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200 p-3 rounded-lg bg-[#090B10] border border-white/[0.06]">
                    <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                    <span>{req}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-slate-400 mb-3">
                {t.careers.benefits}
              </h4>
              <div className="space-y-2">
                {(currentLang === 'en' ? selectedJob.benefitsEn : selectedJob.benefitsBn).map((ben, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>{ben}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between">
              <button
                type="button"
                onClick={() => setSelectedJob(null)}
                className="px-4 py-2 rounded-lg bg-[#090B10] hover:bg-white/[0.06] text-slate-300 text-xs font-medium border border-white/[0.08]"
              >
                {currentLang === 'en' ? 'Close' : 'বন্ধ করুন'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setApplyingJob(selectedJob);
                  setSelectedJob(null);
                }}
                className="px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors"
              >
                {t.careers.applyNow}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Application Modal */}
      {applyingJob && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t.careers.modalApplyTitle}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setApplyingJob(null);
              setAppliedSuccess(false);
            }
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#090B10]/85 backdrop-blur-sm"
        >
          <div className="relative w-full max-w-lg bg-[#11151E] border border-white/[0.12] rounded-xl p-6 sm:p-8 space-y-5 text-left">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-display text-lg font-bold text-white">
                  {t.careers.modalApplyTitle}
                </h3>
                <p className="text-xs text-blue-400 font-medium mt-0.5">
                  {currentLang === 'en' ? applyingJob.titleEn : applyingJob.titleBn}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setApplyingJob(null)}
                className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-white/[0.06]"
                aria-label={currentLang === 'en' ? 'Cancel' : 'বাতিল'}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {appliedSuccess ? (
              <div className="p-6 rounded-lg bg-[#090B10] border border-emerald-500/40 text-center space-y-2">
                <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
                <p className="text-sm font-semibold text-emerald-200">
                  {t.careers.applicationSuccess}
                </p>
              </div>
            ) : (
              <form onSubmit={handleApplySubmit} className="space-y-4">
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                    {t.careers.yourName} *
                  </label>
                  <input
                    type="text"
                    required
                    value={applicantName}
                    onChange={(e) => setApplicantName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#090B10] border border-white/[0.1] text-sm text-slate-100 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                    {t.careers.yourEmail} *
                  </label>
                  <input
                    type="email"
                    required
                    value={applicantEmail}
                    onChange={(e) => setApplicantEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#090B10] border border-white/[0.1] text-sm text-slate-100 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                    {t.careers.yourPortfolio} *
                  </label>
                  <input
                    type="url"
                    required
                    placeholder="https://linkedin.com/in/..."
                    value={applicantUrl}
                    onChange={(e) => setApplicantUrl(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#090B10] border border-white/[0.1] text-sm text-slate-100 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                    {t.careers.coverLetter}
                  </label>
                  <textarea
                    rows={3}
                    value={coverNote}
                    onChange={(e) => setCoverNote(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#090B10] border border-white/[0.1] text-sm text-slate-100 focus:outline-none focus:border-blue-500 resize-none"
                  />
                </div>

                <div className="pt-2 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setApplyingJob(null)}
                    className="px-4 py-2 rounded-lg bg-[#090B10] hover:bg-white/[0.06] text-slate-300 text-xs font-medium border border-white/[0.08]"
                  >
                    {currentLang === 'en' ? 'Cancel' : 'বাতিল'}
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{t.careers.submitApplication}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
