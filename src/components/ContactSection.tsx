import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../translations';

interface ContactSectionProps {
  currentLang: Language;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ currentLang }) => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const t = translations[currentLang];

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'cloud',
    budget: '10k-25k',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.email.includes('@') || !form.name.trim() || !form.message.trim()) {
      setErrorMsg(
        currentLang === 'en'
          ? 'Please provide a valid name, corporate email, and project summary.'
          : 'অনুগ্রহ করে সঠিক নাম, কর্পোরেট ইমেইল এবং প্রজেক্টের বিবরণ দিন।'
      );
      return;
    }
    setErrorMsg('');
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 600);
  };

  return (
    <section id="contact-section" className="py-20 bg-[#090B10] text-slate-100 border-b border-white/[0.08]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-3 mb-12 text-left">
          <p className="text-xs font-medium text-blue-400">{t.contact.badge}</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            {t.contact.title}
          </h2>
          <p className="text-slate-400 text-base leading-relaxed">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Inquiry Form */}
          <div className="lg:col-span-7 bg-[#11151E] border border-white/[0.08] rounded-xl p-6 sm:p-8 text-left">
            <h3 className="font-display text-xl font-bold text-white mb-6">
              {t.contact.formTitle}
            </h3>

            {submitted ? (
              <div className="p-8 rounded-lg bg-[#090B10] border border-emerald-500/40 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
                <h4 className="text-lg font-bold text-white">{t.contact.successTitle}</h4>
                <p className="text-sm text-slate-300 max-w-md mx-auto">{t.contact.successDesc}</p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({
                      name: '',
                      email: '',
                      phone: '',
                      service: 'cloud',
                      budget: '10k-25k',
                      message: ''
                    });
                  }}
                  className="mt-4 px-5 py-2 rounded-lg bg-[#11151E] hover:bg-white/[0.06] text-slate-200 text-xs font-semibold border border-white/[0.08]"
                >
                  {currentLang === 'en' ? 'Send Another Inquiry' : 'আরেকটি বার্তা পাঠান'}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {errorMsg && (
                  <p className="p-3 rounded-lg bg-red-950/50 border border-red-500/40 text-xs text-red-200">
                    {errorMsg}
                  </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                      {t.contact.fullName} *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={t.contact.fullNamePlaceholder}
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#090B10] border border-white/[0.1] text-sm text-slate-100 focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                      {t.contact.email} *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder={t.contact.emailPlaceholder}
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#090B10] border border-white/[0.1] text-sm text-slate-100 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                      {t.contact.phone}
                    </label>
                    <input
                      type="tel"
                      placeholder={t.contact.phonePlaceholder}
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#090B10] border border-white/[0.1] text-sm text-slate-100 focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                      {t.contact.serviceNeeded}
                    </label>
                    <select
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#090B10] border border-white/[0.1] text-sm text-slate-100 focus:outline-none focus:border-blue-500"
                    >
                      <option value="cloud">
                        {currentLang === 'en' ? 'Enterprise Cloud Architecture' : 'এন্টারপ্রাইজ ক্লাউড আর্কিটেকচার'}
                      </option>
                      <option value="software">
                        {currentLang === 'en' ? 'Custom Enterprise Software' : 'কাস্টম এন্টারপ্রাইজ সফটওয়্যার'}
                      </option>
                      <option value="mobile">
                        {currentLang === 'en' ? 'Cross-Platform Mobile Apps' : 'ক্রস-প্ল্যাটফর্ম মোবাইল অ্যাপস'}
                      </option>
                      <option value="ai">
                        {currentLang === 'en' ? 'Enterprise AI & Automation' : 'এন্টারপ্রাইজ এআই ও অটোমেশন'}
                      </option>
                      <option value="security">
                        {currentLang === 'en' ? 'Cybersecurity Audit' : 'সাইবার সিকিউরিটি অডিট'}
                      </option>
                      <option value="design">
                        {currentLang === 'en' ? 'UI/UX Design Systems' : 'ইউআই/ইউএক্স ডিজাইন সিস্টেম'}
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                    {t.contact.budgetRange}
                  </label>
                  <select
                    value={form.budget}
                    onChange={(e) => setForm({ ...form, budget: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#090B10] border border-white/[0.1] text-sm text-slate-100 focus:outline-none focus:border-blue-500"
                  >
                    <option value="5k-10k">
                      {currentLang === 'en' ? '$5,000 - $10,000 (Growth Pilot)' : '$৫,০০০ - $১০,০০০ (গ্রোথ পাইলট)'}
                    </option>
                    <option value="10k-25k">
                      {currentLang === 'en' ? '$10,000 - $25,000 (Full-Stack Delivery)' : '$১০,০০০ - $২৫,০০০ (ফুল-স্ট্যাক ডেলিভারি)'}
                    </option>
                    <option value="25k-50k">
                      {currentLang === 'en' ? '$25,000 - $50,000 (Enterprise Solution)' : '$২৫,০০০ - $৫০,০০০ (এন্টারপ্রাইজ সলিউশন)'}
                    </option>
                    <option value="50k+">
                      {currentLang === 'en' ? '$50,000+ (Multi-Phase Program)' : '$৫০,০০০+ (দীর্ঘমেয়াদী প্রোগ্রাম)'}
                    </option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                    {t.contact.message} *
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder={t.contact.messagePlaceholder}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#090B10] border border-white/[0.1] text-sm text-slate-100 focus:outline-none focus:border-blue-500 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 px-4 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                  <span>{loading ? t.contact.sendingBtn : t.contact.submitBtn}</span>
                </button>
              </form>
            )}
          </div>

          {/* Direct Channels */}
          <div className="lg:col-span-5 bg-[#11151E] border border-white/[0.08] rounded-xl p-6 sm:p-8 space-y-6 text-left">
            <h3 className="font-display text-lg font-bold text-white">
              {t.contact.directContactTitle}
            </h3>

            <div className="space-y-5 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-1" />
                <div>
                  <strong className="text-slate-200 block text-xs font-semibold">
                    {t.contact.hqAddress}
                  </strong>
                  <span className="text-slate-400 text-xs sm:text-sm">
                    {t.contact.hqAddressVal}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-blue-400 shrink-0 mt-1" />
                <div>
                  <strong className="text-slate-200 block text-xs font-semibold">
                    {t.contact.supportEmail}
                  </strong>
                  <span className="text-slate-400 text-xs sm:text-sm font-mono">
                    contact@mristechnologies.com
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-blue-400 shrink-0 mt-1" />
                <div>
                  <strong className="text-slate-200 block text-xs font-semibold">
                    {currentLang === 'en' ? 'Direct Enterprise Line' : 'সরাসরি এন্টারপ্রাইজ লাইন'}
                  </strong>
                  <span className="text-slate-400 text-xs sm:text-sm font-mono tabular-nums">
                    {t.contact.phoneVal}
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/[0.08] flex items-center gap-2.5 text-xs text-slate-300">
              <Clock className="w-4 h-4 text-blue-400 shrink-0" />
              <span>{t.contact.slaGuarantee}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
