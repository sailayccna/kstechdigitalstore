import React from 'react';
import { KeyRound } from 'lucide-react';

interface OrbitBrandLogo {
  id: string;
  productId: string;
  name: string;
  glyph: React.ReactNode;
}

const INNER_LOGOS: OrbitBrandLogo[] = [
  {
    id: 'win11',
    productId: 'prod-windows-11-pro',
    name: 'Windows 11',
    glyph: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
        <rect x="3" y="3" width="8.2" height="8.2" rx="1.2" fill="#0EA5E9" />
        <rect x="12.8" y="3" width="8.2" height="8.2" rx="1.2" fill="#38BDF8" />
        <rect x="3" y="12.8" width="8.2" height="8.2" rx="1.2" fill="#0284C7" />
        <rect x="12.8" y="12.8" width="8.2" height="8.2" rx="1.2" fill="#2563EB" />
      </svg>
    ),
  },
  {
    id: 'office2024',
    productId: 'prod-office-2024',
    name: 'Office 2024',
    glyph: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
        <path d="M14.5 3L5 6.8v10.4l3.3 1.1V8.8l6.2-1.9v10.4L5 17.2 14.5 21l4.5-1.5V4.5L14.5 3z" fill="#EA580C" />
      </svg>
    ),
  },
  {
    id: 'autodesk',
    productId: 'prod-autodesk-suite',
    name: 'Autodesk',
    glyph: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
        <path d="M4 17.5L10.4 4.5h3.2L20 19.5h-4.1l-4.1-9.6-3.1 7.6H4z" fill="#0284C7" />
        <path d="M4 17.5h7.6l-1.5 2H5.6L4 17.5z" fill="#0D9488" />
      </svg>
    ),
  },
  {
    id: 'visio',
    productId: 'prod-visio-2024',
    name: 'Visio 2024',
    glyph: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
        <rect x="3" y="3.5" width="18" height="17" rx="4" fill="#2563EB" />
        <text x="12" y="15.8" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800" fontFamily="sans-serif">
          V
        </text>
      </svg>
    ),
  },
];

const OUTER_LOGOS: OrbitBrandLogo[] = [
  {
    id: 'autocad',
    productId: 'prod-autocad',
    name: 'AutoCAD',
    glyph: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="4.5" fill="#DC2626" />
        <text x="12" y="15.8" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800" fontFamily="sans-serif">
          A
        </text>
      </svg>
    ),
  },
  {
    id: 'revit',
    productId: 'prod-revit',
    name: 'Revit',
    glyph: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="4.5" fill="#1D4ED8" />
        <text x="12" y="15.8" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800" fontFamily="sans-serif">
          R
        </text>
      </svg>
    ),
  },
  {
    id: 'maya',
    productId: 'prod-maya',
    name: 'Maya',
    glyph: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="4.5" fill="#0F766E" />
        <text x="12" y="15.8" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800" fontFamily="sans-serif">
          M
        </text>
      </svg>
    ),
  },
  {
    id: 'navisworks',
    productId: 'prod-navisworks',
    name: 'Navisworks',
    glyph: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="4.5" fill="#0369A1" />
        <text x="12" y="15.8" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800" fontFamily="sans-serif">
          N
        </text>
      </svg>
    ),
  },
  {
    id: 'project',
    productId: 'prod-project-2024',
    name: 'Project 2024',
    glyph: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="4.5" fill="#15803D" />
        <text x="12" y="15.8" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800" fontFamily="sans-serif">
          P
        </text>
      </svg>
    ),
  },
  {
    id: 'win10',
    productId: 'prod-windows-10-pro',
    name: 'Windows 10',
    glyph: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
        <path d="M3 6.2l7.8-1.1v6.4H3V6.2zm8.8-1.2L21 3.7v7.8h-9.2V5zM3 12.5h7.8v6.4L3 17.8v-5.3zm8.8 0H21v7.8l-9.2-1.3v-6.5z" fill="#0284C7" />
      </svg>
    ),
  },
];

const ALL_MARQUEE_LOGOS: OrbitBrandLogo[] = [...INNER_LOGOS, ...OUTER_LOGOS];

interface HeroOrbitShowcaseProps {
  onSelectProductById?: (productId: string) => void;
}

export const HeroOrbitShowcase: React.FC<HeroOrbitShowcaseProps> = ({
  onSelectProductById,
}) => {
  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden bg-transparent py-7 lg:py-6">
      {/* Subtle Ambient Neon Glow Behind Orbits */}
      <div
        aria-hidden="true"
        className="absolute w-64 h-64 rounded-full bg-sky-400/18 blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute w-60 h-60 translate-x-10 translate-y-8 rounded-full bg-purple-400/18 blur-3xl pointer-events-none"
      />

      {/* DESKTOP & TABLET (md+): Concentric Orbiting Product Logos (like qamify.co) */}
      <div className="hidden md:flex orbit-pause-zone relative items-center justify-center w-[332px] h-[332px] select-none">
        {/* Outer Subtle Dashed Orbit Guide */}
        <div
          aria-hidden="true"
          className="absolute w-[292px] h-[292px] rounded-full border border-dashed border-indigo-300/65"
        />
        {/* Inner Subtle Solid Orbit Guide */}
        <div
          aria-hidden="true"
          className="absolute w-[176px] h-[176px] rounded-full border border-sky-300/65"
        />

        {/* Center Core Brand Mark */}
        <div className="relative z-10 w-16 h-16 rounded-2xl bg-white border border-indigo-200/80 shadow-[0_12px_30px_-8px_rgba(79,70,229,0.38)] flex flex-col items-center justify-center">
          <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-sky-500 via-indigo-500 to-purple-600 text-white flex items-center justify-center shadow-sm">
            <KeyRound className="w-4 h-4" strokeWidth={2.3} />
          </span>
          <span className="mt-1 font-display text-[9px] font-extrabold tracking-tight text-slate-800">
            KS Tech
          </span>
        </div>

        {/* Inner Orbiting Ring (Clockwise — 4 logos) */}
        <div className="animate-orbit-inner absolute w-[176px] h-[176px] rounded-full pointer-events-none">
          {INNER_LOGOS.map((logo, idx) => {
            const angle = (idx * 360) / INNER_LOGOS.length;
            const rad = (angle * Math.PI) / 180;
            const radius = 88;
            const x = Math.cos(rad) * radius;
            const y = Math.sin(rad) * radius;

            return (
              <div
                key={logo.id}
                style={{
                  left: `calc(50% + ${x.toFixed(1)}px)`,
                  top: `calc(50% + ${y.toFixed(1)}px)`,
                }}
                className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-auto"
              >
                <div className="animate-orbit-inner-counter">
                  <button
                    type="button"
                    title={logo.name}
                    aria-label={`View ${logo.name}`}
                    onClick={() => onSelectProductById?.(logo.productId)}
                    className="group relative w-10 h-10 rounded-xl bg-white border border-slate-200/90 shadow-[0_6px_18px_-6px_rgba(14,165,233,0.35)] flex items-center justify-center transition-all duration-200 hover:scale-115 hover:border-sky-400 hover:shadow-[0_10px_24px_-6px_rgba(99,102,241,0.5)] cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-500"
                  >
                    {logo.glyph}
                    <span className="pointer-events-none absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-slate-900/90 px-1.5 py-0.5 text-[10px] font-medium text-white opacity-0 transition-opacity duration-150 group-hover:opacity-100">
                      {logo.name}
                    </span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Outer Orbiting Ring (Counter-Clockwise — 6 logos) */}
        <div className="animate-orbit-outer absolute w-[292px] h-[292px] rounded-full pointer-events-none">
          {OUTER_LOGOS.map((logo, idx) => {
            const angle = (idx * 360) / OUTER_LOGOS.length + 30;
            const rad = (angle * Math.PI) / 180;
            const radius = 146;
            const x = Math.cos(rad) * radius;
            const y = Math.sin(rad) * radius;

            return (
              <div
                key={logo.id}
                style={{
                  left: `calc(50% + ${x.toFixed(1)}px)`,
                  top: `calc(50% + ${y.toFixed(1)}px)`,
                }}
                className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-auto"
              >
                <div className="animate-orbit-outer-counter">
                  <button
                    type="button"
                    title={logo.name}
                    aria-label={`View ${logo.name}`}
                    onClick={() => onSelectProductById?.(logo.productId)}
                    className="group relative w-10 h-10 rounded-xl bg-white border border-slate-200/90 shadow-[0_6px_18px_-6px_rgba(147,51,234,0.32)] flex items-center justify-center transition-all duration-200 hover:scale-115 hover:border-purple-400 hover:shadow-[0_10px_24px_-6px_rgba(147,51,234,0.48)] cursor-pointer focus-visible:outline-2 focus-visible:outline-indigo-500"
                  >
                    {logo.glyph}
                    <span className="pointer-events-none absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-slate-900/90 px-1.5 py-0.5 text-[10px] font-medium text-white opacity-0 transition-opacity duration-150 group-hover:opacity-100">
                      {logo.name}
                    </span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* MOBILE VIEW (< md): Smooth Right-to-Left Infinite Marquee of Product Logos */}
      <div className="flex md:hidden flex-col gap-3 w-full overflow-hidden py-1">
        {/* Row 1: Right-to-Left */}
        <div className="marquee-mask w-full overflow-hidden">
          <div className="animate-marquee-rtl-fast flex w-max items-center gap-3">
            {[...ALL_MARQUEE_LOGOS, ...ALL_MARQUEE_LOGOS].map((logo, i) => (
              <button
                key={`m1-${logo.id}-${i}`}
                type="button"
                aria-label={`View ${logo.name}`}
                onClick={() => onSelectProductById?.(logo.productId)}
                className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white border border-slate-200/90 shadow-[0_4px_12px_-4px_rgba(79,70,229,0.2)] shrink-0 cursor-pointer active:scale-95 transition-transform"
              >
                <span className="w-5 h-5 flex items-center justify-center shrink-0">
                  {logo.glyph}
                </span>
                <span className="text-xs font-semibold text-slate-700 whitespace-nowrap">
                  {logo.name}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Row 2: Right-to-Left (Staggered Speed & Order) */}
        <div className="marquee-mask w-full overflow-hidden">
          <div className="animate-marquee-rtl-slow flex w-max items-center gap-3">
            {[...OUTER_LOGOS, ...INNER_LOGOS, ...OUTER_LOGOS, ...INNER_LOGOS].map(
              (logo, i) => (
                <button
                  key={`m2-${logo.id}-${i}`}
                  type="button"
                  aria-label={`View ${logo.name}`}
                  onClick={() => onSelectProductById?.(logo.productId)}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white border border-slate-200/90 shadow-[0_4px_12px_-4px_rgba(14,165,233,0.2)] shrink-0 cursor-pointer active:scale-95 transition-transform"
                >
                  <span className="w-5 h-5 flex items-center justify-center shrink-0">
                    {logo.glyph}
                  </span>
                  <span className="text-xs font-semibold text-slate-700 whitespace-nowrap">
                    {logo.name}
                  </span>
                </button>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
