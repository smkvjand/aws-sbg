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
      className="relative overflow-hidden py-gutter-xl md:py-28 px-gutter-md md:px-gutter-xl border-b border-outline"
    >
      {/* Random Corner Charm Cluster (Top-Right) */}
      <div
        aria-hidden="true"
        className="hidden lg:grid grid-cols-2 gap-0 absolute top-0 right-0 pointer-events-none"
      >
        <CharmTile
          color="green"
          shape="quarterArc"
          boxClassName="w-12 h-12"
          iconClassName="w-7 h-7"
        />
        <CharmTile
          color="orange"
          shape="hourglass"
          boxClassName="w-12 h-12"
          iconClassName="w-7 h-7"
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto flex flex-col gap-gutter-md md:gap-gutter-xl">
        <div className="flex flex-col items-center text-center gap-gutter-sm">
          <span className="font-mono text-mono-sm text-charm-purple">WHAT WE DO</span>
          <h2 className="hidden md:block font-headline text-headline-lg text-on-surface text-balance">
            Designed for hands-on builders.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-sm md:gap-gutter-lg items-stretch">
          {BUILDER_PILLARS.map((pillar) => (
            <button
              key={pillar.id}
              type="button"
              onClick={() => onSelectPillar(pillar)}
              className="launch-tile text-left bg-surface-container-low border border-outline rounded-md p-gutter-md md:p-gutter-xl flex flex-row md:flex-col items-center md:items-start md:justify-between gap-gutter-md md:gap-gutter-xl cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            >
              <CharmTile
                color={pillar.charmColor}
                shape={pillar.charmShape}
                boxClassName="w-10 h-10 md:w-12 md:h-12"
                iconClassName="w-6 h-6 md:w-7 md:h-7"
                interactive
              />
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-headline text-title-md md:text-headline-md text-on-surface">
                  {pillar.title}
                </h3>
                <p className="hidden md:block text-body-md text-on-surface-variant text-pretty">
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
