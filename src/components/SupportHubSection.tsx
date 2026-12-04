import React, { useState } from 'react';
import { 
  HelpCircle, 
  Search, 
  Download, 
  ExternalLink, 
  Github, 
  AlertCircle, 
  ChevronDown, 
  ChevronUp, 
  Send, 
  CheckCircle2, 
  FileText,
  Video,
  Ticket
} from 'lucide-react';
import { Language, ProblemTicket } from '../types';
import { translations } from '../translations';
import { helpArticles, faqItems, tutorialsData, initialTickets } from '../data';

interface SupportHubSectionProps {
  currentLang: Language;
}

export const SupportHubSection: React.FC<SupportHubSectionProps> = ({ currentLang }) => {
  const [activeSubTab, setActiveSubTab] = useState<'faq' | 'tutorials' | 'ticket' | 'github'>('faq');
  const [searchQuery, setSearchQuery] = useState('');
  const [openFaq, setOpenFaq] = useState<string | null>('faq-1');
  const [tickets, setTickets] = useState<ProblemTicket[]>(initialTickets);
  const [ticketSuccess, setTicketSuccess] = useState(false);
  const t = translations[currentLang];

  const [ticketSubject, setTicketSubject] = useState('');
  const [ticketCategory, setTicketCategory] = useState('Technical Architecture');
  const [ticketPriority, setTicketPriority] = useState<'low' | 'medium' | 'high' | 'urgent'>('medium');
  const [ticketDesc, setTicketDesc] = useState('');
  const [ticketEmail, setTicketEmail] = useState('');

  const handleTicketSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newT: ProblemTicket = {
      id: `TICK-${Math.floor(1000 + Math.random() * 9000)}`,
      subject: ticketSubject,
      category: ticketCategory,
      priority: ticketPriority,
      description: ticketDesc,
      email: ticketEmail,
      status: 'open',
      createdAt: '2026-08-26 12:00'
    };
    setTickets([newT, ...tickets]);
    setTicketSuccess(true);
    setTimeout(() => {
      setTicketSuccess(false);
      setTicketSubject('');
      setTicketDesc('');
      setTicketEmail('');
    }, 2500);
  };

  const filteredFaqs = faqItems.filter(f => {
    const q = currentLang === 'en' ? f.questionEn : f.questionBn;
    const a = currentLang === 'en' ? f.answerEn : f.answerBn;
    return q.toLowerCase().includes(searchQuery.toLowerCase()) || a.toLowerCase().includes(searchQuery.toLowerCase());
  });

  return (
    <section id="support-section" className="py-20 bg-slate-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/80 border border-blue-500/30 text-blue-300 text-xs font-semibold uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>{t.supportHub.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-100">
            {t.supportHub.title}
          </h2>
          <p className="text-slate-400 text-base leading-relaxed">
            {t.supportHub.subtitle}
          </p>
        </div>

        {/* APK & GitHub Direct Action Banner */}
        <div className="mb-12 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-blue-950/70 via-indigo-950/50 to-slate-900 border border-blue-800/60 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 text-left">
          <div className="space-y-1.5">
            <span className="text-xs font-mono uppercase px-2.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
              Root Package Synchronized
            </span>
            <h3 className="text-xl font-bold text-white">
              {currentLang === 'en' ? 'Direct Root app-debug.apk Download' : 'রুট ডিরেক্টরি app-debug.apk সরাসরি ডাউনলোড'}
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
              {currentLang === 'en'
                ? 'Download the compiled debug Android binary directly located at /app-debug.apk for instant device testing and APK sideloading.'
                : 'আপনার মোবাইল ডিভাইসে সরাসরি ইনস্টল ও পরীক্ষার জন্য রুট ডিরেক্টরিতে রক্ষিত app-debug.apk ফাইলটি ডাউনলোড করুন।'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="/mris-technologies-full.html"
              download="mris-technologies-full.html"
              id="btn-download-single-html"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-semibold text-xs sm:text-sm shadow-lg shadow-cyan-600/30 transition-all active:scale-95"
            >
              <Download className="w-4 h-4" />
              <span>{currentLang === 'en' ? 'Download Single File (.html)' : 'সম্পূর্ণ সিঙ্গেল ফাইল (.html)'}</span>
            </a>

            <a
              href="/app-debug.apk"
              download="app-debug.apk"
              id="btn-download-root-apk"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs sm:text-sm shadow-lg shadow-emerald-600/30 transition-all active:scale-95"
            >
              <Download className="w-4 h-4" />
              <span>Download app-debug.apk</span>
            </a>
          </div>
        </div>

        {/* Sub Navigation Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          <button
            type="button"
            onClick={() => setActiveSubTab('faq')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
              activeSubTab === 'faq'
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-slate-900 text-slate-400 hover:bg-slate-800 border border-slate-800'
            }`}
          >
            FAQs
          </button>
          <button
            type="button"
            onClick={() => setActiveSubTab('tutorials')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
              activeSubTab === 'tutorials'
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-slate-900 text-slate-400 hover:bg-slate-800 border border-slate-800'
            }`}
          >
            {currentLang === 'en' ? 'Guides & Tutorials' : 'গাইড ও টিউটোরিয়াল'}
          </button>
          <button
            type="button"
            onClick={() => setActiveSubTab('ticket')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
              activeSubTab === 'ticket'
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-slate-900 text-slate-400 hover:bg-slate-800 border border-slate-800'
            }`}
          >
            {currentLang === 'en' ? 'Submit Problem Ticket' : 'সমস্যার টিকিট জমা দিন'}
          </button>
        </div>

        {/* Tab 1: FAQs */}
        {activeSubTab === 'faq' && (
          <div className="max-w-3xl mx-auto space-y-4 text-left">
            <div className="relative mb-6">
              <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" />
              <input
                type="text"
                placeholder={currentLang === 'en' ? 'Search enterprise FAQs...' : 'প্রশ্ন বা কিওয়ার্ড দিয়ে খুঁজুন...'}
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-100 focus:outline-none focus:border-blue-500"
              />
            </div>

            {filteredFaqs.map((faq) => {
              const isOpen = openFaq === faq.id;
              const q = currentLang === 'en' ? faq.questionEn : faq.questionBn;
              const a = currentLang === 'en' ? faq.answerEn : faq.answerBn;

              return (
                <div
                  key={faq.id}
                  className="rounded-2xl bg-slate-900/80 border border-slate-800 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                    className="w-full p-4 sm:p-5 flex items-center justify-between text-left font-semibold text-sm sm:text-base text-slate-100 hover:text-blue-300"
                  >
                    <span>{q}</span>
                    {isOpen ? <ChevronUp className="w-4 h-4 text-blue-400" /> : <ChevronDown className="w-4 h-4 text-slate-500" />}
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-xs sm:text-sm text-slate-400 leading-relaxed border-t border-slate-800/60 pt-3">
                      {a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Tab 2: Tutorials */}
        {activeSubTab === 'tutorials' && (
          <div className="max-w-4xl mx-auto space-y-6 text-left">
            {tutorialsData.map((tut) => {
              const title = currentLang === 'en' ? tut.titleEn : tut.titleBn;
              const desc = currentLang === 'en' ? tut.descriptionEn : tut.descriptionBn;
              const steps = currentLang === 'en' ? tut.stepsEn : tut.stepsBn;

              return (
                <div key={tut.id} className="p-6 sm:p-8 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-blue-400 font-mono uppercase">
                      {tut.category} Tutorial • {currentLang === 'en' ? tut.durationEn : tut.durationBn}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white">{title}</h3>
                  <p className="text-xs sm:text-sm text-slate-400">{desc}</p>
                  <div className="space-y-2 pt-2">
                    {steps.map((st, idx) => (
                      <div key={idx} className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-start gap-3">
                        <span className="w-6 h-6 rounded-full bg-blue-600/20 text-blue-400 text-xs font-bold flex items-center justify-center shrink-0">
                          {idx + 1}
                        </span>
                        <div>
                          <strong className="text-xs text-slate-200 block">{st.title}</strong>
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
          <div className="max-w-2xl mx-auto bg-slate-950 border border-slate-800 rounded-3xl p-6 sm:p-8 text-left shadow-2xl space-y-5">
            <h3 className="text-xl font-bold text-white">
              {currentLang === 'en' ? 'Open Enterprise Support Ticket' : 'সাপোর্ট টিকিট খুলুন'}
            </h3>

            {ticketSuccess ? (
              <div className="p-6 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-center space-y-2">
                <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
                <p className="text-sm font-bold text-emerald-200">
                  {currentLang === 'en' ? 'Ticket created successfully!' : 'টিকিটটি সফলভাবে তৈরি হয়েছে!'}
                </p>
              </div>
            ) : (
              <form onSubmit={handleTicketSubmit} className="space-y-4">
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
                    {currentLang === 'en' ? 'Subject' : 'বিষয়'} *
                  </label>
                  <input
                    type="text"
                    required
                    value={ticketSubject}
                    onChange={e => setTicketSubject(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-100 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
                      {currentLang === 'en' ? 'Priority' : 'অগ্রাধিকার'}
                    </label>
                    <select
                      value={ticketPriority}
                      onChange={e => setTicketPriority(e.target.value as any)}
                      className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-100 focus:outline-none focus:border-blue-500"
                    >
                      <option value="low">Low (Standard SLA)</option>
                      <option value="medium">Medium (4h SLA)</option>
                      <option value="high">High (1h SLA)</option>
                      <option value="urgent">Urgent / Blocker (15m SLA)</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
                      {currentLang === 'en' ? 'Notification Email' : 'ইমেইল'} *
                    </label>
                    <input
                      type="email"
                      required
                      value={ticketEmail}
                      onChange={e => setTicketEmail(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-100 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
                    {currentLang === 'en' ? 'Problem Details' : 'সমস্যার বিবরণ'} *
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={ticketDesc}
                    onChange={e => setTicketDesc(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-100 focus:outline-none focus:border-blue-500 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs sm:text-sm shadow-md flex items-center justify-center gap-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{currentLang === 'en' ? 'Submit Ticket' : 'টিকিট জমা দিন'}</span>
                </button>
              </form>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
