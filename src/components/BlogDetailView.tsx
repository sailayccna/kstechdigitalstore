import React from 'react';
import { ArrowLeft, CheckCircle2, ExternalLink } from 'lucide-react';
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
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-600 mb-6">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 font-semibold text-indigo-700 hover:text-sky-600 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          All Blogs
        </button>
        <span aria-hidden="true">/</span>
        <span>{post.category}</span>
      </div>

      {/* Article Container */}
      <article className="max-w-4xl mx-auto rounded-3xl bg-white border border-slate-300/50 overflow-hidden shadow-[0_18px_46px_-20px_rgba(15,23,42,0.16)]">
        {/* Hero Cover */}
        <div className="aspect-[16/9] sm:aspect-[21/10] w-full border-b border-slate-100">
          <MediaCover visual={post.visual} alt={post.title} size="detail" />
        </div>

        {/* Article Prose */}
        <div className="p-6 sm:p-10 lg:p-12">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
            <span className="text-purple-700 font-semibold">{post.category}</span>
            <span aria-hidden="true">·</span>
            <span>{post.publishedAt}</span>
            <span aria-hidden="true">·</span>
            <span>{post.readTime}</span>
          </div>

          <h1 className="mt-3 font-display headline-balance text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 leading-tight tracking-tight">
            {post.title}
          </h1>

          <div className="mt-4 pb-6 border-b border-slate-100 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500 to-purple-600 text-white font-display font-bold text-sm flex items-center justify-center shrink-0">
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

          <p className="mt-6 text-base sm:text-lg text-slate-700 leading-relaxed font-medium">
            {post.excerpt}
          </p>

          <div className="mt-8 space-y-7">
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900">
                  {section.heading}
                </h2>
                <p className="mt-2.5 text-[15px] sm:text-base text-slate-600 leading-[1.85] whitespace-pre-line text-justify">
                  {section.body}
                </p>
              </section>
            ))}
          </div>

          {post.externalLink && (
            <div className="mt-8 rounded-2xl bg-gradient-to-r from-sky-50 via-indigo-50/80 to-purple-50 border border-indigo-200/70 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="text-sm sm:text-base font-bold text-slate-900">
                  {post.externalLink.label}
                </div>
                {post.externalLink.description && (
                  <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {post.externalLink.description}
                  </p>
                )}
                <div className="mt-1.5 text-xs font-mono text-indigo-700 break-all">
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
          <div className="mt-10 rounded-2xl bg-gradient-to-br from-sky-50/90 via-indigo-50/60 to-purple-50/80 border border-indigo-100 p-5 sm:p-6">
            <h3 className="font-display text-base font-bold text-slate-900 mb-3">
              Key Takeaways
            </h3>
            <ul className="space-y-2.5">
              {post.keyTakeaways.map((tip) => (
                <li key={tip} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>

      {/* Related Posts — Exact Uniform 5 / 3 / 2 Grid */}
      <section className="mt-14 pt-10 border-t border-slate-200/75">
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
