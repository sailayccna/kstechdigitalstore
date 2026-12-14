import React from 'react';
import heroMirrorWorkspaceImg from '../assets/images/hero_mirror_workspace_white_blur_1797272447286.jpg';

interface FloatingBrandLogo {
  id: string;
  productId: string;
  name: string;
  left: string;
  top: string;
  sizeClass: string;
  ringClass: string;
  shadowClass: string;
  glyph: React.ReactNode;
}

const FLOATING_BRAND_LOGOS: FloatingBrandLogo[] = [
  {
    id: 'office',
    productId: 'prod-office-2024',
    name: 'Office',
    left: '8%',
    top: '38%',
    sizeClass: 'w-[42px] h-[42px] sm:w-[48px] sm:h-[48px] lg:w-[52px] lg:h-[52px]',
    ringClass: 'ring-orange-200/80',
    shadowClass: 'shadow-[0_12px_26px_-8px_rgba(234,88,12,0.24)]',
    glyph: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7" aria-hidden="true">
        <path
          d="M14.6 2.8L4.8 6.6v10.8l3.4 1.1V8.6l6.4-2v10.8L4.8 17.4 14.6 21.2l4.6-1.5V4.3l-4.6-1.5z"
          fill="#EA580C"
        />
      </svg>
    ),
  },
  {
    id: 'windows',
    productId: 'prod-windows-11-pro',
    name: 'Windows',
    left: '25%',
    top: '23%',
    sizeClass: 'w-16 h-16 sm:w-[76px] sm:h-[76px] lg:w-[86px] lg:h-[86px]',
    ringClass: 'ring-sky-200/90',
    shadowClass: 'shadow-[0_18px_38px_-10px_rgba(14,165,233,0.3)]',
    glyph: (
      <svg viewBox="0 0 24 24" className="w-9 h-9 sm:w-11 sm:h-11 lg:w-12 lg:h-12" aria-hidden="true">
        <rect x="3" y="3" width="8.3" height="8.3" rx="1.3" fill="#0EA5E9" />
        <rect x="12.7" y="3" width="8.3" height="8.3" rx="1.3" fill="#38BDF8" />
        <rect x="3" y="12.7" width="8.3" height="8.3" rx="1.3" fill="#0284C7" />
        <rect x="12.7" y="12.7" width="8.3" height="8.3" rx="1.3" fill="#2563EB" />
      </svg>
    ),
  },
  {
    id: 'word',
    productId: 'prod-office-365-own-mail',
    name: 'Word',
    left: '44%',
    top: '15%',
    sizeClass: 'w-[50px] h-[50px] sm:w-[58px] sm:h-[58px] lg:w-[64px] lg:h-[64px]',
    ringClass: 'ring-blue-200/85',
    shadowClass: 'shadow-[0_14px_30px_-8px_rgba(37,99,235,0.26)]',
    glyph: (
      <svg viewBox="0 0 24 24" className="w-7 h-7 sm:w-8 sm:h-8 lg:w-9 lg:h-9" aria-hidden="true">
        <rect x="6.5" y="3.5" width="14.5" height="17" rx="2.5" fill="#1D4ED8" />
        <rect x="12" y="7" width="6.5" height="1.6" rx="0.8" fill="#93C5FD" />
        <rect x="12" y="10.8" width="6.5" height="1.6" rx="0.8" fill="#93C5FD" />
        <rect x="12" y="14.6" width="6.5" height="1.6" rx="0.8" fill="#93C5FD" />
        <rect x="2.5" y="6" width="11.5" height="12" rx="2.2" fill="#2563EB" />
        <text
          x="8.25"
          y="15.1"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="8.8"
          fontWeight="800"
          fontFamily="Arial, sans-serif"
        >
          W
        </text>
      </svg>
    ),
  },
  {
    id: 'excel',
    productId: 'prod-office-2024',
    name: 'Excel',
    left: '62%',
    top: '24%',
    sizeClass: 'w-[68px] h-[68px] sm:w-[82px] sm:h-[82px] lg:w-[92px] lg:h-[92px]',
    ringClass: 'ring-emerald-200/90',
    shadowClass: 'shadow-[0_20px_42px_-10px_rgba(22,163,74,0.3)]',
    glyph: (
      <svg viewBox="0 0 24 24" className="w-10 h-10 sm:w-12 sm:h-12 lg:w-[52px] lg:h-[52px]" aria-hidden="true">
        <rect x="6.5" y="3.5" width="14.5" height="17" rx="2.5" fill="#15803D" />
        <rect x="12.5" y="6.8" width="5.8" height="2.4" rx="0.7" fill="#86EFAC" />
        <rect x="12.5" y="10.8" width="5.8" height="2.4" rx="0.7" fill="#4ADE80" />
        <rect x="12.5" y="14.8" width="5.8" height="2.4" rx="0.7" fill="#86EFAC" />
        <rect x="2.5" y="6" width="11.5" height="12" rx="2.2" fill="#16A34A" />
        <text
          x="8.25"
          y="15.1"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="9"
          fontWeight="800"
          fontFamily="Arial, sans-serif"
        >
          X
        </text>
      </svg>
    ),
  },
  {
    id: 'powerpoint',
    productId: 'prod-office-2021',
    name: 'PowerPoint',
    left: '75%',
    top: '12%',
    sizeClass: 'w-10 h-10 sm:w-[44px] sm:h-[44px] lg:w-[48px] lg:h-[48px]',
    ringClass: 'ring-rose-200/85',
    shadowClass: 'shadow-[0_12px_24px_-8px_rgba(234,88,12,0.24)]',
    glyph: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 sm:w-6 sm:h-6 lg:w-6 lg:h-6" aria-hidden="true">
        <circle cx="13.5" cy="12" r="8" fill="#EA580C" />
        <path d="M13.5 4a8 8 0 0 1 8 8h-8V4z" fill="#FDBA74" />
        <rect x="2.5" y="6" width="11.5" height="12" rx="2.2" fill="#C2410C" />
        <text
          x="8.25"
          y="15.1"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="9"
          fontWeight="800"
          fontFamily="Arial, sans-serif"
        >
          P
        </text>
      </svg>
    ),
  },
  {
    id: 'autocad',
    productId: 'prod-autocad',
    name: 'AutoCAD',
    left: '87%',
    top: '27%',
    sizeClass: 'w-14 h-14 sm:w-[66px] sm:h-[66px] lg:w-[74px] lg:h-[74px]',
    ringClass: 'ring-red-200/90',
    shadowClass: 'shadow-[0_16px_34px_-10px_rgba(220,38,38,0.28)]',
    glyph: (
      <svg viewBox="0 0 24 24" className="w-8 h-8 sm:w-9 sm:h-9 lg:w-10 lg:h-10" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="4.5" fill="#DC2626" />
        <path
          d="M12 6.8L7.4 17.2h2.4l1-2.4h2.4l1 2.4h2.4L12 6.8zm-0.6 6.1L12 10.6l0.6 2.3h-1.2z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  {
    id: 'google',
    productId: 'prod-gmail-storage-100gb',
    name: 'Google',
    left: '90%',
    top: '47%',
    sizeClass: 'w-[46px] h-[46px] sm:w-[54px] sm:h-[54px] lg:w-[60px] lg:h-[60px]',
    ringClass: 'ring-sky-200/85',
    shadowClass: 'shadow-[0_14px_28px_-8px_rgba(59,130,246,0.26)]',
    glyph: (
      <svg viewBox="0 0 24 24" className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8" aria-hidden="true">
        <path
          d="M21.35 12.23c0-.72-.06-1.42-.18-2.09H12v3.96h5.25a4.49 4.49 0 0 1-1.95 2.95v2.45h3.16c1.85-1.7 2.89-4.21 2.89-7.27z"
          fill="#4285F4"
        />
        <path
          d="M12 21.75c2.63 0 4.84-.87 6.46-2.35l-3.16-2.45c-.87.59-1.99.94-3.3.94-2.54 0-4.69-1.71-5.46-4.01H3.28v2.53A9.75 9.75 0 0 0 12 21.75z"
          fill="#34A853"
        />
        <path
          d="M6.54 13.88a5.86 5.86 0 0 1 0-3.76V7.59H3.28a9.76 9.76 0 0 0 0 8.82l3.26-2.53z"
          fill="#FBBC05"
        />
        <path
          d="M12 6.11c1.43 0 2.71.49 3.72 1.46l2.79-2.79C16.83 3.22 14.63 2.25 12 2.25a9.75 9.75 0 0 0-8.72 5.34l3.26 2.53c.77-2.3 2.92-4.01 5.46-4.01z"
          fill="#EA4335"
        />
      </svg>
    ),
  },
];

interface HeroWorkspaceShowcaseProps {
  onSelectProductById?: (productId: string) => void;
}

const DESKTOP_MASK_STYLE: React.CSSProperties = {
  WebkitMaskImage:
    'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.22) 15%, rgba(0,0,0,0.72) 30%, black 46%)',
  maskImage:
    'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.22) 15%, rgba(0,0,0,0.72) 30%, black 46%)',
};

const MOBILE_MASK_STYLE: React.CSSProperties = {
  WebkitMaskImage:
    'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.5) 9%, black 22%)',
  maskImage:
    'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.5) 9%, black 22%)',
};

const FloatingBrandLogosLayer: React.FC<{
  onSelectProductById?: (productId: string) => void;
}> = ({ onSelectProductById }) => (
  <>
    {/* Subtle Gossamer Decorative Curves Behind the Floating Logo Cluster */}
    <svg
      viewBox="0 0 600 420"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none"
      fill="none"
    >
      <path
        d="M 48 164 Q 312 -20 546 196"
        stroke="#38BDF8"
        strokeWidth="1.8"
        strokeDasharray="6 7"
        strokeLinecap="round"
        strokeOpacity="0.34"
      />
      <path
        d="M 110 112 Q 345 14 520 132"
        stroke="#93C5FD"
        strokeWidth="1.4"
        strokeDasharray="4 7"
        strokeLinecap="round"
        strokeOpacity="0.3"
      />
    </svg>

    {/* 7 Varied-Size Clickable Brand Logos Floating Organically Above the Workspace */}
    {FLOATING_BRAND_LOGOS.map((logo) => (
      <button
        key={logo.id}
        type="button"
        title={logo.name}
        aria-label={`View ${logo.name}`}
        onClick={() => onSelectProductById?.(logo.productId)}
        style={{ left: logo.left, top: logo.top }}
        className={`group pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 ${logo.sizeClass} rounded-full bg-white/95 backdrop-blur-md ring-2 ${logo.ringClass} border border-white ${logo.shadowClass} flex items-center justify-center transition-all duration-200 hover:-translate-y-[56%] hover:scale-[1.08] hover:ring-blue-400 hover:shadow-[0_18px_36px_-8px_rgba(37,99,235,0.36)] cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-600`}
      >
        {logo.glyph}
        <span className="pointer-events-none absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-white border border-slate-200 shadow-sm px-2.5 py-0.5 text-[11px] font-semibold text-slate-800 opacity-0 transition-opacity duration-150 group-hover:opacity-100 z-30">
          {logo.name}
        </span>
      </button>
    ))}
  </>
);

const UPPER_WHITE_MIST_MASK_STYLE: React.CSSProperties = {
  WebkitMaskImage:
    'linear-gradient(to bottom, black 0%, black 56%, rgba(0,0,0,0.45) 78%, transparent 100%)',
  maskImage:
    'linear-gradient(to bottom, black 0%, black 56%, rgba(0,0,0,0.45) 78%, transparent 100%)',
};

/**
 * Seamless desktop right-side full-bleed mirror workspace layer + interactive varied-size logos.
 * Anchored seamlessly into the unified white Hero surface with zero middle dividing line.
 */
export const HeroWorkspaceDesktopLayer: React.FC<HeroWorkspaceShowcaseProps> = ({
  onSelectProductById,
}) => {
  return (
    <div className="hidden lg:block absolute inset-0 pointer-events-none select-none overflow-hidden">
      {/* Seamlessly Masked Mirror Workspace Photo Spanning Right 74% (Pure White Left Edge Fades Invisibly) */}
      <div
        className="absolute inset-y-0 right-0 w-[74%]"
        style={DESKTOP_MASK_STYLE}
      >
        <img
          src={heroMirrorWorkspaceImg}
          alt="Inward-angled silver laptop, upright smartphone, potted green plant, and pen cup resting on a seamless mirror-glass reflective surface"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-right-bottom"
        />
        {/* Extra Luminous Pure-White Soft Blur Mist Across Upper Background Behind the Logos */}
        <div
          aria-hidden="true"
          style={UPPER_WHITE_MIST_MASK_STYLE}
          className="absolute inset-x-0 top-0 h-[45%] bg-gradient-to-b from-white/75 via-white/45 to-white/10 backdrop-blur-[8px]"
        />
        {/* Soft pure-white feather only on far-left 28% so left hero text & right scene merge invisibly */}
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-[28%] bg-gradient-to-r from-white via-white/60 to-transparent"
        />
      </div>

      {/* Interactive Varied-Size Brand Logos Aligned Over the Workspace Right 58% */}
      <div className="absolute inset-y-0 right-0 w-[58%] z-20 pointer-events-none">
        <FloatingBrandLogosLayer onSelectProductById={onSelectProductById} />
      </div>
    </div>
  );
};

/**
 * Mobile / Tablet stacked workspace visual with soft top feathering and varied-size logos.
 */
export const HeroWorkspaceMobileShowcase: React.FC<HeroWorkspaceShowcaseProps> = ({
  onSelectProductById,
}) => {
  return (
    <div className="lg:hidden relative w-full h-[310px] sm:h-[380px] overflow-hidden select-none">
      <div className="absolute inset-0" style={MOBILE_MASK_STYLE}>
        <img
          src={heroMirrorWorkspaceImg}
          alt="Inward-angled silver laptop, upright smartphone, potted green plant, and pen cup resting on a seamless mirror-glass reflective surface"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-[76%_bottom]"
        />
        {/* Extra Luminous Pure-White Soft Blur Mist Across Upper Background Behind the Logos */}
        <div
          aria-hidden="true"
          style={UPPER_WHITE_MIST_MASK_STYLE}
          className="absolute inset-x-0 top-0 h-[45%] bg-gradient-to-b from-white/75 via-white/45 to-white/10 backdrop-blur-[8px]"
        />
      </div>

      <div className="relative w-full h-full">
        <FloatingBrandLogosLayer onSelectProductById={onSelectProductById} />
      </div>
    </div>
  );
};
