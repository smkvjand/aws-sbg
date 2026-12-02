import React from 'react';
import { CharmTile } from './Charms';

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="relative overflow-hidden min-h-[75svh] md:min-h-[calc(100svh-4rem)] flex flex-col justify-center scroll-mt-14 md:scroll-mt-16 py-16 md:py-20 px-gutter-md md:px-gutter-xl border-b border-outline"
    >
      {/* Mobile Top-Left Charm Accent */}
      <div aria-hidden="true" className="lg:hidden absolute top-0 left-0 pointer-events-none">
        <CharmTile
          color="blue"
          shape="circle"
          boxClassName="w-8 h-8"
          iconClassName="w-5 h-5"
        />
      </div>

      {/* Desktop Corner Charm Accent (Top-Left) */}
      <div
        aria-hidden="true"
        className="hidden lg:flex absolute top-0 left-12 xl:left-16 pointer-events-none"
      >
        <CharmTile
          color="blue"
          shape="circle"
          boxClassName="w-10 h-10 xl:w-11 xl:h-11"
          iconClassName="w-5 h-5 xl:w-6 xl:h-6"
        />
        <div className="mt-10 xl:mt-11">
          <CharmTile
            color="pink"
            shape="barbell"
            boxClassName="w-10 h-10 xl:w-11 xl:h-11"
            iconClassName="w-5 h-5 xl:w-6 xl:h-6"
          />
        </div>
      </div>

      {/* Desktop Corner Charm Accent (Bottom-Right) */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute bottom-0 right-12 pointer-events-none"
      >
        <CharmTile
          color="purple"
          shape="halfCircle"
          boxClassName="w-11 h-11 xl:w-12 xl:h-12"
          iconClassName="w-6 h-6 xl:w-7 xl:h-7"
        />
      </div>

      <div className="relative z-10 w-full max-w-3xl xl:max-w-4xl mx-auto flex flex-col items-center text-center gap-gutter-md md:gap-gutter-lg">
        <span className="font-mono text-mono-sm text-charm-orange">
          <span className="md:hidden">ABOUT</span>
          <span className="hidden md:inline">ABOUT THE COMMUNITY</span>
        </span>
        <h2 className="font-display text-headline-lg-mobile sm:text-headline-lg md:text-display-lg text-on-surface text-balance">
          We don&apos;t just learn technology.{' '}
          <span className="text-on-surface-variant">We build with it.</span>
        </h2>
        <p className="text-body-md md:text-body-lg text-on-surface-variant max-w-xl md:max-w-2xl text-pretty">
          At ABV-IIITM Gwalior, student builders come together to explore AWS cloud architecture,
          artificial intelligence, and real-world software engineering through peer-led
          experimentation.
        </p>
      </div>
    </section>
  );
};
