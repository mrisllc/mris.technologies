import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
  ChevronDown,
  ChevronUp,
  Send,
  CheckCircle2,
  Clock,
  AlertCircle
} from 'lucide-react';
import { Language, ProblemTicket } from '../types';
import { translations } from '../translations';
import { faqItems, tutorialsData, initialTickets } from '../data';
import { PWAInstallButton } from './PWAInstallBar';

interface SupportHubSectionProps {
  currentLang: Language;
}

export const SupportHubSection: React.FC<SupportHubSectionProps> = ({ currentLang }) => {
  const [activeSubTab, setActiveSubTab] = useState<'faq' | 'tutorials' | 'ticket'>('faq');
  const [searchQuery, setSearchQuery] = useState('');
  const [openFaq, setOpenFaq] = useState<string | null>('faq-1');
  const [tickets, setTickets] = useState<ProblemTicket[]>(initialTickets);
  const [ticketSuccess, setTicketSuccess] = useState(false);
  const timerRef = useRef<number | null>(null);
  const t = translations[currentLang];

  const [ticketSubject, setTicketSubject] = useState('');
  const [ticketPriority, setTicketPriority] = useState<'low' | 'medium' | 'high' | 'urgent'>('medium');
  const [ticketDesc, setTicketDesc] = useState('');
  const [ticketEmail, setTicketEmail] = useState('');

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleTicketSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newT: ProblemTicket = {
      id: `TICK-${Math.floor(1000 + Math.random() * 9000)}`,
      subject: ticketSubject,
      category: currentLang === 'en' ? 'Technical Architecture' : 'টেকনিক্যাল আর্কিটেকচার',
      priority: ticketPriority,
      description: ticketDesc,
      email: ticketEmail,
      status: 'open',
      createdAt: new Date().toISOString().slice(0, 16).replace('T', ' ')
    };
    setTickets([newT, ...tickets]);
    setTicketSuccess(true);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setTicketSuccess(false);
      setTicketSubject('');
      setTicketDesc('');
      setTicketEmail('');
    }, 2500);
  };

  const getPriorityLabel = (priority: ProblemTicket['priority']) => {
    const labels = {
      low: currentLang === 'en' ? 'Low SLA' : 'কম অগ্রাধিকার',
      medium: currentLang === 'en' ? 'Medium (4h SLA)' : 'মাঝারি (৪ ঘণ্টা)',
      high: currentLang === 'en' ? 'High (1h SLA)' : 'উচ্চ (১ ঘণ্টা)',
      urgent: currentLang === 'en' ? 'Urgent (15m SLA)' : 'জরুরি (১৫ মিনিট)'
    };
    return labels[priority];
  };

  const getStatusMeta = (status: ProblemTicket['status']) => {
    if (status === 'resolved') {
      return {
        label: currentLang === 'en' ? 'Resolved' : 'সমাধানকৃত',
        textClass: 'text-emerald-400',
        Icon: CheckCircle2
      };
    }
    if (status === 'investigating') {
      return {
        label: currentLang === 'en' ? 'Investigating' : 'পর্যালোচনাধীন',
        textClass: 'text-amber-400',
        Icon: Clock
      };
    }
    return {
      label: currentLang === 'en' ? 'Open' : 'সক্রিয়',
      textClass: 'text-blue-400',
      Icon: AlertCircle
    };
  };

  const filteredFaqs = faqItems.filter((f) => {
    const q = currentLang === 'en' ? f.questionEn : f.questionBn;
    const a = currentLang === 'en' ? f.answerEn : f.answerBn;
    return (
      q.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  return (
    <section id="support-section" className="py-20 bg-[#090B10] text-slate-100 border-b border-white/[0.08]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-3 mb-12 text-left">
          <p className="text-xs font-medium text-blue-400">{t.supportHub.badge}</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            {t.supportHub.title}
          </h2>
          <p className="text-slate-400 text-base leading-relaxed">
            {t.supportHub.subtitle}
          </p>
        </div>

        {/* Progressive Web App Install Banner */}
        <div className="mb-12 p-6 sm:p-8 rounded-xl bg-[#11151E] border border-white/[0.08] flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-left">
          <div className="space-y-1.5">
            <p className="text-xs font-mono text-emerald-400">
              {currentLang === 'en' ? 'Cross-Platform App · W3C PWA' : 'ক্রস-প্ল্যাটফর্ম অ্যাপ · আন্তর্জাতিক PWA মান'}
            </p>
            <h3 className="font-display text-xl font-bold text-white">
              {currentLang === 'en'
                ? 'Install MRIS Technologies as an App'
                : 'অ্যাপ হিসেবে এমআরআইএস টেকনোলজিস ইনস্টল করুন'}
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 max-w-xl">
              {currentLang === 'en'
                ? 'Install MRIS Technologies directly onto your desktop or mobile home screen with offline caching and instant launch.'
                : 'অফলাইন সুবিধাসহ সরাসরি ডেস্কটপ বা মোবাইলের হোম স্ক্রিনে অ্যাপ হিসেবে ইনস্টল করে দ্রুত ব্যবহার করুন।'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <PWAInstallButton currentLang={currentLang} />
          </div>
        </div>

        {/* Segmented Sub Navigation */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#11151E] border border-white/[0.08] w-fit max-w-full mb-8">
          <button
            type="button"
            onClick={() => setActiveSubTab('faq')}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap transition-colors ${
              activeSubTab === 'faq' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            {currentLang === 'en' ? 'FAQs' : 'প্রশ্নোত্তর'}
          </button>
          <button
            type="button"
            onClick={() => setActiveSubTab('tutorials')}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap transition-colors ${
              activeSubTab === 'tutorials' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            {currentLang === 'en' ? 'Guides & Tutorials' : 'গাইড ও টিউটোরিয়াল'}
          </button>
          <button
            type="button"
            onClick={() => setActiveSubTab('ticket')}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap transition-colors ${
              activeSubTab === 'ticket' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            {currentLang === 'en' ? 'Submit Support Ticket' : 'সমস্যার টিকিট জমা দিন'}
          </button>
        </div>

        {/* Tab 1: FAQs */}
        {activeSubTab === 'faq' && (
          <div className="max-w-3xl space-y-4 text-left">
            <div className="relative mb-6">
              <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
              <input
                type="text"
                placeholder={currentLang === 'en' ? 'Search enterprise FAQs...' : 'প্রশ্ন বা কিওয়ার্ড দিয়ে খুঁজুন...'}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-[#11151E] border border-white/[0.1] text-sm text-slate-100 focus:outline-none focus:border-blue-500"
              />
            </div>

            {filteredFaqs.length === 0 ? (
              <p className="text-sm text-slate-400 py-6">
                {currentLang === 'en'
                  ? 'No matching articles found for your search query.'
                  : 'আপনার অনুসন্ধানের সাথে মিলে এমন কোনো তথ্য পাওয়া যায়নি।'}
              </p>
            ) : (
              filteredFaqs.map((faq) => {
                const isOpen = openFaq === faq.id;
                const q = currentLang === 'en' ? faq.questionEn : faq.questionBn;
                const a = currentLang === 'en' ? faq.answerEn : faq.answerBn;

                return (
                  <div
                    key={faq.id}
                    className="rounded-xl bg-[#11151E] border border-white/[0.08] overflow-hidden"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                      className="w-full p-5 flex items-center justify-between gap-4 text-left font-semibold text-sm sm:text-base text-white hover:text-blue-400 transition-colors"
                    >
                      <span>{q}</span>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-blue-400 shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
                      )}
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-white/[0.06] pt-3">
                        {a}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        )}

        {/* Tab 2: Tutorials */}
        {activeSubTab === 'tutorials' && (
          <div className="max-w-4xl space-y-6 text-left">
            {tutorialsData.map((tut) => {
              const title = currentLang === 'en' ? tut.titleEn : tut.titleBn;
              const desc = currentLang === 'en' ? tut.descriptionEn : tut.descriptionBn;
              const steps = currentLang === 'en' ? tut.stepsEn : tut.stepsBn;

              return (
                <div key={tut.id} className="p-6 sm:p-8 rounded-xl bg-[#11151E] border border-white/[0.08] space-y-4">
                  <p className="text-xs font-mono text-blue-400">
                    {tut.category} · {currentLang === 'en' ? tut.durationEn : tut.durationBn}
                  </p>
                  <h3 className="font-display text-xl font-bold text-white">{title}</h3>
                  <p className="text-xs sm:text-sm text-slate-400">{desc}</p>
                  <div className="space-y-2.5 pt-2">
                    {steps.map((st, idx) => (
                      <div key={idx} className="p-3.5 rounded-lg bg-[#090B10] border border-white/[0.06] flex items-start gap-3">
                        <span className="font-mono text-xs font-bold text-blue-400 tabular-nums mt-0.5">
                          {String(idx + 1).padStart(2, '0')}.
                        </span>
                        <div>
                          <strong className="text-xs sm:text-sm text-white block">{st.title}</strong>
                          <span className="text-xs text-slate-400">{st.desc}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Tab 3: Problem Ticket */}
        {activeSubTab === 'ticket' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start text-left">
            <div className="lg:col-span-6 bg-[#11151E] border border-white/[0.08] rounded-xl p-6 sm:p-8 space-y-5">
              <h3 className="font-display text-xl font-bold text-white">
                {currentLang === 'en' ? 'Open Enterprise Support Ticket' : 'সাপোর্ট টিকিট খুলুন'}
              </h3>

              {ticketSuccess ? (
                <div className="p-6 rounded-lg bg-[#090B10] border border-emerald-500/40 text-center space-y-2">
                  <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
                  <p className="text-sm font-bold text-white">
                    {currentLang === 'en' ? 'Ticket created successfully' : 'টিকিটটি সফলভাবে তৈরি হয়েছে'}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleTicketSubmit} className="space-y-4">
                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                      {currentLang === 'en' ? 'Subject' : 'বিষয়'} *
                    </label>
                    <input
                      type="text"
                      required
                      value={ticketSubject}
                      onChange={(e) => setTicketSubject(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#090B10] border border-white/[0.1] text-sm text-slate-100 focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                        {currentLang === 'en' ? 'Priority' : 'অগ্রাধিকার'}
                      </label>
                      <select
                        value={ticketPriority}
                        onChange={(e) => setTicketPriority(e.target.value as 'low' | 'medium' | 'high' | 'urgent')}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#090B10] border border-white/[0.1] text-sm text-slate-100 focus:outline-none focus:border-blue-500"
                      >
                        <option value="low">
                          {currentLang === 'en' ? 'Low (Standard SLA)' : 'কম (স্ট্যান্ডার্ড এসএলএ)'}
                        </option>
                        <option value="medium">
                          {currentLang === 'en' ? 'Medium (4h SLA)' : 'মাঝারি (৪ ঘণ্টা এসএলএ)'}
                        </option>
                        <option value="high">
                          {currentLang === 'en' ? 'High (1h SLA)' : 'উচ্চ (১ ঘণ্টা এসএলএ)'}
                        </option>
                        <option value="urgent">
                          {currentLang === 'en' ? 'Urgent (15m SLA)' : 'জরুরি (১৫ মিনিট এসএলএ)'}
                        </option>
                      </select>
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                        {currentLang === 'en' ? 'Notification Email' : 'ইমেইল'} *
                      </label>
                      <input
                        type="email"
                        required
                        value={ticketEmail}
                        onChange={(e) => setTicketEmail(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#090B10] border border-white/[0.1] text-sm text-slate-100 focus:outline-none focus:border-blue-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                      {currentLang === 'en' ? 'Problem Details' : 'সমস্যার বিবরণ'} *
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={ticketDesc}
                      onChange={(e) => setTicketDesc(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#090B10] border border-white/[0.1] text-sm text-slate-100 focus:outline-none focus:border-blue-500 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 px-4 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{currentLang === 'en' ? 'Submit Ticket' : 'টিকিট জমা দিন'}</span>
                  </button>
                </form>
              )}
            </div>

            <div className="lg:col-span-6 bg-[#11151E] border border-white/[0.08] rounded-xl p-6 sm:p-8 space-y-4">
              <div className="flex items-center justify-between gap-4">
                <h3 className="font-display text-lg font-bold text-white">
                  {currentLang === 'en' ? 'Active Support Queue' : 'সক্রিয় সাপোর্ট টিকিট তালিকা'}
                </h3>
                <span className="text-xs font-mono text-slate-400 tabular-nums">
                  {tickets.length} {currentLang === 'en' ? 'records' : 'টি টিকিট'}
                </span>
              </div>

              <div className="space-y-3">
                {tickets.map((ticket) => {
                  const statusMeta = getStatusMeta(ticket.status);
                  const StatusIcon = statusMeta.Icon;

                  return (
                    <article
                      key={ticket.id}
                      className="p-4 rounded-lg bg-[#090B10] border border-white/[0.06] space-y-2"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                        <span className="text-blue-400 font-semibold tabular-nums">{ticket.id}</span>
                        <span className={`inline-flex items-center gap-1.5 font-medium ${statusMeta.textClass}`}>
                          <StatusIcon className="w-3.5 h-3.5" />
                          <span>{statusMeta.label}</span>
                        </span>
                      </div>

                      <h4 className="text-sm font-semibold text-white leading-snug">
                        {ticket.subject}
                      </h4>

                      <p className="text-xs text-slate-400 leading-relaxed">
                        {ticket.description}
                      </p>

                      <div className="pt-2 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 font-mono tabular-nums">
                        <span>{getPriorityLabel(ticket.priority)}</span>
                        <span>{ticket.createdAt}</span>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
