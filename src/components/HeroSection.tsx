import React from 'react';
import { ArrowRight, Download } from 'lucide-react';
import type { SectionTab } from '../data/catalog';
import { HeroOrbitShowcase } from './HeroOrbitShowcase';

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
      {/* Main Split Hero Container */}
      <div className="relative rounded-3xl bg-white border border-slate-300/50 shadow-[0_18px_46px_-20px_rgba(15,23,42,0.18)] overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-sky-300/20 blur-3xl pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-purple-300/20 blur-3xl pointer-events-none"
        />

        <div className="relative grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 flex flex-col justify-center">
            <div className="text-xs sm:text-sm font-semibold text-indigo-600 tracking-tight mb-3">
              KS Tech Digital Store · Official Software &amp; AI Creative Tools
            </div>

            <h1 className="font-display headline-balance text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-slate-900 leading-[1.12] tracking-tight">
              Genuine Digital Keys for{' '}
              <span className="text-neon-gradient">Modern Creators</span>
            </h1>

            <p className="mt-4 font-mm-thin text-sm sm:text-[15.5px] text-slate-600 leading-[1.9] tracking-[0.01em] max-w-xl">
              တရားဝင် Windows လိုင်စင်, Microsoft Office လိုင်စင် နှင့် အခြားသော
              Software လိုင်စင်များကို ဈေးနှုန်းသက်သာစွာဖြင့် ဝယ်ယူရရှိနိုင်ပါသည်။
            </p>

            {/* Primary & Secondary 3D Glow CTAs */}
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

          {/* Right Animated Product Logo Orbit (Desktop) & RTL Marquee (Mobile) */}
          <div className="lg:col-span-6 lg:min-h-[370px] flex">
            <HeroOrbitShowcase onSelectProductById={onSelectProductById} />
          </div>
        </div>
      </div>

      {/* Full-Width 4-Column Trust Strip Below Hero Split */}
      <div className="mt-4 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {[
          { metric: '5–15 Mins', label: 'Fast Digital Activation' },
          { metric: '100% Official', label: 'Own Email & Private Plans' },
          { metric: 'Full Warranty', label: 'Guaranteed Entire Term' },
          { metric: 'KBZ · Wave · AYA', label: 'Instant MMK Payments' },
        ].map((item) => (
          <div
            key={item.metric}
            className="rounded-2xl bg-white border border-slate-300/45 shadow-[0_4px_14px_-6px_rgba(15,23,42,0.1)] px-4 py-3.5 flex flex-col justify-center"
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
