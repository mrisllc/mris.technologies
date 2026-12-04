import React, { useState, useEffect, useRef } from 'react';
import { X, Send, CheckCircle2 } from 'lucide-react';
import { Language } from '../types';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentLang: Language;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({
  isOpen,
  onClose,
  currentLang
}) => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const submitTimerRef = useRef<number | null>(null);
  const closeTimerRef = useRef<number | null>(null);

  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    service: 'cloud',
    notes: ''
  });

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) {
      if (submitTimerRef.current) window.clearTimeout(submitTimerRef.current);
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
      setLoading(false);
      setSubmitted(false);
    }
  }, [isOpen]);

  useEffect(() => {
    return () => {
      if (submitTimerRef.current) window.clearTimeout(submitTimerRef.current);
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    };
  }, []);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    if (submitTimerRef.current) window.clearTimeout(submitTimerRef.current);
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    submitTimerRef.current = window.setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      closeTimerRef.current = window.setTimeout(() => {
        setSubmitted(false);
        onClose();
      }, 2000);
    }, 600);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={currentLang === 'en' ? 'Request Enterprise Proposal' : 'এন্টারপ্রাইজ প্রপোজাল অনুরোধ'}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#090B10]/85 backdrop-blur-sm"
    >
      <div className="relative w-full max-w-lg bg-[#11151E] border border-white/[0.12] rounded-xl p-6 sm:p-8 space-y-5 text-left text-white">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="font-display text-lg font-bold text-white">
              {currentLang === 'en' ? 'Request Enterprise Proposal' : 'এন্টারপ্রাইজ প্রপোজাল অনুরোধ'}
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              {currentLang === 'en'
                ? '30-Minute Solution Architecture Discovery Session'
                : '৩০ মিনিটের টেকনিক্যাল আর্কিটেকচার কনসালটেশন'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-white/[0.06]"
            aria-label={currentLang === 'en' ? 'Close' : 'বন্ধ করুন'}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="py-8 text-center space-y-3">
            <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
            <h4 className="text-lg font-bold text-white">
              {currentLang === 'en' ? 'Discovery Session Scheduled' : 'কনসালটেশন অনুরোধ গৃহীত হয়েছে'}
            </h4>
            <p className="text-xs text-slate-300">
              {currentLang === 'en'
                ? 'Our principal solution architect will email a calendar invitation within 4 hours.'
                : 'আমাদের সলিউশন আর্কিটেক্ট ৪ ঘণ্টার মধ্যে মিটিং ইনভাইটেশন পাঠাবেন।'}
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                {currentLang === 'en' ? 'Your Name' : 'আপনার নাম'} *
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#090B10] border border-white/[0.1] text-sm text-slate-100 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                  {currentLang === 'en' ? 'Corporate Email' : 'কর্পোরেট ইমেইল'} *
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#090B10] border border-white/[0.1] text-sm text-slate-100 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                  {currentLang === 'en' ? 'Company Name' : 'প্রতিষ্ঠানের নাম'}
                </label>
                <input
                  type="text"
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#090B10] border border-white/[0.1] text-sm text-slate-100 focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                {currentLang === 'en' ? 'Primary Focus' : 'সার্ভিসের ধরন'}
              </label>
              <select
                value={form.service}
                onChange={(e) => setForm({ ...form, service: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#090B10] border border-white/[0.1] text-sm text-slate-100 focus:outline-none focus:border-blue-500"
              >
                <option value="cloud">
                  {currentLang === 'en' ? 'Enterprise Cloud Architecture & DevOps' : 'এন্টারপ্রাইজ ক্লাউড আর্কিটেকচার ও ডেভঅপস'}
                </option>
                <option value="software">
                  {currentLang === 'en' ? 'Custom Enterprise Software' : 'কাস্টম এন্টারপ্রাইজ সফটওয়্যার'}
                </option>
                <option value="mobile">
                  {currentLang === 'en' ? 'Mobile Ecosystem (iOS & Android)' : 'মোবাইল ইকোসিস্টেম (আইওএস ও অ্যান্ড্রয়েড)'}
                </option>
                <option value="ai">
                  {currentLang === 'en' ? 'AI & Machine Learning' : 'এআই ও মেশিন লার্নিং'}
                </option>
                <option value="security">
                  {currentLang === 'en' ? 'Cybersecurity Audit' : 'সাইবার সিকিউরিটি অডিট'}
                </option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                {currentLang === 'en' ? 'Project Details' : 'প্রজেক্টের বিবরণ'}
              </label>
              <textarea
                rows={2}
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#090B10] border border-white/[0.1] text-sm text-slate-100 focus:outline-none focus:border-blue-500 resize-none"
              />
            </div>

            <div className="pt-2 flex justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg bg-[#090B10] hover:bg-white/[0.06] text-slate-300 text-xs font-medium border border-white/[0.08]"
              >
                {currentLang === 'en' ? 'Cancel' : 'বাতিল'}
              </button>
              <button
                type="submit"
                disabled={loading}
                className="px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
                <span>
                  {loading
                    ? currentLang === 'en'
                      ? 'Submitting...'
                      : 'পাঠানো হচ্ছে...'
                    : currentLang === 'en'
                    ? 'Submit Request'
                    : 'অনুরোধ পাঠান'}
                </span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
