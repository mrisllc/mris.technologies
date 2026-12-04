import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Send, 
  CheckCircle2, 
  Building2, 
  ShieldCheck 
} from 'lucide-react';
import { Language } from '../types';
import { translations } from '../translations';

interface ContactSectionProps {
  currentLang: Language;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ currentLang }) => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const t = translations[currentLang];

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'Enterprise Cloud Architecture',
    budget: '$10,000 - $25,000',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <section id="contact-section" className="py-20 bg-slate-900/40 text-white relative border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/80 border border-blue-500/30 text-blue-300 text-xs font-semibold uppercase tracking-wider">
            <Mail className="w-3.5 h-3.5" />
            <span>{t.contact.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-100">
            {t.contact.title}
          </h2>
          <p className="text-slate-400 text-base leading-relaxed">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Form (7 Cols) */}
          <div className="lg:col-span-7 bg-slate-950 border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl text-left">
            <h3 className="text-xl font-bold text-slate-100 mb-6">
              {t.contact.formTitle}
            </h3>

            {submitted ? (
              <div className="p-8 rounded-2xl bg-emerald-950/40 border border-emerald-500/50 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                <h4 className="text-xl font-bold text-emerald-200">
                  {t.contact.successTitle}
                </h4>
                <p className="text-sm text-slate-300 max-w-md mx-auto">
                  {t.contact.successDesc}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({
                      name: '',
                      email: '',
                      phone: '',
                      service: 'Enterprise Cloud Architecture',
                      budget: '$10,000 - $25,000',
                      message: ''
                    });
                  }}
                  className="mt-4 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 text-xs font-semibold border border-slate-700"
                >
                  {currentLang === 'en' ? 'Send Another Inquiry' : 'আরেকটি বার্তা পাঠান'}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
                      {t.contact.fullName} *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={t.contact.fullNamePlaceholder}
                      value={form.name}
                      onChange={e => setForm({ ...form, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-100 focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
                      {t.contact.email} *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder={t.contact.emailPlaceholder}
                      value={form.email}
                      onChange={e => setForm({ ...form, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-100 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
                      {t.contact.phone}
                    </label>
                    <input
                      type="tel"
                      placeholder={t.contact.phonePlaceholder}
                      value={form.phone}
                      onChange={e => setForm({ ...form, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-100 focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
                      {t.contact.serviceNeeded}
                    </label>
                    <select
                      value={form.service}
                      onChange={e => setForm({ ...form, service: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-100 focus:outline-none focus:border-blue-500"
                    >
                      <option value="Enterprise Cloud Architecture">Enterprise Cloud Architecture</option>
                      <option value="Custom Enterprise Software">Custom Enterprise Software</option>
                      <option value="Cross-Platform Mobile Apps">Cross-Platform Mobile Apps</option>
                      <option value="Enterprise AI & Automation">Enterprise AI & Automation</option>
                      <option value="Cybersecurity Audit">Cybersecurity Audit</option>
                      <option value="UI/UX Design Systems">UI/UX Design Systems</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
                    {t.contact.budgetRange}
                  </label>
                  <select
                    value={form.budget}
                    onChange={e => setForm({ ...form, budget: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-100 focus:outline-none focus:border-blue-500"
                  >
                    <option value="$5,000 - $10,000">$5,000 - $10,000 (Growth Pilot)</option>
                    <option value="$10,000 - $25,000">$10,000 - $25,000 (Full-Stack MVP)</option>
                    <option value="$25,000 - $50,000">$25,000 - $50,000 (Enterprise Solution)</option>
                    <option value="$50,000+">$50,000+ (Multi-Phase Transformation)</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
                    {t.contact.message} *
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder={t.contact.messagePlaceholder}
                    value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-100 focus:outline-none focus:border-blue-500 resize-none"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm shadow-lg shadow-blue-600/30 flex items-center justify-center gap-2 transition-all active:scale-95 disabled:opacity-50"
                  >
                    <Send className="w-4 h-4" />
                    <span>{loading ? t.contact.sendingBtn : t.contact.submitBtn}</span>
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Direct Info & Map Card (5 Cols) */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <div className="bg-slate-950 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
              <h3 className="text-lg font-bold text-slate-100">
                {t.contact.directContactTitle}
              </h3>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-blue-400 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="text-slate-200 block text-xs uppercase tracking-wider">
                      {t.contact.hqAddress}
                    </strong>
                    <span className="text-slate-400 text-xs sm:text-sm">
                      {t.contact.hqAddressVal}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-emerald-400 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="text-slate-200 block text-xs uppercase tracking-wider">
                      {t.contact.supportEmail}
                    </strong>
                    <span className="text-slate-400 text-xs sm:text-sm">
                      contact@nexoraenterprise.com
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-indigo-400 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="text-slate-200 block text-xs uppercase tracking-wider">
                      {currentLang === 'en' ? 'Direct Toll-Free Line' : 'টোল-ফ্রি ফোন নম্বর'}
                    </strong>
                    <span className="text-slate-400 text-xs sm:text-sm font-mono">
                      {t.contact.phoneVal}
                    </span>
                  </div>
                </div>
              </div>

              {/* SLA Guarantee Box */}
              <div className="p-4 rounded-xl bg-blue-950/40 border border-blue-900/60 flex items-center gap-3">
                <Clock className="w-5 h-5 text-blue-400 shrink-0" />
                <span className="text-xs text-blue-300 font-medium">
                  {t.contact.slaGuarantee}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
