import React, { useState } from 'react';
import { 
  AlertTriangle, 
  Send, 
  Paperclip, 
  CheckCircle2, 
  Clock, 
  FileText, 
  UploadCloud, 
  X, 
  ShieldAlert, 
  Cpu, 
  Sparkles 
} from 'lucide-react';
import { ProblemTicket, Language } from '../types';
import { translations } from '../translations';

interface ReportProblemViewProps {
  language: Language;
  tickets: ProblemTicket[];
  onSubmitTicket: (ticket: ProblemTicket) => void;
}

export const ReportProblemView: React.FC<ReportProblemViewProps> = ({
  language,
  tickets,
  onSubmitTicket,
}) => {
  const t = translations[language];
  const [category, setCategory] = useState<string>('bug');
  const [severity, setSeverity] = useState<'low' | 'medium' | 'high' | 'critical'>('medium');
  const [title, setTitle] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [attachments, setAttachments] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submittedTicketId, setSubmittedTicketId] = useState<string | null>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const fileList = Array.from(e.target.files);
      const newFiles = fileList.map((f) => (f as File).name);
      setAttachments((prev) => [...prev, ...newFiles]);
    }
  };

  const removeAttachment = (fileName: string) => {
    setAttachments((prev) => prev.filter((name) => name !== fileName));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    setIsSubmitting(true);

    const generatedId = `TKT-${Math.floor(10000 + Math.random() * 90000)}`;
    const newTicket: ProblemTicket = {
      id: generatedId,
      title: title.trim(),
      category: category,
      severity: severity,
      description: description.trim(),
      email: email.trim() || 'user@workspace.local',
      deviceInfo: `${navigator.platform} | ${navigator.userAgent.slice(0, 45)}...`,
      createdAt: new Date().toISOString().replace('T', ' ').slice(0, 16),
      status: 'open',
      attachments: attachments,
    };

    setTimeout(() => {
      onSubmitTicket(newTicket);
      setIsSubmitting(false);
      setSubmittedTicketId(generatedId);
      setTitle('');
      setDescription('');
      setEmail('');
      setAttachments([]);
    }, 600);
  };

  const getSeverityBadge = (sev: string) => {
    switch (sev) {
      case 'critical':
        return 'bg-rose-100 text-rose-800 border-rose-200';
      case 'high':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'medium':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'low':
      default:
        return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'resolved':
        return {
          label: t.report.statusResolved,
          color: 'bg-emerald-100 text-emerald-800 border-emerald-200',
        };
      case 'investigating':
        return {
          label: t.report.statusInvestigating,
          color: 'bg-amber-100 text-amber-800 border-amber-200',
        };
      case 'open':
      default:
        return {
          label: t.report.statusOpen,
          color: 'bg-blue-100 text-blue-800 border-blue-200',
        };
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header Banner */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs">
        <div className="inline-flex items-center space-x-2 bg-rose-50 text-rose-700 px-3 py-1 rounded-full text-xs font-semibold mb-2">
          <AlertTriangle className="w-3.5 h-3.5" />
          <span>{t.report.title}</span>
        </div>
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
          {t.report.title}
        </h2>
        <p className="text-slate-600 text-sm mt-1">
          {t.report.subtitle}
        </p>
      </div>

      {/* Success Notification if ticket was just created */}
      {submittedTicketId && (
        <div className="bg-emerald-50 border border-emerald-300 rounded-2xl p-6 text-slate-900 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start space-x-3">
            <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-emerald-900 text-base">
                {t.report.successTitle}
              </h4>
              <p className="text-emerald-700 text-sm mt-0.5">
                {t.report.successDesc}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-xl border border-emerald-200 shadow-xs">
            <span className="text-xs font-medium text-slate-500">{t.report.ticketId}:</span>
            <span className="font-mono font-bold text-sm text-emerald-700">#{submittedTicketId}</span>
          </div>
        </div>
      )}

      {/* Form & Recent Tickets Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Form Container */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs">
          <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
            <FileText className="w-5 h-5 text-blue-600" />
            <span>{t.report.formTitle}</span>
          </h3>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Category and Severity */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  {t.report.issueCategory}
                </label>
                <select
                  id="issue-category-select"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 text-slate-800 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
                >
                  <option value="bug">{t.report.catBug}</option>
                  <option value="apk">{t.report.catApk}</option>
                  <option value="github">{t.report.catGithub}</option>
                  <option value="ui">{t.report.catUi}</option>
                  <option value="feature">{t.report.catFeature}</option>
                  <option value="other">{t.report.catOther}</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  {t.report.severity}
                </label>
                <select
                  id="issue-severity-select"
                  value={severity}
                  onChange={(e) => setSeverity(e.target.value as any)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 text-slate-800 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
                >
                  <option value="low">{t.report.sevLow}</option>
                  <option value="medium">{t.report.sevMedium}</option>
                  <option value="high">{t.report.sevHigh}</option>
                  <option value="critical">{t.report.sevCritical}</option>
                </select>
              </div>
            </div>

            {/* Problem Title */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                {t.report.problemTitle} *
              </label>
              <input
                id="problem-title-input"
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={t.report.problemTitlePlaceholder}
                className="w-full px-3.5 py-2.5 bg-slate-50 text-slate-800 placeholder-slate-400 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
              />
            </div>

            {/* Problem Description */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                {t.report.description} *
              </label>
              <textarea
                id="problem-description-input"
                required
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder={t.report.descriptionPlaceholder}
                className="w-full px-3.5 py-2.5 bg-slate-50 text-slate-800 placeholder-slate-400 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white resize-none"
              />
            </div>

            {/* Email Contact */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                {t.report.yourEmail}
              </label>
              <input
                id="problem-email-input"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.report.yourEmailPlaceholder}
                className="w-full px-3.5 py-2.5 bg-slate-50 text-slate-800 placeholder-slate-400 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
              />
            </div>

            {/* Attachment Uploader */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                {t.report.attachments}
              </label>
              <div className="border-2 border-dashed border-slate-300 hover:border-blue-400 rounded-xl p-4 text-center transition-colors bg-slate-50 relative cursor-pointer">
                <input
                  id="problem-attachment-file"
                  type="file"
                  multiple
                  onChange={handleFileUpload}
                  className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                />
                <UploadCloud className="w-6 h-6 text-slate-400 mx-auto mb-1" />
                <p className="text-xs text-slate-600">{t.report.dropzoneText}</p>
              </div>

              {/* Uploaded File List */}
              {attachments.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {attachments.map((file, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center gap-1 bg-slate-100 text-slate-700 border border-slate-200 px-2.5 py-1 rounded-lg text-xs font-medium"
                    >
                      <Paperclip className="w-3 h-3 text-slate-400" />
                      <span className="max-w-[150px] truncate">{file}</span>
                      <button
                        type="button"
                        onClick={() => removeAttachment(file)}
                        className="text-slate-400 hover:text-rose-600 ml-1"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                id="submit-problem-btn"
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex items-center justify-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-xl font-semibold text-sm shadow-md hover:shadow-lg transition-all focus:ring-4 focus:ring-blue-200 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span>{t.report.submitting}</span>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>{t.report.submitBtn}</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Right Info & Recent Tickets Tracker */}
        <div className="lg:col-span-5 space-y-6">
          {/* Environment Diagnostics Box */}
          <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-sm border border-slate-800">
            <h4 className="text-sm font-bold text-slate-200 mb-3 flex items-center gap-2">
              <Cpu className="w-4 h-4 text-blue-400" />
              <span>{t.report.systemInfo}</span>
            </h4>
            <div className="space-y-2 text-xs font-mono text-slate-400">
              <div className="flex justify-between py-1 border-b border-slate-800">
                <span className="text-slate-500">Platform:</span>
                <span className="text-slate-300 font-semibold">{navigator.platform}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-800">
                <span className="text-slate-500">Root APK:</span>
                <span className="text-emerald-400 font-semibold">/app-debug.apk (Active)</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-800">
                <span className="text-slate-500">Screen Resolution:</span>
                <span className="text-slate-300">{window.innerWidth}x{window.innerHeight}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-500">Support Status:</span>
                <span className="text-emerald-400 font-semibold">Online (24/7 Logging)</span>
              </div>
            </div>
          </div>

          {/* Recent Submitted Tickets List */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs">
            <h4 className="text-base font-bold text-slate-900 mb-4 flex items-center justify-between">
              <span>{t.report.recentTickets}</span>
              <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full font-semibold">
                {tickets.length}
              </span>
            </h4>

            {tickets.length === 0 ? (
              <p className="text-xs text-slate-500 py-6 text-center">{t.report.noTickets}</p>
            ) : (
              <div className="space-y-3">
                {tickets.map((ticket) => {
                  const statusInfo = getStatusBadge(ticket.status);
                  const sevClass = getSeverityBadge(ticket.severity);

                  return (
                    <div
                      key={ticket.id}
                      id={`ticket-item-${ticket.id}`}
                      className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 hover:border-slate-300 transition-colors"
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="font-mono text-xs font-bold text-blue-600">
                          #{ticket.id}
                        </span>
                        <div className="flex items-center space-x-1.5">
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${sevClass}`}
                          >
                            {ticket.severity}
                          </span>
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${statusInfo.color}`}
                          >
                            {statusInfo.label}
                          </span>
                        </div>
                      </div>
                      <p className="text-xs font-bold text-slate-900 line-clamp-1">{ticket.title}</p>
                      <p className="text-[11px] text-slate-500 line-clamp-2 mt-1">
                        {ticket.description}
                      </p>
                      <div className="flex items-center space-x-1 text-[10px] text-slate-400 mt-2">
                        <Clock className="w-3 h-3" />
                        <span>{ticket.createdAt}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
