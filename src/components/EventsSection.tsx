'use client';

import React, { useState } from 'react';
import { ArrowUpRight, Calendar, MessageCircle } from 'lucide-react';
import { COMMUNITY_LINKS } from '../data/communityData';
import { CharmTile } from './Charms';

export const EventsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'upcoming' | 'previous'>('upcoming');

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      setActiveTab((prev) => (prev === 'upcoming' ? 'previous' : 'upcoming'));
    }
  };

  return (
    <section
      id="sessions"
      className="relative overflow-hidden min-h-[calc(100svh-14rem)] md:min-h-[calc(100svh-17rem)] flex flex-col justify-center scroll-mt-14 md:scroll-mt-16 py-12 md:py-16 px-gutter-md md:px-gutter-xl"
    >
      {/* Corner Charm Cluster (Bottom-Left sitting right above snow border) */}
      <div
        aria-hidden="true"
        className="hidden lg:flex items-end gap-0 absolute bottom-0 left-0 pointer-events-none"
      >
        <CharmTile
          color="pink"
          shape="barbell"
          boxClassName="w-12 h-12"
          iconClassName="w-7 h-7"
        />
        <CharmTile
          color="blue"
          shape="fiveDots"
          boxClassName="w-12 h-12"
          iconClassName="w-7 h-7"
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto flex flex-col gap-gutter-lg md:gap-gutter-xl">
        {/* Header & Accessible Tab Switcher */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <div>
            <span className="font-mono text-mono-sm text-charm-blue">SESSIONS</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface mt-gutter-xs">
              Sessions &amp; Build Jams
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Session categories"
            onKeyDown={handleTabKeyDown}
            className="inline-flex p-gutter-xs rounded-full border border-outline bg-surface-container-low self-start"
          >
            <button
              role="tab"
              id="tab-upcoming"
              type="button"
              aria-selected={activeTab === 'upcoming'}
              aria-controls="panel-upcoming"
              tabIndex={activeTab === 'upcoming' ? 0 : -1}
              onClick={() => setActiveTab('upcoming')}
              className={`px-gutter-md py-gutter-xs rounded-full font-body text-body-sm font-semibold whitespace-nowrap transition-colors duration-state-change cursor-pointer ${
                activeTab === 'upcoming'
                  ? 'bg-primary text-on-primary'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Upcoming
            </button>
            <button
              role="tab"
              id="tab-previous"
              type="button"
              aria-selected={activeTab === 'previous'}
              aria-controls="panel-previous"
              tabIndex={activeTab === 'previous' ? 0 : -1}
              onClick={() => setActiveTab('previous')}
              className={`px-gutter-md py-gutter-xs rounded-full font-body text-body-sm font-semibold whitespace-nowrap transition-colors duration-state-change cursor-pointer ${
                activeTab === 'previous'
                  ? 'bg-primary text-on-primary'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Previous
            </button>
          </div>
        </div>

        {/* Upcoming Panel: Honest New-Chapter State + Official Meetup & WhatsApp Links */}
        <div
          role="tabpanel"
          id="panel-upcoming"
          aria-labelledby="tab-upcoming"
          tabIndex={0}
          hidden={activeTab !== 'upcoming'}
          className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch"
        >
          <div className="lg:col-span-7 bg-surface-container-low border border-outline rounded-md p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-mono text-mono-sm text-charm-orange">
                NEW CHAPTER · OPENING COHORT
              </span>
              <h3 className="font-headline text-title-lg md:text-headline-md text-on-surface text-balance">
                Our first sessions are being scheduled.
              </h3>
              <p className="text-body-md text-on-surface-variant max-w-prose text-pretty">
                We just launched the AWS Student Builder Group at ABV-IIITM Gwalior. Follow our
                Meetup page to RSVP as soon as the inaugural workshop drops, and join the WhatsApp
                Community for campus announcements.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-gutter-sm text-body-sm text-on-surface-variant border-t border-outline pt-gutter-md">
              <div className="flex items-center gap-gutter-sm">
                <Calendar className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                <span>ABV-IIITM Gwalior campus · Dates announced on Meetup &amp; WhatsApp</span>
              </div>
              <a
                href={`mailto:${COMMUNITY_LINKS.email}`}
                className="font-mono text-mono-sm text-on-surface hover:text-primary transition-colors"
              >
                {COMMUNITY_LINKS.email}
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <a
              href={COMMUNITY_LINKS.meetup}
              target="_blank"
              rel="noopener noreferrer"
              className="launch-tile flex-1 bg-surface-container-low border border-outline rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md group focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            >
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-mono text-mono-sm text-charm-orange">MEETUP GROUP</span>
                <ArrowUpRight
                  className="w-4 h-4 text-on-surface-variant group-hover:text-primary transition-colors"
                  aria-hidden="true"
                />
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <h4 className="font-headline text-title-md text-on-surface">
                  RSVP on Meetup
                </h4>
                <p className="text-body-sm text-on-surface-variant">
                  Official ABV-IIITM Gwalior chapter page for upcoming workshops and build jams.
                </p>
              </div>
            </a>

            <a
              href={COMMUNITY_LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="launch-tile flex-1 bg-surface-container-low border border-outline rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md group focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            >
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-mono text-mono-sm text-charm-green">WHATSAPP COMMUNITY</span>
                <MessageCircle
                  className="w-4 h-4 text-on-surface-variant group-hover:text-charm-green transition-colors"
                  aria-hidden="true"
                />
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <h4 className="font-headline text-title-md text-on-surface">
                  Join Campus Builders Chat
                </h4>
                <p className="text-body-sm text-on-surface-variant">
                  Connect with peers, get session alerts first, and collaborate across batches.
                </p>
              </div>
            </a>
          </div>
        </div>

        {/* Previous Panel: Clean New-Chapter Empty State */}
        <div
          role="tabpanel"
          id="panel-previous"
          aria-labelledby="tab-previous"
          tabIndex={0}
          hidden={activeTab !== 'previous'}
          className="bg-surface-container-low border border-outline rounded-md p-gutter-lg md:p-gutter-xl flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg"
        >
          <div className="flex flex-col gap-gutter-xs max-w-2xl">
            <span className="font-mono text-mono-sm text-on-surface-variant">ARCHIVE</span>
            <h3 className="font-headline text-title-lg text-on-surface">
              No past sessions yet.
            </h3>
            <p className="text-body-md text-on-surface-variant">
              This community is brand new at ABV-IIITM Gwalior. After our inaugural workshops and
              build jams take place, session recaps, slides, and repositories will appear here.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-sm shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab('upcoming')}
              className="px-gutter-lg py-gutter-sm rounded-full bg-surface-container border border-outline-strong text-body-sm font-semibold text-on-surface hover:border-on-surface-variant transition-colors cursor-pointer"
            >
              View Upcoming
            </button>
            <a
              href={COMMUNITY_LINKS.meetup}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded-full bg-primary text-on-primary text-body-sm font-semibold hover:opacity-90 transition-opacity"
            >
              <span>Follow on Meetup</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
