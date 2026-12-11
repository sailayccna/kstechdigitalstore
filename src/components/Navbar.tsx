import React from 'react';
import { ShoppingBag } from 'lucide-react';
import type { SectionTab } from '../data/catalog';

interface NavbarProps {
  activeTab: SectionTab;
  cartCount: number;
  onSelectTab: (tab: SectionTab) => void;
  onOpenCart: () => void;
}

const NAV_ITEMS: { id: SectionTab; label: string }[] = [
  { id: 'products', label: 'All Products' },
  { id: 'downloads', label: 'Download' },
  { id: 'blogs', label: 'Blogs' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  cartCount,
  onSelectTab,
  onOpenCart,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full bg-white/90 backdrop-blur-xl border-b border-slate-300/60 shadow-[0_4px_24px_-12px_rgba(79,70,229,0.18)]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-16 h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => onSelectTab('products')}
          className="flex items-center gap-2 text-base sm:text-lg font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-500 focus-visible:outline-offset-4 rounded-lg"
        >
          <span className="w-9 h-9 rounded-xl overflow-hidden flex items-center justify-center shrink-0 shadow-[0_4px_12px_-2px_rgba(99,102,241,0.45)]">
            <img
              src="/assets/aistudio/Gemini_Generated_Image_1lbkfn1lbkfn1lbk_7561ffa1.png"
              alt="KS Tech Digital Store Logo"
              className="w-full h-full object-cover scale-[1.15]"
            />
          </span>
          <span className="font-display">
            KS <span className="text-neon-gradient">Tech</span>
            <span className="hidden md:inline font-bold text-slate-700"> Digital Store</span>
          </span>
        </button>

        {/* Zone 2: Exact 3 Navigation Links (All Products, Download, Blogs) */}
        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-4 sm:gap-8"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`relative py-2 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-500 focus-visible:outline-offset-4 rounded ${
                  isActive
                    ? 'text-indigo-700'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[2.5px] rounded-full bg-gradient-to-r from-sky-400 via-indigo-500 to-purple-500 transition-all duration-200 ${
                    isActive
                      ? 'opacity-100 scale-x-100 shadow-[0_0_10px_rgba(99,102,241,0.65)]'
                      : 'opacity-0 scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action (Cart) */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open cart with ${cartCount} items`}
            className="btn-neon-3d inline-flex items-center gap-2 px-3.5 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" strokeWidth={2.1} />
            <span className="hidden sm:inline">Cart</span>
            <span className="font-mono tabular-nums font-bold">
              ({cartCount})
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
