import React, { useState } from 'react';
import { X, Send, CheckCircle2, PhoneCall, Calendar } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../translations';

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
  const t = translations[currentLang];

  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    service: 'Enterprise Cloud Architecture & DevOps',
    timeline: 'Within 1-2 Months',
    notes: ''
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        onClose();
      }, 2200);
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-slate-900 border border-slate-750 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-5 text-left text-white">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/30">
              <PhoneCall className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">
                {currentLang === 'en' ? 'Request Enterprise Proposal' : 'এন্টারপ্রাইজ প্রপোজাল অনুরোধ'}
              </h3>
              <p className="text-xs text-slate-400">
                {currentLang === 'en' ? '30-Min Solution Architecture Discovery Session' : '৩০ মিনিটের টেকনিক্যাল আর্কিটেকচার কনসালটেশন'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="py-8 text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
            <h4 className="text-lg font-bold text-emerald-200">
              {currentLang === 'en' ? 'Discovery Session Booked!' : 'কনসালটেশন অনুরোধ সফল হয়েছে!'}
            </h4>
            <p className="text-xs text-slate-300">
              {currentLang === 'en'
                ? 'Our solution architect will email you a calendar invitation within 4 hours.'
                : 'আমাদের সলিউশন আর্কিটেক্ট ৪ ঘণ্টার মধ্যে মিটিং ইনভাইটেশন পাঠাবেন।'}
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
                {currentLang === 'en' ? 'Your Name' : 'আপনার নাম'} *
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-slate-100 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
                  {currentLang === 'en' ? 'Corporate Email' : 'কর্পোরেট ইমেইল'} *
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-slate-100 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
                  {currentLang === 'en' ? 'Company Name' : 'প্রতিষ্ঠানের নাম'}
                </label>
                <input
                  type="text"
                  value={form.company}
                  onChange={e => setForm({ ...form, company: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-slate-100 focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
                {currentLang === 'en' ? 'Primary Focus' : 'সার্ভিসের ধরন'}
              </label>
              <select
                value={form.service}
                onChange={e => setForm({ ...form, service: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-slate-100 focus:outline-none focus:border-blue-500"
              >
                <option value="Enterprise Cloud Architecture & DevOps">Enterprise Cloud Architecture & DevOps</option>
                <option value="Custom Enterprise Software">Custom Enterprise Software</option>
                <option value="Mobile Ecosystem (iOS & Android)">Mobile Ecosystem (iOS & Android)</option>
                <option value="AI & Machine Learning">AI & Machine Learning</option>
                <option value="Cybersecurity Audit">Cybersecurity Audit</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
                {currentLang === 'en' ? 'Project Details / Special Requirements' : 'প্রজেক্টের বিবরণ'}
              </label>
              <textarea
                rows={2}
                value={form.notes}
                onChange={e => setForm({ ...form, notes: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm text-slate-100 focus:outline-none focus:border-blue-500 resize-none"
              />
            </div>

            <div className="pt-2 flex justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium"
              >
                {currentLang === 'en' ? 'Cancel' : 'বাতিল'}
              </button>
              <button
                type="submit"
                disabled={loading}
                className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md shadow-blue-600/30 flex items-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{loading ? 'Processing...' : (currentLang === 'en' ? 'Submit Request' : 'অনুরোধ পাঠান')}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
