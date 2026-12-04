import React, { useState } from 'react';
import { 
  GraduationCap, 
  MapPin, 
  Clock, 
  DollarSign, 
  ArrowRight, 
  CheckCircle2, 
  X, 
  Send,
  Briefcase
} from 'lucide-react';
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
  const t = translations[currentLang];

  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [applicantUrl, setApplicantUrl] = useState('');
  const [coverNote, setCoverNote] = useState('');

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAppliedSuccess(true);
    setTimeout(() => {
      setAppliedSuccess(false);
      setApplyingJob(null);
      setApplicantName('');
      setApplicantEmail('');
      setApplicantUrl('');
      setCoverNote('');
    }, 2500);
  };

  return (
    <section id="careers-section" className="py-20 bg-slate-900/60 text-white relative border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/80 border border-blue-500/30 text-blue-300 text-xs font-semibold uppercase tracking-wider">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>{t.careers.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-100">
            {t.careers.title}
          </h2>
          <p className="text-slate-400 text-base leading-relaxed">
            {t.careers.subtitle}
          </p>
        </div>

        {/* Job Openings List */}
        <div className="space-y-6 max-w-4xl mx-auto">
          {jobOpeningsData.map((job) => {
            const title = currentLang === 'en' ? job.titleEn : job.titleBn;
            const department = currentLang === 'en' ? job.departmentEn : job.departmentBn;
            const location = currentLang === 'en' ? job.locationEn : job.locationBn;
            const type = currentLang === 'en' ? job.typeEn : job.typeBn;
            const experience = currentLang === 'en' ? job.experienceEn : job.experienceBn;
            const salary = currentLang === 'en' ? job.salaryEn : job.salaryBn;
            const description = currentLang === 'en' ? job.descriptionEn : job.descriptionBn;

            return (
              <div
                key={job.id}
                id={`job-card-${job.id}`}
                className="rounded-2xl bg-slate-950/90 border border-slate-800 hover:border-slate-700 p-6 sm:p-8 text-left transition-all hover:shadow-xl hover:shadow-blue-950/20 flex flex-col md:flex-row md:items-center justify-between gap-6"
              >
                <div className="space-y-3 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-blue-500/20 text-blue-400 border border-blue-500/30">
                      {department}
                    </span>
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-400">
                      {type}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-100">
                    {title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                    {description}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 pt-2">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-500" />
                      <span>{location}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Briefcase className="w-3.5 h-3.5 text-slate-500" />
                      <span>{experience}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-emerald-400 font-mono font-medium">
                      <DollarSign className="w-3.5 h-3.5" />
                      <span>{salary}</span>
                    </div>
                  </div>
                </div>

                <div className="flex sm:flex-col gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setSelectedJob(job)}
                    className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs font-semibold border border-slate-800 transition-all text-center"
                  >
                    {t.careers.viewDetails}
                  </button>
                  <button
                    type="button"
                    onClick={() => setApplyingJob(job)}
                    className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md shadow-blue-600/30 transition-all text-center"
                  >
                    {t.careers.applyNow}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* View Job Requirements Modal */}
      {selectedJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-slate-900 border border-slate-750 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6 text-left">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-xs text-blue-400 font-mono">
                  {currentLang === 'en' ? selectedJob.departmentEn : selectedJob.departmentBn}
                </span>
                <h3 className="text-xl font-bold text-white mt-1">
                  {currentLang === 'en' ? selectedJob.titleEn : selectedJob.titleBn}
                </h3>
                <p className="text-xs text-emerald-400 font-mono mt-0.5">
                  {currentLang === 'en' ? selectedJob.salaryEn : selectedJob.salaryBn}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedJob(null)}
                className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                {t.careers.requirements}
              </h4>
              <div className="space-y-2">
                {(currentLang === 'en' ? selectedJob.requirementsEn : selectedJob.requirementsBn).map((req, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 bg-slate-950/50 p-2.5 rounded-lg border border-slate-800">
                    <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                    <span>{req}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                {t.careers.benefits}
              </h4>
              <div className="space-y-2">
                {(currentLang === 'en' ? selectedJob.benefitsEn : selectedJob.benefitsBn).map((ben, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    <span>{ben}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setSelectedJob(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium"
              >
                {currentLang === 'en' ? 'Close' : 'বন্ধ করুন'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setApplyingJob(selectedJob);
                  setSelectedJob(null);
                }}
                className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md shadow-blue-600/30"
              >
                {t.careers.applyNow}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Submit Application Form Modal */}
      {applyingJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative w-full max-w-lg bg-slate-900 border border-slate-750 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-5 text-left">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-bold text-white">
                  {t.careers.modalApplyTitle}
                </h3>
                <p className="text-xs text-blue-400 font-medium">
                  {currentLang === 'en' ? applyingJob.titleEn : applyingJob.titleBn}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setApplyingJob(null)}
                className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {appliedSuccess ? (
              <div className="p-6 rounded-xl bg-emerald-950/50 border border-emerald-500/40 text-center space-y-2">
                <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
                <p className="text-sm font-semibold text-emerald-200">
                  {t.careers.applicationSuccess}
                </p>
              </div>
            ) : (
              <form onSubmit={handleApplySubmit} className="space-y-4">
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
                    {t.careers.yourName} *
                  </label>
                  <input
                    type="text"
                    required
                    value={applicantName}
                    onChange={(e) => setApplicantName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-slate-100 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
                    {t.careers.yourEmail} *
                  </label>
                  <input
                    type="email"
                    required
                    value={applicantEmail}
                    onChange={(e) => setApplicantEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-slate-100 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
                    {t.careers.yourPortfolio} *
                  </label>
                  <input
                    type="url"
                    required
                    placeholder="https://linkedin.com/in/..."
                    value={applicantUrl}
                    onChange={(e) => setApplicantUrl(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-slate-100 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
                    {t.careers.coverLetter}
                  </label>
                  <textarea
                    rows={3}
                    value={coverNote}
                    onChange={(e) => setCoverNote(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-slate-100 focus:outline-none focus:border-blue-500 resize-none"
                  />
                </div>

                <div className="pt-2 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setApplyingJob(null)}
                    className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium"
                  >
                    {currentLang === 'en' ? 'Cancel' : 'বাতিল'}
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md shadow-blue-600/30 flex items-center gap-1.5"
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
