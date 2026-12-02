import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { COMMUNITY_LINKS } from '../data/communityData';
import { CharmTile, PixelGridBlock } from './Charms';

export const HeroSection: React.FC = () => {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-outline pt-20 pb-24 md:pt-32 md:pb-36 px-gutter-md md:px-gutter-xl launch-ambient-glow"
    >
      {/* MOBILE TOP-RIGHT 2x2 CHARM CLUSTER */}
      <div
        aria-hidden="true"
        className="grid lg:hidden grid-cols-2 gap-0 absolute top-0 right-0 pointer-events-none"
      >
        <CharmTile
          color="orange"
          shape="hourglass"
          boxClassName="w-9 h-9"
          iconClassName="w-5 h-5"
        />
        <CharmTile
          color="purple"
          shape="quarterArc"
          boxClassName="w-9 h-9"
          iconClassName="w-5 h-5"
        />
        <div />
        <CharmTile
          color="pink"
          shape="circle"
          boxClassName="w-9 h-9"
          iconClassName="w-5 h-5"
        />
      </div>

      {/* DESKTOP TOP-RIGHT 3x3 CORNER CLUSTER */}
      <div
        aria-hidden="true"
        className="hidden lg:grid grid-cols-3 gap-0 absolute top-0 right-0 pointer-events-none"
      >
        <div />
        <CharmTile
          color="orange"
          shape="hourglass"
          boxClassName="w-16 h-16"
          iconClassName="w-10 h-10"
        />
        <CharmTile
          color="purple"
          shape="quarterArc"
          boxClassName="w-16 h-16"
          iconClassName="w-10 h-10"
        />
        <CharmTile
          color="green"
          shape="doublePill"
          boxClassName="w-16 h-16"
          iconClassName="w-10 h-10"
        />
        <CharmTile
          color="blue"
          shape="barbell"
          boxClassName="w-16 h-16"
          iconClassName="w-10 h-10"
        />
        <div />
        <div />
        <div />
        <CharmTile
          color="pink"
          shape="circle"
          boxClassName="w-16 h-16"
          iconClassName="w-10 h-10"
        />
      </div>

      {/* DESKTOP TOP-LEFT SCATTERED CHARM PAIR */}
      <div
        aria-hidden="true"
        className="hidden lg:grid grid-cols-2 gap-0 absolute top-16 left-12 pointer-events-none"
      >
        <CharmTile
          color="pink"
          shape="splitCurves"
          boxClassName="w-12 h-12"
          iconClassName="w-7 h-7"
        />
        <div />
        <div />
        <CharmTile
          color="blue"
          shape="fiveDots"
          boxClassName="w-12 h-12"
          iconClassName="w-7 h-7"
        />
      </div>

      {/* MOBILE BOTTOM-LEFT 5x5 PIXEL BLOCK */}
      <div aria-hidden="true" className="lg:hidden absolute bottom-0 left-0 pointer-events-none">
        <PixelGridBlock size={36} />
      </div>

      {/* DESKTOP BOTTOM-LEFT CORNER: 5x5 Pixel Grid Block + Purple Clover */}
      <div
        aria-hidden="true"
        className="hidden lg:flex items-end gap-0 absolute bottom-0 left-0 pointer-events-none"
      >
        <PixelGridBlock size={70} />
        <div className="mb-14">
          <CharmTile
            color="purple"
            shape="clover"
            boxClassName="w-14 h-14"
            iconClassName="w-9 h-9"
          />
        </div>
      </div>

      {/* DESKTOP BOTTOM-RIGHT SCATTERED CHARM */}
      <div
        aria-hidden="true"
        className="hidden lg:flex items-center gap-0 absolute bottom-8 right-24 pointer-events-none"
      >
        <CharmTile
          color="orange"
          shape="waveBrackets"
          boxClassName="w-12 h-12"
          iconClassName="w-7 h-7"
        />
        <div className="mt-12">
          <CharmTile
            color="green"
            shape="quarterArc"
            boxClassName="w-12 h-12"
            iconClassName="w-7 h-7"
          />
        </div>
      </div>

      {/* Centered Keynote Copy */}
      <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center text-center gap-gutter-lg">
        <p className="font-mono text-label-sm md:text-mono-sm text-charm-orange tracking-wider">
          ABV-IIITM GWALIOR · STUDENT CHAPTER
        </p>

        <h1 className="font-display text-display-xl-mobile md:text-display-xl text-on-surface text-balance">
          Build what&apos;s next.
        </h1>

        <p className="text-body-md md:text-body-lg text-on-surface-variant max-w-2xl text-pretty">
          A student-led developer community exploring cloud computing, artificial intelligence,
          and modern software engineering through hands-on creation.
        </p>

        <div className="w-full sm:w-auto flex flex-col sm:flex-row flex-wrap items-center justify-center gap-gutter-sm md:gap-gutter-md pt-gutter-sm">
          <a
            href={COMMUNITY_LINKS.meetup}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary px-gutter-lg py-gutter-sm rounded-full font-body text-body-sm font-semibold whitespace-nowrap transition-transform duration-state-change ease-state-change hover:opacity-90 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <span>Join on Meetup</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>

          <a
            href={COMMUNITY_LINKS.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm bg-surface-container-low text-on-surface border border-outline-strong px-gutter-lg py-gutter-sm rounded-full font-body text-body-sm font-semibold whitespace-nowrap transition-colors duration-state-change ease-state-change hover:bg-surface-container hover:border-on-surface-variant focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <span>WhatsApp Community</span>
            <ArrowUpRight className="w-4 h-4 shrink-0 text-on-surface-variant" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};
