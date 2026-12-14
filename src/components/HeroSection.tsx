import React from 'react';
import { ArrowRight, Download } from 'lucide-react';
import type { SectionTab } from '../data/catalog';
import {
  HeroWorkspaceDesktopLayer,
  HeroWorkspaceMobileShowcase,
} from './HeroWorkspaceShowcase';

interface HeroSectionProps {
  onExploreProducts: () => void;
  onNavigateTab: (tab: SectionTab) => void;
  onSelectProductById: (productId: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreProducts,
  onNavigateTab,
  onSelectProductById,
}) => {
  return (
    <section className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-16 pt-6 sm:pt-8 pb-6">
      {/* Main Unified Pure White Hero Surface — Zero Hard Dividing Seam */}
      <div className="relative rounded-3xl bg-white border border-slate-200/80 shadow-[0_14px_36px_-22px_rgba(15,23,42,0.16)] overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-sky-100/50 blur-3xl pointer-events-none"
        />

        {/* Desktop Seamless Full-Bleed Right Workspace & Floating Logos */}
        <HeroWorkspaceDesktopLayer onSelectProductById={onSelectProductById} />

        {/* Foreground Copy Column (Clean Left Half on Desktop, Top Stack on Mobile) */}
        <div className="relative z-10 lg:min-h-[420px] xl:min-h-[445px] flex flex-col lg:flex-row lg:items-center pointer-events-none">
          <div className="w-full lg:w-[48%] xl:w-[46%] p-6 sm:p-10 lg:py-12 lg:pl-10 lg:pr-4 xl:pl-12 xl:pr-6 flex flex-col justify-center pointer-events-auto">
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[clamp(1.65rem,2.35vw,2.45rem)] font-extrabold text-slate-900 leading-[1.15] tracking-tight">
              <span className="lg:block lg:whitespace-nowrap lg:text-[clamp(2.1rem,2.95vw,2.95rem)] lg:leading-[1.1]">
                Genuine Software
              </span>{' '}
              <span className="lg:block lg:whitespace-nowrap">
                Licenses for <span className="text-neon-gradient">Businesses</span>
              </span>
            </h1>

            <p className="mt-4 font-mm-thin text-sm sm:text-[15.5px] text-slate-600 leading-[1.9] tracking-[0.01em] max-w-md">
              တရားဝင် Software License Key များ ဝယ်ယူနိုင်ပါသည်။
            </p>

            {/* Primary & Secondary Clean Studio CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onExploreProducts}
                className="btn-neon-3d inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold whitespace-nowrap cursor-pointer"
              >
                Explore All Products
                <ArrowRight className="w-4 h-4" strokeWidth={2.2} />
              </button>

              <button
                type="button"
                onClick={() => onNavigateTab('downloads')}
                className="btn-neon-outline inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold whitespace-nowrap cursor-pointer"
              >
                <Download className="w-4 h-4" strokeWidth={2.1} />
                Official Downloads
              </button>
            </div>
          </div>

          {/* Mobile / Tablet Stacked Mirror Workspace Showcase */}
          <div className="w-full pointer-events-auto lg:hidden">
            <HeroWorkspaceMobileShowcase onSelectProductById={onSelectProductById} />
          </div>
        </div>
      </div>

      {/* Full-Width 4-Column Light Studio Trust Strip Below Hero Split */}
      <div className="mt-4 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {[
          { metric: '5–15 Mins', label: 'Fast Digital Activation' },
          { metric: '100% Official', label: 'Own Email & Private Plans' },
          { metric: 'Full Warranty', label: 'Guaranteed Entire Term' },
          { metric: 'KBZ · Wave · AYA', label: 'Instant MMK Payments' },
        ].map((item) => (
          <div
            key={item.metric}
            className="rounded-2xl bg-white border border-slate-200/80 shadow-2xs px-4 py-3.5 flex flex-col justify-center"
          >
            <div className="font-display text-sm sm:text-[15px] font-bold text-slate-900 tabular-nums">
              {item.metric}
            </div>
            <div className="text-xs text-slate-500 mt-0.5">{item.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
};
