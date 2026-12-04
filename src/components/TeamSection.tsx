import React, { useState } from 'react';
import { Linkedin, Github, X } from 'lucide-react';
import { Language, TeamMember } from '../types';
import { translations } from '../translations';
import { teamData } from '../data';

interface TeamSectionProps {
  currentLang: Language;
}

export const TeamSection: React.FC<TeamSectionProps> = ({ currentLang }) => {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const t = translations[currentLang];

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedMember(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <section id="team-section" className="py-20 bg-[#0D1017] text-slate-100 border-b border-white/[0.08]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-3 mb-12 text-left">
          <p className="text-xs font-medium text-blue-400">{t.team.badge}</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            {t.team.title}
          </h2>
          <p className="text-slate-400 text-base leading-relaxed">
            {t.team.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {teamData.map((member) => {
            const name = currentLang === 'en' ? member.nameEn : member.nameBn;
            const role = currentLang === 'en' ? member.roleEn : member.roleBn;
            const department = currentLang === 'en' ? member.departmentEn : member.departmentBn;
            const bio = currentLang === 'en' ? member.bioEn : member.bioBn;
            const experience = currentLang === 'en' ? member.experienceEn : member.experienceBn;

            return (
              <article
                key={member.id}
                id={`team-card-${member.id}`}
                className="rounded-xl bg-[#11151E] border border-white/[0.08] hover:border-white/[0.16] p-6 flex flex-col justify-between text-left transition-colors"
              >
                <div className="space-y-4">
                  {/* Architectural Monogram Portrait */}
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-lg bg-[#090B10] border border-white/[0.1] flex items-center justify-center font-display text-sm font-bold text-blue-400 tracking-wider">
                      {member.avatar}
                    </div>
                    <span className="text-xs font-mono text-slate-400 tabular-nums">
                      {experience}
                    </span>
                  </div>

                  <div>
                    <p className="text-xs text-blue-400 font-medium">{department}</p>
                    <h3 className="font-display text-lg font-bold text-white mt-0.5">
                      {name}
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">{role}</p>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-300 line-clamp-3 leading-relaxed">
                    {bio}
                  </p>

                  <div className="pt-3 border-t border-white/[0.06] flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-mono text-slate-400">
                    {member.skills.slice(0, 3).map((sk, idx) => (
                      <React.Fragment key={sk}>
                        {idx > 0 && <span aria-hidden="true" className="text-slate-600">·</span>}
                        <span>{sk}</span>
                      </React.Fragment>
                    ))}
                  </div>
                </div>

                <div className="pt-5 mt-5 border-t border-white/[0.08] flex items-center justify-between">
                  <div className="flex items-center gap-2 text-slate-400">
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="p-1.5 rounded-lg hover:bg-white/[0.06] hover:text-blue-400 transition-colors"
                      aria-label={`${name} LinkedIn`}
                    >
                      <Linkedin className="w-4 h-4" />
                    </a>
                    <a
                      href={member.github}
                      target="_blank"
                      rel="noreferrer"
                      className="p-1.5 rounded-lg hover:bg-white/[0.06] hover:text-white transition-colors"
                      aria-label={`${name} GitHub`}
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  </div>

                  <button
                    type="button"
                    id={`btn-team-bio-${member.id}`}
                    onClick={() => setSelectedMember(member)}
                    className="text-xs font-semibold text-blue-400 hover:text-blue-300 whitespace-nowrap shrink-0 transition-colors"
                  >
                    {t.team.viewBio}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Member Bio Modal */}
      {selectedMember && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedMember(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#090B10]/85 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg bg-[#11151E] border border-white/[0.12] rounded-xl p-6 sm:p-8 space-y-6 text-left"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-lg bg-[#090B10] border border-white/[0.12] flex items-center justify-center font-display text-base font-bold text-blue-400 shrink-0">
                  {selectedMember.avatar}
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    {currentLang === 'en' ? selectedMember.nameEn : selectedMember.nameBn}
                  </h3>
                  <p className="text-xs text-blue-400">
                    {currentLang === 'en' ? selectedMember.roleEn : selectedMember.roleBn}
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5 tabular-nums">
                    {t.team.experienceLabel}: {currentLang === 'en' ? selectedMember.experienceEn : selectedMember.experienceBn}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedMember(null)}
                className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-white/[0.06]"
                aria-label={currentLang === 'en' ? 'Close' : 'বন্ধ করুন'}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-slate-300 text-sm leading-relaxed">
              {currentLang === 'en' ? selectedMember.bioEn : selectedMember.bioBn}
            </p>

            <div>
              <h4 className="text-xs font-semibold text-slate-400 mb-2">
                {t.team.skillsLabel}
              </h4>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-slate-300">
                {selectedMember.skills.map((sk, idx) => (
                  <React.Fragment key={sk}>
                    {idx > 0 && <span aria-hidden="true" className="text-slate-600">·</span>}
                    <span>{sk}</span>
                  </React.Fragment>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between">
              <div className="flex items-center gap-4">
                <a
                  href={selectedMember.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-blue-400"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={selectedMember.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
              </div>

              <button
                type="button"
                onClick={() => setSelectedMember(null)}
                className="px-4 py-2 rounded-lg bg-[#090B10] hover:bg-white/[0.06] text-slate-300 text-xs font-medium border border-white/[0.08]"
              >
                {currentLang === 'en' ? 'Close' : 'বন্ধ করুন'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
