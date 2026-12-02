import React from 'react';
import { PixelGridBlock } from './Charms';

interface BuilderGroupLogoProps {
  compactOnMobile?: boolean;
  size?: 'sm' | 'md';
}

export const BuilderGroupLogo: React.FC<BuilderGroupLogoProps> = ({
  compactOnMobile = false,
  size = 'sm',
}) => {
  const mosaicSize = size === 'md' ? 34 : 28;

  return (
    <span className="inline-flex items-center gap-2.5 sm:gap-3 shrink-0 whitespace-nowrap select-none">
      {/* AWS Wordmark + Orange Smile */}
      <span className="inline-flex flex-col items-center justify-center leading-none">
        <span
          className={`font-sans font-bold tracking-tight text-on-surface leading-none ${
            size === 'md' ? 'text-[19px]' : 'text-[16px]'
          }`}
        >
          aws
        </span>
        <svg
          width={size === 'md' ? 30 : 25}
          height={size === 'md' ? 9 : 7}
          viewBox="0 0 32 10"
          fill="none"
          aria-hidden="true"
          className="mt-0.5"
        >
          <path
            d="M2.5 2.5C9.5 7.8 20.5 7.8 27.5 3.2"
            stroke="#F26C29"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
          <path
            d="M25.2 1.8L29.2 2.7L27.4 6.4"
            stroke="#F26C29"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>

      {/* 5x5 Colorful Pixel Mosaic Block matching reference attachment */}
      <span className="inline-flex shrink-0 overflow-hidden">
        <PixelGridBlock size={mosaicSize} />
      </span>

      {/* Monospace "Student Builder Group" lockup */}
      <span
        className={`font-mono font-medium tracking-[-0.02em] text-on-surface whitespace-nowrap ${
          size === 'md'
            ? 'text-[16px] sm:text-[18px]'
            : compactOnMobile
              ? 'text-[13px] sm:text-[15px]'
              : 'text-[15px]'
        }`}
      >
        Student Builder Group
      </span>
    </span>
  );
};
