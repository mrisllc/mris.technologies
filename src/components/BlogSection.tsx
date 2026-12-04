import React, { useState } from 'react';
import { 
  BookOpen, 
  Clock, 
  Calendar, 
  User, 
  ArrowRight, 
  X, 
  Share2,
  Tag
} from 'lucide-react';
import { Language, BlogPost } from '../types';
import { translations } from '../translations';
import { blogPostsData } from '../data';

interface BlogSectionProps {
  currentLang: Language;
}

export const BlogSection: React.FC<BlogSectionProps> = ({ currentLang }) => {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const t = translations[currentLang];

  return (
    <section id="blog-section" className="py-20 bg-slate-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/80 border border-blue-500/30 text-blue-300 text-xs font-semibold uppercase tracking-wider">
            <BookOpen className="w-3.5 h-3.5" />
            <span>{t.blog.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-100">
            {t.blog.title}
          </h2>
          <p className="text-slate-400 text-base leading-relaxed">
            {t.blog.subtitle}
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {blogPostsData.map((post) => {
            const title = currentLang === 'en' ? post.titleEn : post.titleBn;
            const excerpt = currentLang === 'en' ? post.excerptEn : post.excerptBn;
            const author = currentLang === 'en' ? post.authorEn : post.authorBn;
            const authorRole = currentLang === 'en' ? post.authorRoleEn : post.authorRoleBn;
            const date = currentLang === 'en' ? post.dateEn : post.dateBn;
            const readTime = currentLang === 'en' ? post.readTimeEn : post.readTimeBn;
            const category = currentLang === 'en' ? post.categoryEn : post.categoryBn;

            return (
              <div
                key={post.id}
                id={`blog-card-${post.id}`}
                className="rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 p-6 sm:p-8 flex flex-col justify-between text-left transition-all hover:shadow-xl hover:shadow-blue-950/20 group"
              >
                <div className="space-y-4">
                  {/* Category & Read Time */}
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/30">
                      {category}
                    </span>
                    <div className="flex items-center gap-1 text-slate-400">
                      <Clock className="w-3.5 h-3.5 text-slate-500" />
                      <span>{readTime}</span>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-slate-100 group-hover:text-blue-300 transition-colors leading-snug">
                    {title}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                    {excerpt}
                  </p>
                </div>

                {/* Author Info & Read Button */}
                <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
                  <div>
                    <div className="text-xs font-semibold text-slate-200">{author}</div>
                    <div className="text-[11px] text-slate-500">{authorRole} • {date}</div>
                  </div>

                  <button
                    type="button"
                    id={`btn-read-${post.id}`}
                    onClick={() => setSelectedPost(post)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-blue-400 hover:text-blue-300 group-hover:translate-x-1 transition-all"
                  >
                    <span>{t.blog.readArticle}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Full Article Reader Modal */}
      {selectedPost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-slate-900 border border-slate-750 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6 text-left">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-xs text-blue-400 font-mono">
                  {currentLang === 'en' ? selectedPost.categoryEn : selectedPost.categoryBn} • {currentLang === 'en' ? selectedPost.readTimeEn : selectedPost.readTimeBn}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">
                  {currentLang === 'en' ? selectedPost.titleEn : selectedPost.titleBn}
                </h3>
                <div className="flex items-center gap-2 text-xs text-slate-400 mt-2">
                  <User className="w-3.5 h-3.5" />
                  <span>{currentLang === 'en' ? selectedPost.authorEn : selectedPost.authorBn} ({currentLang === 'en' ? selectedPost.authorRoleEn : selectedPost.authorRoleBn})</span>
                  <span>•</span>
                  <span>{currentLang === 'en' ? selectedPost.dateEn : selectedPost.dateBn}</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPost(null)}
                className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Article Content Paragraphs */}
            <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
              {(currentLang === 'en' ? selectedPost.contentEn : selectedPost.contentBn).map((p, idx) => (
                <p key={idx} className="p-3.5 rounded-xl bg-slate-950/50 border border-slate-800/80">
                  {p}
                </p>
              ))}
            </div>

            {/* Tags */}
            <div className="pt-2 flex flex-wrap gap-1.5">
              {selectedPost.tags.map((t, idx) => (
                <span key={idx} className="text-xs px-2.5 py-1 rounded bg-slate-950 text-blue-300 border border-slate-800 font-mono">
                  #{t}
                </span>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setSelectedPost(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium"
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
