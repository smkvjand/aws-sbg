import React from 'react';
import { COMMUNITY_LINKS } from '../data/communityData';
import { BuilderGroupLogo } from './BuilderGroupLogo';

const SNOWFLAKES = Array.from({ length: 24 }, (_, s) => ({
  id: s,
  size: 2 + (s % 3) * 1.5,
  leftPct: (s * 13 + 3) % 98,
  duration: 5 + (s % 4) * 1.6,
  delay: -(s * 0.7),
  driftX: (s % 2 === 0 ? 1 : -1) * 14,
  mobileVisible: s < 12,
}));

export const ChristmasFooter: React.FC = () => {
  return (
    <footer className="relative bg-surface-container-low text-on-surface overflow-hidden">
      {/* Modular Seasonal Component */}
      <div
        id="seasonal-christmas-top"
        data-seasonal-theme="christmas"
        aria-hidden="true"
        className="relative w-full h-20 md:h-32 pointer-events-none overflow-hidden"
      >
        {/* Falling Snowflakes */}
        <div id="christmas-snow-layer" className="absolute inset-0 pointer-events-none">
          {SNOWFLAKES.map((flake) => (
            <div
              key={flake.id}
              className={`snowflake-particle absolute top-0 rounded-full bg-on-surface ${
                flake.mobileVisible ? '' : 'hidden md:block'
              }`}
              style={
                {
                  width: `${flake.size}px`,
                  height: `${flake.size}px`,
                  left: `${flake.leftPct}%`,
                  '--snow-dur': `${flake.duration}s`,
                  '--snow-delay': `${flake.delay}s`,
                  '--snow-x': `${flake.driftX}px`,
                } as React.CSSProperties
              }
            />
          ))}
        </div>

        {/* Snow Drift Accumulating Directly Along the Top Seam */}
        <svg
          className="w-full h-8 md:h-14 absolute top-0 left-0"
          preserveAspectRatio="none"
          viewBox="0 0 1280 56"
          fill="none"
        >
          <line x1="0" y1="0.5" x2="1280" y2="0.5" stroke="#26262E" strokeWidth="1" />
          <path
            d="M0 0 L1280 0 L1280 18 Q 1120 34, 960 16 T 640 24 T 320 14 T 0 22 Z"
            fill="#E5E1E6"
          />
          <path
            d="M0 0 L1280 0 L1280 10 Q 1080 22, 880 10 T 460 16 T 0 12 Z"
            fill="#F4F4F6"
          />
        </svg>

        {/* Subtle Seasonal Lights */}
        <svg
          className="hidden md:block w-full h-8 absolute top-2 left-0"
          preserveAspectRatio="none"
          viewBox="0 0 1280 32"
          fill="none"
        >
          <circle cx="90" cy="14" r="3" fill="#F26C29" />
          <circle cx="260" cy="16" r="3" fill="#8CE063" />
          <circle cx="440" cy="12" r="3" fill="#4D8EFF" />
          <circle cx="640" cy="18" r="3" fill="#EC5B83" />
          <circle cx="840" cy="13" r="3" fill="#A864F2" />
          <circle cx="1020" cy="16" r="3" fill="#F26C29" />
          <circle cx="1190" cy="12" r="3" fill="#8CE063" />
        </svg>

        {/* Animated Santa Sleigh + Reindeer Travelling Left to Right */}
        <div className="santa-sleigh-track absolute top-0 md:top-1 left-0">
          <svg
            className="w-[140px] h-[44px] md:w-[210px] md:h-[64px]"
            viewBox="0 0 210 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M74 34 L126 30"
              stroke="#ADAAAE"
              strokeWidth="1.2"
              strokeDasharray="3 2"
            />
            <g transform="translate(125, 16)">
              <ellipse cx="26" cy="22" rx="13" ry="7" fill="#8C7167" />
              <rect x="34" y="10" width="6" height="14" rx="3" fill="#8C7167" />
              <ellipse cx="42" cy="11" rx="6" ry="4.5" fill="#8C7167" />
              <circle cx="48" cy="11" r="2.6" fill="#FF5449" />
              <path
                d="M38 7 L34 1 M38 7 L41 2 M36 4 L32 4"
                stroke="#E0C0B3"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <path
                d="M17 27 L14 38 M23 27 L25 38 M32 27 L35 38 M36 27 L41 37"
                stroke="#8C7167"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <circle cx="13" cy="20" r="2.2" fill="#F4F4F6" />
            </g>
            <g transform="translate(8, 12)">
              <path
                d="M4 46 H58 C64 46 67 41 64 37"
                stroke="#F26C29"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <path d="M16 46 V39 M44 46 V39" stroke="#F26C29" strokeWidth="2" />
              <path
                d="M8 24 C8 36 16 40 32 40 H54 C58 40 60 32 54 28 H36 C28 28 24 22 16 22 H8 Z"
                fill="#EC5B83"
              />
              <circle cx="30" cy="20" r="7" fill="#FF5449" />
              <circle cx="30" cy="11" r="5" fill="#FDDBCE" />
              <path d="M25 12 C25 17 35 17 35 12 Z" fill="#F4F4F6" />
              <path d="M24 9 L30 2 L36 9 Z" fill="#FF5449" />
              <circle cx="30" cy="2" r="2" fill="#F4F4F6" />
              <circle cx="17" cy="22" r="6" fill="#8CE063" />
            </g>
          </svg>
        </div>
      </div>

      {/* Clean Footer Bar */}
      <div className="relative z-10 max-w-6xl mx-auto px-gutter-md md:px-gutter-xl pb-gutter-lg md:pb-gutter-xl pt-gutter-xs md:pt-gutter-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
        <div className="flex flex-col gap-gutter-sm">
          <BuilderGroupLogo compactOnMobile size="sm" />
          <p className="text-body-sm text-on-surface-variant">
            Independent student-led developer community · ABV-IIITM Gwalior ·{' '}
            <a
              href={`mailto:${COMMUNITY_LINKS.email}`}
              className="text-on-surface hover:text-primary transition-colors duration-state-change"
            >
              {COMMUNITY_LINKS.email}
            </a>
          </p>
        </div>

        <nav aria-label="Footer Navigation" className="flex flex-wrap gap-x-gutter-lg gap-y-gutter-sm">
          <a
            href="#home"
            className="text-body-sm text-on-surface-variant hover:text-on-surface transition-colors duration-state-change"
          >
            Home
          </a>
          <a
            href="#about"
            className="text-body-sm text-on-surface-variant hover:text-on-surface transition-colors duration-state-change"
          >
            About
          </a>
          <a
            href="#what-we-do"
            className="text-body-sm text-on-surface-variant hover:text-on-surface transition-colors duration-state-change"
          >
            What We Do
          </a>
          <a
            href="#sessions"
            className="text-body-sm text-on-surface-variant hover:text-on-surface transition-colors duration-state-change"
          >
            Sessions
          </a>
          <a
            href={`mailto:${COMMUNITY_LINKS.email}`}
            className="text-body-sm text-on-surface-variant hover:text-primary transition-colors duration-state-change"
          >
            Email
          </a>
          <a
            href={COMMUNITY_LINKS.meetup}
            target="_blank"
            rel="noopener noreferrer"
            className="text-body-sm text-primary hover:underline transition-colors duration-state-change"
          >
            Meetup
          </a>
          <a
            href={COMMUNITY_LINKS.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="text-body-sm text-charm-green hover:underline transition-colors duration-state-change"
          >
            WhatsApp
          </a>
        </nav>
      </div>
    </footer>
  );
};
