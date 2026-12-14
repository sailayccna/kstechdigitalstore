import React from 'react';
import { ArrowLeft, CheckCircle2, ExternalLink, X } from 'lucide-react';
import type { BlogPost } from '../data/catalog';
import { MediaCover } from './MediaCover';
import { BlogCard } from './UniformCards';

interface BlogDetailViewProps {
  post: BlogPost;
  relatedPosts: BlogPost[];
  onBack: () => void;
  onSelectPost: (post: BlogPost) => void;
}

export const BlogDetailView: React.FC<BlogDetailViewProps> = ({
  post,
  relatedPosts,
  onBack,
  onSelectPost,
}) => {
  return (
    <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-16 pt-6 pb-16">
      {/* Top Back / Close Action Bar & Breadcrumb */}
      <div className="flex items-center justify-between gap-3 mb-6">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={onBack}
            className="btn-neon-outline inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span>Back</span>
          </button>
          <div className="hidden sm:flex items-center gap-2 text-xs sm:text-sm text-slate-500 min-w-0">
            <span className="shrink-0">{post.category}</span>
            <span aria-hidden="true">/</span>
            <span className="text-slate-900 font-semibold truncate">{post.title}</span>
          </div>
        </div>

        <button
          type="button"
          onClick={onBack}
          aria-label="Close blog article"
          title="Close"
          className="btn-neon-outline inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl shrink-0 cursor-pointer"
        >
          <X className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>
      </div>

      {/* Article Container */}
      <article className="max-w-4xl mx-auto rounded-3xl liquid-glass-panel overflow-hidden">
        {/* Hero Cover */}
        <div className="aspect-[16/9] sm:aspect-[21/10] w-full bg-[#f5f8fc] border-b border-slate-100">
          <MediaCover visual={post.visual} alt={post.title} size="detail" />
        </div>

        {/* Article Prose */}
        <div className="p-6 sm:p-10 lg:p-12">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
            <span className="text-indigo-600 font-semibold">{post.category}</span>
            <span aria-hidden="true">·</span>
            <span>{post.publishedAt}</span>
            <span aria-hidden="true">·</span>
            <span>{post.readTime}</span>
          </div>

          <h1 className="mt-3 font-display headline-balance text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 leading-tight tracking-tight">
            {post.title}
          </h1>

          <div className="mt-4 pb-6 border-b border-slate-100 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-sky-500 text-white font-display font-bold text-sm flex items-center justify-center shrink-0 shadow-sm">
              {post.author
                .split(' ')
                .slice(0, 2)
                .map((w) => w[0])
                .join('')}
            </div>
            <div>
              <div className="text-sm font-semibold text-slate-900">{post.author}</div>
              <div className="text-xs text-slate-500">{post.authorRole} · KS Tech Editorial</div>
            </div>
          </div>

          <p className="mt-6 text-base sm:text-lg text-slate-800 leading-relaxed font-medium">
            {post.excerpt}
          </p>

          <div className="mt-8 space-y-7">
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900">
                  {section.heading}
                </h2>
                <p className="mt-2.5 text-[15px] sm:text-base text-slate-700 leading-[1.85] whitespace-pre-line text-justify">
                  {section.body}
                </p>
              </section>
            ))}
          </div>

          {post.externalLink && (
            <div className="mt-8 rounded-2xl bg-[#f4f8ff] border border-blue-200/80 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="text-sm sm:text-base font-bold text-slate-900">
                  {post.externalLink.label}
                </div>
                {post.externalLink.description && (
                  <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {post.externalLink.description}
                  </p>
                )}
                <div className="mt-1.5 text-xs font-mono text-blue-600 break-all">
                  {post.externalLink.url}
                </div>
              </div>
              <a
                href={post.externalLink.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-neon-3d inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0"
              >
                <span>Open Website</span>
                <ExternalLink className="w-4 h-4 shrink-0" />
              </a>
            </div>
          )}

          {/* Key Takeaways */}
          <div className="mt-10 rounded-2xl bg-[#f8fafc] border border-slate-200/80 p-5 sm:p-6">
            <h3 className="font-display text-base font-bold text-slate-900 mb-3">
              Key Takeaways
            </h3>
            <ul className="space-y-2.5">
              {post.keyTakeaways.map((tip) => (
                <li key={tip} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>

      {/* Related Posts — Exact Uniform 5 / 3 / 2 Grid */}
      <section className="mt-14 pt-10 border-t border-slate-200/80">
        <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 mb-6">
          Related Articles
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-5">
          {relatedPosts.slice(0, 5).map((rel) => (
            <BlogCard key={rel.id} post={rel} onSelect={onSelectPost} />
          ))}
        </div>
      </section>
    </div>
  );
};
