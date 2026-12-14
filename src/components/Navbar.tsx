import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, ShoppingBag } from 'lucide-react';
import type { SectionTab } from '../data/catalog';

interface NavbarProps {
  activeTab: SectionTab;
  activeProductCategory: string;
  productCategories: readonly string[];
  cartCount: number;
  onSelectTab: (tab: SectionTab) => void;
  onSelectProductCategory: (category: string) => void;
  onOpenCart: () => void;
}

const NAV_ITEMS: { id: SectionTab; label: string }[] = [
  { id: 'products', label: 'All Products' },
  { id: 'downloads', label: 'Download' },
  { id: 'blogs', label: 'Blogs' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  activeProductCategory,
  productCategories,
  cartCount,
  onSelectTab,
  onSelectProductCategory,
  onOpenCart,
}) => {
  const [isProductsMenuOpen, setIsProductsMenuOpen] = useState(false);
  const productsMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        productsMenuRef.current &&
        !productsMenuRef.current.contains(event.target as Node)
      ) {
        setIsProductsMenuOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsProductsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const subCategories = productCategories.filter((cat) => cat !== 'All');

  return (
    <header className="sticky top-0 z-40 w-full liquid-glass-header">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-16 h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => {
            setIsProductsMenuOpen(false);
            onSelectTab('products');
          }}
          className="flex items-center gap-2.5 text-base sm:text-lg font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-600 focus-visible:outline-offset-4 rounded-lg"
        >
          <span className="w-9 h-9 rounded-xl overflow-hidden flex items-center justify-center shrink-0 border border-slate-200/90 shadow-sm">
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

        {/* Zone 2: Exact 3 Navigation Links (All Products with Hover Category Dropdown, Download, Blogs) */}
        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-4 sm:gap-8"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;

            if (item.id === 'products') {
              return (
                <div
                  key={item.id}
                  ref={productsMenuRef}
                  className="relative"
                  onMouseEnter={() => setIsProductsMenuOpen(true)}
                  onMouseLeave={() => setIsProductsMenuOpen(false)}
                >
                  <button
                    type="button"
                    aria-haspopup="menu"
                    aria-expanded={isProductsMenuOpen}
                    onClick={() => {
                      setIsProductsMenuOpen(false);
                      onSelectTab('products');
                    }}
                    className={`relative py-2 inline-flex items-center gap-1 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-600 focus-visible:outline-offset-4 rounded ${
                      isActive
                        ? 'text-blue-600'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        isProductsMenuOpen ? 'rotate-180 text-blue-600' : 'opacity-70'
                      }`}
                      strokeWidth={2.3}
                    />
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 right-0 -bottom-0.5 h-[2.5px] rounded-full bg-gradient-to-r from-blue-600 to-sky-500 transition-all duration-200 ${
                        isActive
                          ? 'opacity-100 scale-x-100'
                          : 'opacity-0 scale-x-0'
                      }`}
                    />
                  </button>

                  {/* Crisp White Hover Dropdown Menu */}
                  <div
                    role="menu"
                    aria-label="Product categories"
                    className={`absolute left-1/2 -translate-x-1/2 sm:left-0 sm:translate-x-0 top-full pt-2.5 z-50 transition-all duration-150 origin-top ${
                      isProductsMenuOpen
                        ? 'opacity-100 translate-y-0 pointer-events-auto'
                        : 'opacity-0 -translate-y-1.5 pointer-events-none'
                    }`}
                  >
                    <div className="w-[260px] sm:w-[320px] rounded-2xl liquid-glass-popover p-2">
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setIsProductsMenuOpen(false);
                          onSelectProductCategory('All');
                        }}
                        className={`w-full text-left px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer mb-1.5 flex items-center justify-between ${
                          activeTab === 'products' && activeProductCategory === 'All'
                            ? 'bg-blue-50 text-blue-700 border border-blue-200/80'
                            : 'text-slate-800 hover:bg-slate-50 hover:text-blue-600'
                        }`}
                      >
                        <span>All Products</span>
                        <span className="text-[11px] font-medium text-slate-400">
                          View all
                        </span>
                      </button>

                      <div className="h-px bg-slate-100 mx-1 mb-1.5" />

                      <div className="grid grid-cols-2 gap-1">
                        {subCategories.map((category) => {
                          const isCatActive =
                            activeTab === 'products' &&
                            activeProductCategory === category;
                          return (
                            <button
                              key={category}
                              type="button"
                              role="menuitem"
                              onClick={() => {
                                setIsProductsMenuOpen(false);
                                onSelectProductCategory(category);
                              }}
                              className={`text-left px-3 py-2 rounded-xl text-xs sm:text-[13px] font-medium transition-colors cursor-pointer truncate ${
                                isCatActive
                                  ? 'bg-blue-50 text-blue-700 font-semibold border border-blue-200/80'
                                  : 'text-slate-600 hover:bg-slate-50 hover:text-blue-600'
                              }`}
                            >
                              {category}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setIsProductsMenuOpen(false);
                  onSelectTab(item.id);
                }}
                className={`relative py-2 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-600 focus-visible:outline-offset-4 rounded ${
                  isActive
                    ? 'text-blue-600'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[2.5px] rounded-full bg-gradient-to-r from-blue-600 to-sky-500 transition-all duration-200 ${
                    isActive
                      ? 'opacity-100 scale-x-100'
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
