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
  return (
    <span className="inline-flex items-center gap-1.5 sm:gap-2.5 shrink-0 whitespace-nowrap select-none">
      {/* AWS Wordmark + Orange Smile */}
      <span className="inline-flex flex-col items-center justify-center leading-none">
        <span
          className={`font-sans font-bold tracking-tight text-on-surface leading-none ${
            size === 'md'
              ? 'text-[18px] sm:text-[19px]'
              : compactOnMobile
                ? 'text-[14px] sm:text-[16px]'
                : 'text-[16px]'
          }`}
        >
          aws
        </span>
        <svg
          width={size === 'md' ? 30 : 24}
          height={size === 'md' ? 9 : 7}
          viewBox="0 0 32 10"
          fill="none"
          aria-hidden="true"
          className="mt-0.5 w-[20px] sm:w-[25px] h-auto"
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

      {/* 5x5 Colorful Pixel Mosaic Block */}
      <span
        className={`inline-flex shrink-0 overflow-hidden ${
          size === 'md'
            ? 'w-[30px] h-[30px] sm:w-[34px] sm:h-[34px]'
            : compactOnMobile
              ? 'w-[22px] h-[22px] sm:w-[28px] sm:h-[28px]'
              : 'w-[28px] h-[28px]'
        }`}
      >
        <PixelGridBlock className="w-full h-full" />
      </span>

      {/* Monospace "Student Builder Group" lockup */}
      <span
        className={`font-mono font-medium tracking-[-0.02em] text-on-surface whitespace-nowrap ${
          size === 'md'
            ? 'text-[15px] sm:text-[18px]'
            : compactOnMobile
              ? 'text-[11.5px] sm:text-[15px]'
              : 'text-[15px]'
        }`}
      >
        Student Builder Group
      </span>
    </span>
  );
};
