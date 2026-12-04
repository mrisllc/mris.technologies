import React, { useState, useEffect } from 'react';
import { ArrowRight, X, User } from 'lucide-react';
import { Language, BlogPost } from '../types';
import { translations } from '../translations';
import { blogPostsData } from '../data';

interface BlogSectionProps {
  currentLang: Language;
}

export const BlogSection: React.FC<BlogSectionProps> = ({ currentLang }) => {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const t = translations[currentLang];

  useEffect(() => {
    if (!selectedPost) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedPost(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedPost]);

  return (
    <section id="blog-section" className="py-20 bg-[#0D1017] text-slate-100 border-b border-white/[0.08]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-3 mb-12 text-left">
          <p className="text-xs font-medium text-blue-400">{t.blog.badge}</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            {t.blog.title}
          </h2>
          <p className="text-slate-400 text-base leading-relaxed">
            {t.blog.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {blogPostsData.map((post) => {
            const title = currentLang === 'en' ? post.titleEn : post.titleBn;
            const excerpt = currentLang === 'en' ? post.excerptEn : post.excerptBn;
            const author = currentLang === 'en' ? post.authorEn : post.authorBn;
            const authorRole = currentLang === 'en' ? post.authorRoleEn : post.authorRoleBn;
            const date = currentLang === 'en' ? post.dateEn : post.dateBn;
            const readTime = currentLang === 'en' ? post.readTimeEn : post.readTimeBn;
            const category = currentLang === 'en' ? post.categoryEn : post.categoryBn;

            return (
              <article
                key={post.id}
                id={`blog-card-${post.id}`}
                className="rounded-xl bg-[#11151E] border border-white/[0.08] hover:border-white/[0.16] p-6 sm:p-7 flex flex-col justify-between text-left transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs text-slate-400 font-mono">
                    <span className="text-blue-400">{category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{readTime}</span>
                    <span aria-hidden="true">·</span>
                    <span>{date}</span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-white leading-snug">
                    {title}
                  </h3>

                  <p className="text-slate-300 text-sm leading-relaxed">
                    {excerpt}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/[0.08] flex items-center justify-between gap-4">
                  <div>
                    <div className="text-xs font-semibold text-white">{author}</div>
                    <div className="text-xs text-slate-400">{authorRole}</div>
                  </div>

                  <button
                    type="button"
                    id={`btn-read-${post.id}`}
                    onClick={() => setSelectedPost(post)}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-blue-400 hover:text-blue-300 whitespace-nowrap shrink-0 transition-colors"
                  >
                    <span>{t.blog.readArticle}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {selectedPost && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={currentLang === 'en' ? selectedPost.titleEn : selectedPost.titleBn}
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedPost(null);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#090B10]/85 backdrop-blur-sm"
        >
          <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#11151E] border border-white/[0.12] rounded-xl p-6 sm:p-8 space-y-6 text-left">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-mono text-blue-400">
                  {currentLang === 'en' ? selectedPost.categoryEn : selectedPost.categoryBn} · {currentLang === 'en' ? selectedPost.readTimeEn : selectedPost.readTimeBn}
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-white mt-1">
                  {currentLang === 'en' ? selectedPost.titleEn : selectedPost.titleBn}
                </h3>
                <div className="flex items-center gap-2 text-xs text-slate-400 mt-2">
                  <User className="w-3.5 h-3.5" />
                  <span>
                    {currentLang === 'en' ? selectedPost.authorEn : selectedPost.authorBn} ({currentLang === 'en' ? selectedPost.authorRoleEn : selectedPost.authorRoleBn})
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{currentLang === 'en' ? selectedPost.dateEn : selectedPost.dateBn}</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPost(null)}
                className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-white/[0.06]"
                aria-label={t.blog.backToBlog}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
              {(currentLang === 'en' ? selectedPost.contentEn : selectedPost.contentBn).map((p, idx) => (
                <p key={idx} className="p-4 rounded-lg bg-[#090B10] border border-white/[0.06]">
                  {p}
                </p>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-slate-400 pt-2">
              {selectedPost.tags.map((tag, idx) => (
                <React.Fragment key={tag}>
                  {idx > 0 && <span aria-hidden="true" className="text-slate-600">·</span>}
                  <span>{tag}</span>
                </React.Fragment>
              ))}
            </div>

            <div className="pt-4 border-t border-white/[0.08] flex items-center justify-end">
              <button
                type="button"
                onClick={() => setSelectedPost(null)}
                className="px-4 py-2 rounded-lg bg-[#090B10] hover:bg-white/[0.06] text-slate-200 text-xs font-medium border border-white/[0.08]"
              >
                {t.blog.backToBlog}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
