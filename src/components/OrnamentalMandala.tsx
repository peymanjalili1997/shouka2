import React from 'react';

interface OrnamentalMandalaProps {
  className?: string;
}

/**
 * Delicate geometric fine-line rosette inspired by Persian jewelry filigree
 * for subtle edge framing on light architectural bands.
 */
export const OrnamentalMandala: React.FC<OrnamentalMandalaProps> = ({ className = '' }) => (
  <svg
    viewBox="0 0 320 320"
    fill="none"
    aria-hidden="true"
    className={`pointer-events-none select-none ${className}`}
  >
    <g stroke="currentColor" strokeWidth="0.9">
      <circle cx="160" cy="160" r="146" opacity="0.45" />
      <circle cx="160" cy="160" r="126" opacity="0.35" strokeDasharray="3 5" />
      <circle cx="160" cy="160" r="98" opacity="0.4" />
      <circle cx="160" cy="160" r="68" opacity="0.35" />
      <circle cx="160" cy="160" r="34" opacity="0.4" />
      {Array.from({ length: 16 }).map((_, i) => (
        <g key={i} transform={`rotate(${i * 22.5} 160 160)`}>
          <path
            d="M160 14C178 48 188 76 160 106C132 76 142 48 160 14Z"
            opacity="0.36"
          />
          <path
            d="M160 44C170 64 172 80 160 96C148 80 150 64 160 44Z"
            opacity="0.28"
          />
          <circle cx="160" cy="24" r="3" opacity="0.42" />
        </g>
      ))}
      {Array.from({ length: 8 }).map((_, i) => (
        <g key={`inner-${i}`} transform={`rotate(${i * 45 + 22.5} 160 160)`}>
          <path
            d="M160 98C176 116 176 138 160 152C144 138 144 116 160 98Z"
            opacity="0.35"
          />
        </g>
      ))}
    </g>
  </svg>
);

export const GoldFlourishDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 220 20"
    fill="none"
    aria-hidden="true"
    className={`w-44 h-5 text-[#FDB913] ${className}`}
  >
    <path
      d="M8 10H82M138 10H212"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinecap="round"
      opacity="0.55"
    />
    <path
      d="M90 10C96 3 104 3 110 10C116 17 124 17 130 10C124 3 116 3 110 10C104 17 96 17 90 10Z"
      stroke="currentColor"
      strokeWidth="1.2"
      fill="none"
    />
    <circle cx="110" cy="10" r="2.2" fill="currentColor" />
    <circle cx="82" cy="10" r="1.5" fill="currentColor" opacity="0.7" />
    <circle cx="138" cy="10" r="1.5" fill="currentColor" opacity="0.7" />
  </svg>
);
