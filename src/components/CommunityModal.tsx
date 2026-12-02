'use client';

import React, { useEffect } from 'react';
import { ArrowUpRight, MessageCircle, X } from 'lucide-react';
import { BuilderPillar, COMMUNITY_LINKS } from '../data/communityData';
import { BuilderGroupLogo } from './BuilderGroupLogo';
import { CharmTile } from './Charms';

export type ActiveModal =
  | { type: 'join' }
  | { type: 'pillar'; pillar: BuilderPillar }
  | null;

interface CommunityModalProps {
  modal: ActiveModal;
  onClose: () => void;
}

export const CommunityModal: React.FC<CommunityModalProps> = ({ modal, onClose }) => {
  useEffect(() => {
    if (!modal) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modal, onClose]);

  if (!modal) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-black/75 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="w-full max-w-lg bg-surface-container-low border border-outline-strong rounded-md p-gutter-lg md:p-gutter-xl text-on-surface shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {modal.type === 'join' && (
          <div className="flex flex-col gap-gutter-lg">
            <div className="flex items-start justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-sm">
                <BuilderGroupLogo size="sm" />
                <h2 className="font-headline text-title-lg md:text-headline-md text-on-surface pt-gutter-xs">
                  Join the ABV-IIITM Gwalior Chapter
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="w-9 h-9 rounded-full border border-outline bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:border-outline-strong transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-body-sm md:text-body-md text-on-surface-variant text-pretty">
              Our chapter is officially open. Follow our Meetup group for session RSVPs and hop
              into the WhatsApp Community to meet fellow student builders on campus.
            </p>

            <div className="flex flex-col gap-gutter-md">
              <a
                href={COMMUNITY_LINKS.meetup}
                target="_blank"
                rel="noopener noreferrer"
                className="launch-tile bg-surface-container border border-outline rounded-md p-gutter-md flex items-center justify-between gap-gutter-md group focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
              >
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-mono text-label-sm text-charm-orange">
                    OFFICIAL CHAPTER PAGE
                  </span>
                  <span className="font-headline text-title-md text-on-surface">
                    AWS SBG on Meetup
                  </span>
                  <span className="text-body-sm text-on-surface-variant">
                    Get notified when our first sessions open for RSVP.
                  </span>
                </div>
                <span className="w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0">
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </a>

              <a
                href={COMMUNITY_LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="launch-tile bg-surface-container border border-outline rounded-md p-gutter-md flex items-center justify-between gap-gutter-md group focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
              >
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-mono text-label-sm text-charm-green">
                    CAMPUS COMMUNITY
                  </span>
                  <span className="font-headline text-title-md text-on-surface">
                    WhatsApp Community
                  </span>
                  <span className="text-body-sm text-on-surface-variant">
                    Announcements, build jam teams, and peer cloud help.
                  </span>
                </div>
                <span className="w-9 h-9 rounded-full border border-outline-strong bg-surface-container-high text-on-surface flex items-center justify-center shrink-0">
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                </span>
              </a>

              <div className="flex items-center justify-between gap-gutter-sm pt-gutter-xs border-t border-outline text-body-sm text-on-surface-variant">
                <span>Want to speak or collaborate?</span>
                <a
                  href={`mailto:${COMMUNITY_LINKS.email}`}
                  className="font-mono text-mono-sm text-on-surface hover:text-primary transition-colors"
                >
                  {COMMUNITY_LINKS.email}
                </a>
              </div>
            </div>
          </div>
        )}

        {modal.type === 'pillar' && (
          <div className="flex flex-col gap-gutter-lg">
            <div className="flex items-start justify-between gap-gutter-md">
              <div className="flex items-center gap-gutter-md">
                <CharmTile
                  color={modal.pillar.charmColor}
                  shape={modal.pillar.charmShape}
                  boxClassName="w-12 h-12"
                  iconClassName="w-7 h-7"
                />
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-mono text-label-sm text-charm-purple">
                    {modal.pillar.format}
                  </span>
                  <h2 className="font-headline text-title-lg text-on-surface">
                    {modal.pillar.title}
                  </h2>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="w-9 h-9 rounded-full border border-outline bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:border-outline-strong transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-body-md text-on-surface-variant">{modal.pillar.description}</p>

            <div className="flex flex-col gap-gutter-sm border-t border-outline pt-gutter-md">
              <span className="font-mono text-label-sm text-on-surface-variant">
                WHAT WE EXPLORE
              </span>
              <ul className="flex flex-col gap-gutter-sm">
                {modal.pillar.tracks.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-gutter-sm text-body-sm text-on-surface"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap justify-end gap-gutter-sm pt-gutter-xs">
              <a
                href={COMMUNITY_LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full border border-outline-strong text-body-sm font-semibold text-on-surface hover:bg-surface-container transition-colors"
              >
                <span>WhatsApp</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={COMMUNITY_LINKS.meetup}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-gutter-xs bg-primary text-on-primary px-gutter-lg py-gutter-sm rounded-full text-body-sm font-semibold whitespace-nowrap hover:opacity-90 transition-opacity"
              >
                <span>Follow on Meetup</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
