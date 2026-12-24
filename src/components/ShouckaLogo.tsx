import React from 'react';

interface ShouckaLogoProps {
  compact?: boolean;
  centered?: boolean;
  inverted?: boolean;
  className?: string;
}

/**
 * Official Shoucka shield-and-leaf geometric emblem rendered in the brand palette:
 * - Royal Navy: #1E265C
 * - Gold / Mustard: #FDB913
 * - Soft Ivory: #FFF9E9
 */
const ShouckaShieldEmblem: React.FC<{
  strokeColor: string;
  fillColor?: string;
  className?: string;
}> = ({ strokeColor, fillColor = 'none', className = 'w-9 h-10' }) => (
  <svg
    viewBox="0 0 48 52"
    fill="none"
    aria-hidden="true"
    className={`shrink-0 ${className}`}
  >
    {/* Flat-top rounded U-bottom shield */}
    <path
      d="M7 6H41V27C41 37.8 33.4 45.2 24 46.5C14.6 45.2 7 37.8 7 27V6Z"
      stroke={strokeColor}
      strokeWidth="3.2"
      strokeLinejoin="miter"
      fill={fillColor}
    />
    {/* Iconic asymmetric diagonal leaf-rib curving from top-left down-right */}
    <path
      d="M15 6L27.5 34.5L32.8 44"
      stroke={strokeColor}
      strokeWidth="2.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Upper-right sweeping leaf blade */}
    <path
      d="M15 6C24 14 29 22 30.8 32.5L40.5 30.2"
      stroke={strokeColor}
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Left lower diagonal botanical cut */}
    <path
      d="M7.5 22.5L25.5 29"
      stroke={strokeColor}
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    {/* Inner crisp secondary leaf branch */}
    <path
      d="M21.5 31.5L13 38.5"
      stroke={strokeColor}
      strokeWidth="2.4"
      strokeLinecap="round"
    />
  </svg>
);

export const ShouckaLogo: React.FC<ShouckaLogoProps> = ({
  compact = false,
  centered = false,
  inverted = false,
  className = '',
}) => {
  const textPrimary = inverted ? 'text-[#FBFFFF]' : 'text-[#1E265C]';
  const textSub = inverted ? 'text-[#FDB913]' : 'text-[#9A6A00]';
  // On inverted (royal navy #1E265C) surfaces, shield shines in vibrant brand mustard #FDB913
  // On light surfaces (#FBFFFF / #FFF9E9), shield renders in royal navy #1E265C (matching the brand board)
  const shieldStroke = inverted ? '#FDB913' : '#1E265C';
  const shieldFill = inverted ? '#263070' : '#FFF9E9';

  if (centered) {
    return (
      <span className={`inline-flex flex-col items-center justify-center select-none leading-none ${className}`}>
        <ShouckaShieldEmblem
          strokeColor={shieldStroke}
          fillColor={shieldFill}
          className="w-9 h-10 mb-1"
        />
        <span className={`text-[17px] font-black tracking-tight ${textPrimary}`}>
          گالری شوکا
        </span>
        <span
          dir="ltr"
          className={`font-['Plus_Jakarta_Sans','IRANYekan',sans-serif] text-[8.5px] font-bold tracking-[0.14em] uppercase mt-1 ${textSub}`}
        >
          Shoucka Jewelry
        </span>
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <ShouckaShieldEmblem
        strokeColor={shieldStroke}
        fillColor={shieldFill}
        className={compact ? 'w-8 h-9' : 'w-9 h-10 sm:w-10 sm:h-11'}
      />
      <span className="flex flex-col leading-none text-right">
        <span
          className={
            compact
              ? `text-base font-black tracking-tight ${textPrimary}`
              : `text-lg sm:text-xl font-black tracking-tight ${textPrimary}`
          }
        >
          شوکا
        </span>
        <span
          dir="ltr"
          className={
            compact
              ? `font-['Plus_Jakarta_Sans','IRANYekan',sans-serif] text-[9.5px] font-bold tracking-[0.14em] mt-0.5 ${textSub}`
              : `font-['Plus_Jakarta_Sans','IRANYekan',sans-serif] text-[10.5px] font-bold tracking-[0.16em] mt-1 ${textSub}`
          }
        >
          Shoucka
        </span>
      </span>
    </span>
  );
};
