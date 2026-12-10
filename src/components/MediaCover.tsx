import React, { useState } from 'react';
import {
  BookOpen,
  Camera,
  Cloud,
  Cpu,
  Download,
  HardDrive,
  Headphones,
  Layers,
  Music,
  Palette,
  Send,
  Sparkles,
  Tablet,
  Video,
  Wand2,
} from 'lucide-react';
import type { VisualArtwork } from '../data/catalog';

interface MediaCoverProps {
  visual: VisualArtwork;
  alt: string;
  size?: 'card' | 'detail';
  variantPreview?: 'default' | 'license' | 'specs';
}

const PALETTE_STYLES: Record<
  VisualArtwork['palette'],
  { bg: string; orbA: string; orbB: string; ring: string; ink: string; accent: string }
> = {
  sky: {
    bg: 'from-[#EFF8FF] via-[#F5F9FF] to-[#EEF2FF]',
    orbA: 'bg-sky-300/45',
    orbB: 'bg-violet-300/35',
    ring: 'border-sky-300/70',
    ink: 'text-sky-900',
    accent: 'from-sky-500 to-indigo-600',
  },
  violet: {
    bg: 'from-[#F5F3FF] via-[#FAF7FF] to-[#EFF8FF]',
    orbA: 'bg-purple-300/45',
    orbB: 'bg-sky-300/35',
    ring: 'border-violet-300/70',
    ink: 'text-violet-950',
    accent: 'from-violet-500 to-purple-600',
  },
  indigo: {
    bg: 'from-[#EEF2FF] via-[#F6F8FF] to-[#F3E8FF]',
    orbA: 'bg-indigo-300/40',
    orbB: 'bg-sky-300/40',
    ring: 'border-indigo-300/70',
    ink: 'text-indigo-950',
    accent: 'from-sky-500 via-indigo-500 to-purple-600',
  },
  cyan: {
    bg: 'from-[#ECFEFF] via-[#F2FAFF] to-[#EEF2FF]',
    orbA: 'bg-cyan-300/45',
    orbB: 'bg-indigo-300/35',
    ring: 'border-cyan-300/70',
    ink: 'text-cyan-950',
    accent: 'from-cyan-500 to-indigo-600',
  },
  lavender: {
    bg: 'from-[#F3E8FF] via-[#F8F5FF] to-[#E0F2FE]',
    orbA: 'bg-fuchsia-300/35',
    orbB: 'bg-sky-300/40',
    ring: 'border-purple-300/70',
    ink: 'text-purple-950',
    accent: 'from-purple-500 to-sky-500',
  },
  cobalt: {
    bg: 'from-[#EFF6FF] via-[#F5F7FF] to-[#F5F3FF]',
    orbA: 'bg-blue-300/40',
    orbB: 'bg-purple-300/35',
    ring: 'border-blue-300/70',
    ink: 'text-blue-950',
    accent: 'from-blue-500 to-violet-600',
  },
};

function RenderIcon({ iconKey, className }: { iconKey: VisualArtwork['iconKey']; className?: string }) {
  const props = { className: className ?? 'w-6 h-6', strokeWidth: 1.85 };
  switch (iconKey) {
    case 'layers':
      return <Layers {...props} />;
    case 'sparkles':
      return <Sparkles {...props} />;
    case 'wand':
      return <Wand2 {...props} />;
    case 'cpu':
      return <Cpu {...props} />;
    case 'camera':
      return <Camera {...props} />;
    case 'video':
      return <Video {...props} />;
    case 'palette':
      return <Palette {...props} />;
    case 'music':
      return <Music {...props} />;
    case 'send':
      return <Send {...props} />;
    case 'cloud':
      return <Cloud {...props} />;
    case 'headphones':
      return <Headphones {...props} />;
    case 'tablet':
      return <Tablet {...props} />;
    case 'harddrive':
      return <HardDrive {...props} />;
    case 'download':
      return <Download {...props} />;
    case 'book':
      return <BookOpen {...props} />;
  }
}

export const MediaCover: React.FC<MediaCoverProps> = ({
  visual,
  alt,
  size = 'card',
  variantPreview = 'default',
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const style = PALETTE_STYLES[visual.palette];
  const showImage = Boolean(visual.image) && !imgFailed && variantPreview === 'default';

  if (showImage && visual.image) {
    const isContain = visual.imageFit === 'contain';
    return (
      <div
        className={`relative w-full h-full overflow-hidden select-none ${
          isContain ? 'bg-white flex items-center justify-center p-2' : 'bg-slate-100'
        }`}
      >
        <img
          src={visual.image}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
          className={`w-full h-full transition-transform duration-500 ease-out group-hover:scale-105 ${
            isContain ? 'object-contain' : 'object-cover'
          }`}
        />
        {!isContain && (
          <div className="absolute inset-0 bg-gradient-to-tr from-sky-500/10 via-transparent to-purple-500/10 pointer-events-none" />
        )}
      </div>
    );
  }

  // Secondary Product Detail Gallery View: Frosted Digital License Card Preview
  if (variantPreview === 'license') {
    return (
      <div
        className={`relative w-full h-full overflow-hidden bg-gradient-to-br ${style.bg} flex items-center justify-center p-6 select-none`}
      >
        <div className={`absolute -top-12 -left-10 w-44 h-44 rounded-full blur-3xl ${style.orbA}`} />
        <div className={`absolute -bottom-12 -right-10 w-48 h-48 rounded-full blur-3xl ${style.orbB}`} />
        <div className="relative w-full max-w-[280px] rounded-2xl bg-white/80 backdrop-blur-md border border-white shadow-[0_18px_40px_-14px_rgba(79,70,229,0.28)] p-5">
          <div className="flex items-center justify-between mb-5">
            <div
              className={`w-10 h-10 rounded-xl bg-gradient-to-br ${style.accent} text-white flex items-center justify-center shadow-md`}
            >
              <RenderIcon iconKey={visual.iconKey} className="w-5 h-5" />
            </div>
            <span className="font-mono text-[11px] font-semibold tracking-wider text-indigo-600">
              OFFICIAL KEY
            </span>
          </div>
          <div className="font-display text-lg font-bold text-slate-900 leading-tight">
            {visual.tagline}
          </div>
          <div className="mt-4 pt-3 border-t border-slate-200/80 flex items-center justify-between text-xs text-slate-500 font-mono">
            <span>KST-••••-8421</span>
            <span className="text-sky-600 font-semibold">VERIFIED</span>
          </div>
        </div>
      </div>
    );
  }

  // Third Product Detail Gallery View: Clean Technical Delivery Spec Card
  if (variantPreview === 'specs') {
    return (
      <div
        className={`relative w-full h-full overflow-hidden bg-gradient-to-br ${style.bg} flex items-center justify-center p-6 select-none`}
      >
        <div className={`absolute top-0 right-0 w-44 h-44 rounded-full blur-3xl ${style.orbB}`} />
        <div className={`absolute bottom-0 left-0 w-44 h-44 rounded-full blur-3xl ${style.orbA}`} />
        <div className="relative w-full max-w-[290px] rounded-2xl bg-white/85 backdrop-blur-md border border-white/90 shadow-[0_14px_34px_-12px_rgba(14,165,233,0.24)] p-5 space-y-3">
          <div className="flex items-center gap-3">
            <div
              className={`w-9 h-9 rounded-lg bg-gradient-to-br ${style.accent} text-white flex items-center justify-center`}
            >
              <RenderIcon iconKey={visual.iconKey} className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs text-slate-500">Fulfillment Guarantee</div>
              <div className="font-display text-sm font-bold text-slate-900">KS Tech Official Care</div>
            </div>
          </div>
          <div className="space-y-2 pt-2 border-t border-slate-200/70 text-xs text-slate-600">
            <div className="flex justify-between">
              <span className="text-slate-500">Activation</span>
              <span className="font-medium text-slate-900">Official & Private</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Support</span>
              <span className="font-medium text-slate-900">Yangon Team · Daily</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Warranty</span>
              <span className="font-medium text-indigo-600">Full Term Covered</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Bespoke Studio Geometric Software Cover Artwork (for items without photo or fallback)
  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-gradient-to-br ${style.bg} flex flex-col items-center justify-center p-4 select-none`}
    >
      {/* Subtle geometric grid & neon prismatic ambient glow */}
      <div
        className="absolute inset-0 opacity-[0.28]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(99, 102, 241, 0.25) 1px, transparent 0)',
          backgroundSize: '18px 18px',
        }}
      />
      <div
        className={`absolute -top-10 -left-10 w-32 h-32 rounded-full blur-2xl ${style.orbA} transition-transform duration-500 group-hover:scale-125`}
      />
      <div
        className={`absolute -bottom-10 -right-10 w-36 h-36 rounded-full blur-2xl ${style.orbB} transition-transform duration-500 group-hover:scale-125`}
      />

      {/* Frosted 3D Glass Tile */}
      <div
        className={`relative z-10 flex flex-col items-center justify-center rounded-2xl bg-white/80 backdrop-blur-md border ${style.ring} shadow-[0_12px_28px_-10px_rgba(79,70,229,0.28)] transition-transform duration-300 ease-out group-hover:-translate-y-1 group-hover:scale-[1.03] ${
          size === 'detail' ? 'px-9 py-7' : 'px-5 py-3.5'
        }`}
      >
        <div
          className={`flex items-center justify-center rounded-xl bg-gradient-to-br ${style.accent} text-white shadow-[0_6px_18px_-4px_rgba(79,70,229,0.5)] ${
            size === 'detail' ? 'w-16 h-16 mb-3' : 'w-11 h-11 mb-2'
          }`}
        >
          <RenderIcon iconKey={visual.iconKey} className={size === 'detail' ? 'w-8 h-8' : 'w-5 h-5'} />
        </div>
        <span
          className={`font-display font-extrabold tracking-tight ${style.ink} ${
            size === 'detail' ? 'text-xl' : 'text-sm'
          }`}
        >
          {visual.monogram}
        </span>
      </div>

      {/* Subtle Bottom Label */}
      <span
        className={`relative z-10 mt-2.5 font-medium tracking-tight text-slate-600 text-center line-clamp-1 ${
          size === 'detail' ? 'text-sm' : 'text-[11px]'
        }`}
      >
        {visual.tagline}
      </span>
    </div>
  );
};
