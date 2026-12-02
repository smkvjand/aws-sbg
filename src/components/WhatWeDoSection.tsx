'use client';

import React from 'react';
import { BUILDER_PILLARS, BuilderPillar } from '../data/communityData';
import { CharmTile } from './Charms';

interface WhatWeDoSectionProps {
  onSelectPillar: (pillar: BuilderPillar) => void;
}

export const WhatWeDoSection: React.FC<WhatWeDoSectionProps> = ({ onSelectPillar }) => {
  return (
    <section
      id="what-we-do"
      className="relative overflow-hidden min-h-[calc(100svh-3.5rem)] md:min-h-[calc(100svh-4rem)] flex flex-col justify-center scroll-mt-14 md:scroll-mt-16 py-14 md:py-16 px-gutter-md md:px-gutter-xl border-b border-outline"
    >
      {/* Random Corner Charm Cluster (Top-Right) */}
      <div
        aria-hidden="true"
        className="hidden lg:grid grid-cols-2 gap-0 absolute top-0 right-0 pointer-events-none"
      >
        <CharmTile
          color="green"
          shape="quarterArc"
          boxClassName="w-11 h-11 xl:w-12 xl:h-12"
          iconClassName="w-6 h-6 xl:w-7 xl:h-7"
        />
        <CharmTile
          color="orange"
          shape="hourglass"
          boxClassName="w-11 h-11 xl:w-12 xl:h-12"
          iconClassName="w-6 h-6 xl:w-7 xl:h-7"
        />
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col gap-gutter-md md:gap-gutter-lg xl:gap-gutter-xl">
        <div className="flex flex-col items-center text-center gap-gutter-xs md:gap-gutter-sm">
          <span className="font-mono text-mono-sm text-charm-purple">WHAT WE DO</span>
          <h2 className="font-headline text-title-lg sm:text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            Designed for hands-on builders.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-sm md:gap-gutter-md xl:gap-gutter-lg items-stretch">
          {BUILDER_PILLARS.map((pillar) => (
            <button
              key={pillar.id}
              type="button"
              onClick={() => onSelectPillar(pillar)}
              className="launch-tile text-left bg-surface-container-low border border-outline rounded-md p-gutter-md md:p-gutter-lg xl:p-gutter-xl flex flex-row md:flex-col items-start md:justify-between gap-gutter-md xl:gap-gutter-lg cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            >
              <CharmTile
                color={pillar.charmColor}
                shape={pillar.charmShape}
                boxClassName="w-10 h-10 md:w-11 md:h-11 xl:w-12 xl:h-12"
                iconClassName="w-6 h-6 xl:w-7 xl:h-7"
                interactive
              />
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-headline text-title-md md:text-title-lg xl:text-headline-md text-on-surface">
                  {pillar.title}
                </h3>
                <p className="text-body-sm md:text-body-md text-on-surface-variant text-pretty">
                  {pillar.description}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
