import React, { useState } from 'react';
import { 
  Users, 
  Linkedin, 
  Github, 
  Sparkles, 
  X, 
  Award, 
  CheckCircle2, 
  ExternalLink 
} from 'lucide-react';
import { Language, TeamMember } from '../types';
import { translations } from '../translations';
import { teamData } from '../data';

interface TeamSectionProps {
  currentLang: Language;
}

export const TeamSection: React.FC<TeamSectionProps> = ({ currentLang }) => {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const t = translations[currentLang];

  return (
    <section id="team-section" className="py-20 bg-slate-900/40 text-white relative border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/80 border border-blue-500/30 text-blue-300 text-xs font-semibold uppercase tracking-wider">
            <Users className="w-3.5 h-3.5" />
            <span>{t.team.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-100">
            {t.team.title}
          </h2>
          <p className="text-slate-400 text-base leading-relaxed">
            {t.team.subtitle}
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {teamData.map((member) => {
            const name = currentLang === 'en' ? member.nameEn : member.nameBn;
            const role = currentLang === 'en' ? member.roleEn : member.roleBn;
            const department = currentLang === 'en' ? member.departmentEn : member.departmentBn;
            const bio = currentLang === 'en' ? member.bioEn : member.bioBn;
            const experience = currentLang === 'en' ? member.experienceEn : member.experienceBn;

            return (
              <div
                key={member.id}
                id={`team-card-${member.id}`}
                className="rounded-2xl bg-slate-950/90 border border-slate-800 hover:border-blue-500/40 overflow-hidden flex flex-col justify-between transition-all group hover:shadow-xl hover:shadow-blue-950/20 text-left"
              >
                {/* Photo & Overlay */}
                <div className="relative h-64 w-full overflow-hidden bg-slate-900">
                  <img
                    src={member.avatar}
                    alt={name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                  
                  <div className="absolute top-3 right-3">
                    <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-slate-900/90 text-blue-400 border border-slate-750 backdrop-blur-md">
                      {experience}
                    </span>
                  </div>

                  <div className="absolute bottom-3 left-4 right-4">
                    <span className="text-[10px] uppercase font-mono tracking-wider text-blue-300 bg-blue-950/80 px-2 py-0.5 rounded border border-blue-500/30">
                      {department}
                    </span>
                  </div>
                </div>

                {/* Details */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <h3 className="text-lg font-bold text-slate-100 group-hover:text-blue-300 transition-colors">
                      {name}
                    </h3>
                    <p className="text-xs font-medium text-slate-400 mt-0.5">
                      {role}
                    </p>
                    <p className="text-xs text-slate-400 mt-2 line-clamp-3 leading-relaxed">
                      {bio}
                    </p>
                  </div>

                  {/* Skills preview */}
                  <div className="pt-2 border-t border-slate-800/80 flex flex-wrap gap-1">
                    {member.skills.slice(0, 3).map((sk, idx) => (
                      <span key={idx} className="text-[9px] px-2 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800 font-mono">
                        {sk}
                      </span>
                    ))}
                  </div>

                  {/* Socials & Modal Trigger */}
                  <div className="pt-2 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-slate-400">
                      <a 
                        href={member.linkedin} 
                        target="_blank" 
                        rel="noreferrer"
                        className="p-1.5 rounded-lg hover:bg-slate-800 hover:text-blue-400 transition-colors"
                        title="LinkedIn Profile"
                      >
                        <Linkedin className="w-4 h-4" />
                      </a>
                      <a 
                        href={member.github} 
                        target="_blank" 
                        rel="noreferrer"
                        className="p-1.5 rounded-lg hover:bg-slate-800 hover:text-white transition-colors"
                        title="GitHub Profile"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    </div>

                    <button
                      type="button"
                      id={`btn-team-bio-${member.id}`}
                      onClick={() => setSelectedMember(member)}
                      className="text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors"
                    >
                      {t.team.viewBio}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Member Bio Modal */}
      {selectedMember && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative w-full max-w-lg bg-slate-900 border border-slate-750 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6 text-left">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <img
                  src={selectedMember.avatar}
                  alt={currentLang === 'en' ? selectedMember.nameEn : selectedMember.nameBn}
                  referrerPolicy="no-referrer"
                  className="w-16 h-16 rounded-xl object-cover border border-slate-700"
                />
                <div>
                  <h3 className="text-xl font-bold text-white">
                    {currentLang === 'en' ? selectedMember.nameEn : selectedMember.nameBn}
                  </h3>
                  <p className="text-xs text-blue-400">
                    {currentLang === 'en' ? selectedMember.roleEn : selectedMember.roleBn}
                  </p>
                  <p className="text-[11px] text-slate-400">
                    {t.team.experienceLabel}: {currentLang === 'en' ? selectedMember.experienceEn : selectedMember.experienceBn}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedMember(null)}
                className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="text-slate-300 text-sm leading-relaxed">
              {currentLang === 'en' ? selectedMember.bioEn : selectedMember.bioBn}
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                {t.team.skillsLabel}
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {selectedMember.skills.map((sk, idx) => (
                  <span key={idx} className="text-xs px-2.5 py-1 rounded-md bg-slate-950 text-blue-300 border border-slate-800 font-mono">
                    {sk}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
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
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium"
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
