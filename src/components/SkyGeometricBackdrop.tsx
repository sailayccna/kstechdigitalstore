import React from 'react';

/**
 * Pure CSS + inline SVG geometric sky-blue background inspired by soft sweeping
 * azure waves, diagonal hatched circles, clean rings, and minimalist plus grids.
 * Fixed behind page content; scales crisply at any viewport resolution.
 */
export const SkyGeometricBackdrop: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 pointer-events-none select-none overflow-hidden"
      style={{
        backgroundColor: '#98d6f0',
        backgroundImage: [
          'radial-gradient(66% 58% at 24% 8%, #d7effb 0%, #c6e9fa 46%, rgba(198, 233, 250, 0) 76%)',
          'radial-gradient(48% 48% at 0% 100%, #0284c7 0%, #1ea0de 34%, rgba(30, 160, 222, 0) 72%)',
          'radial-gradient(52% 44% at 96% 100%, #5bb8e6 0%, rgba(91, 184, 230, 0) 72%)',
          'linear-gradient(135deg, #c9ebfa 0%, #9fd8f1 48%, #7ecae9 100%)',
        ].join(', '),
      }}
    >
      {/* Full-viewport scalable vector geometric shapes */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full"
        fill="none"
      >
        <defs>
          {/* Soft diagonal sky hatch pattern (top & side circles) */}
          <pattern
            id="ks-hatch-light"
            width="14"
            height="14"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(-45)"
          >
            <line
              x1="0"
              y1="0"
              x2="0"
              y2="14"
              stroke="#67b8df"
              strokeWidth="2.6"
              strokeOpacity="0.62"
            />
          </pattern>

          {/* Deeper azure diagonal hatch pattern (bottom circle) */}
          <pattern
            id="ks-hatch-deep"
            width="14"
            height="14"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(-45)"
          >
            <line
              x1="0"
              y1="0"
              x2="0"
              y2="14"
              stroke="#0284c7"
              strokeWidth="2.8"
              strokeOpacity="0.62"
            />
          </pattern>

          {/* Soft organic wave blur filter */}
          <filter id="ks-wave-blur" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="38" />
          </filter>
        </defs>

        {/* Sweeping upper-left luminous ice-blue organic wave */}
        <path
          d="M-80,-60 L1140,-60 C960,260 640,460 220,470 C40,474 -40,410 -80,360 Z"
          fill="#d6effb"
          fillOpacity="0.72"
          filter="url(#ks-wave-blur)"
        />

        {/* Lower-left sweeping cerulean diagonal glow */}
        <path
          d="M-120,440 C120,620 280,760 470,960 L-120,960 Z"
          fill="#0288d1"
          fillOpacity="0.52"
          filter="url(#ks-wave-blur)"
        />

        {/* Top center-left diagonal hatched circle */}
        <circle cx="670" cy="18" r="168" fill="url(#ks-hatch-light)" />

        {/* Left edge diagonal hatched circle */}
        <circle cx="-12" cy="405" r="142" fill="url(#ks-hatch-light)" />

        {/* Mid-left open C-shaped arc ring */}
        <circle
          cx="228"
          cy="412"
          r="34"
          stroke="#72bfe3"
          strokeWidth="12"
          strokeLinecap="butt"
          strokeDasharray="162 56"
          transform="rotate(-90 228 412)"
          strokeOpacity="0.82"
        />

        {/* Right edge diagonal hatched circle */}
        <circle cx="1455" cy="680" r="138" fill="url(#ks-hatch-light)" />

        {/* Lower-right small open C-shaped pale arc ring */}
        <circle
          cx="1272"
          cy="712"
          r="34"
          stroke="#d9f2fc"
          strokeWidth="12"
          strokeLinecap="butt"
          strokeDasharray="162 56"
          transform="rotate(-90 1272 712)"
          strokeOpacity="0.88"
        />

        {/* Bottom center-right deeper blue diagonal hatched circle */}
        <circle cx="968" cy="925" r="152" fill="url(#ks-hatch-deep)" />

        {/* Top-center minimalist 2×4 white plus (+) grid */}
        <g stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" strokeOpacity="0.88">
          {[0, 1, 2, 3].map((col) =>
            [0, 1].map((row) => {
              const cx = 740 + col * 40;
              const cy = 78 + row * 40;
              return (
                <g key={`top-plus-${col}-${row}`}>
                  <line x1={cx - 7} y1={cy} x2={cx + 7} y2={cy} />
                  <line x1={cx} y1={cy - 7} x2={cx} y2={cy + 7} />
                </g>
              );
            })
          )}
        </g>

        {/* Bottom-left minimalist 2×4 white plus (+) grid */}
        <g stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" strokeOpacity="0.9">
          {[0, 1, 2, 3].map((col) =>
            [0, 1].map((row) => {
              const cx = 128 + col * 42;
              const cy = 742 + row * 42;
              return (
                <g key={`bot-plus-${col}-${row}`}>
                  <line x1={cx - 7} y1={cy} x2={cx + 7} y2={cy} />
                  <line x1={cx} y1={cy - 7} x2={cx} y2={cy + 7} />
                </g>
              );
            })
          )}
        </g>
      </svg>
    </div>
  );
};
