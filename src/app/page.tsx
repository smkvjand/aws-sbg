'use client';

import { useState } from 'react';
import { AboutSection } from '../components/AboutSection';
import { ChristmasFooter } from '../components/ChristmasFooter';
import { ActiveModal, CommunityModal } from '../components/CommunityModal';
import { EventsSection } from '../components/EventsSection';
import { FallingCharmsLayer } from '../components/FallingCharmsLayer';
import { HeroSection } from '../components/HeroSection';
import { Navbar } from '../components/Navbar';
import { WhatWeDoSection } from '../components/WhatWeDoSection';

export default function HomePage() {
  const [activeModal, setActiveModal] = useState<ActiveModal>(null);

  return (
    <>
      <FallingCharmsLayer />

      <div className="relative z-10 min-h-svh flex flex-col overflow-x-clip">
        <Navbar onOpenJoinModal={() => setActiveModal({ type: 'join' })} />

        <main className="flex-1">
          <HeroSection />
          <AboutSection />
          <WhatWeDoSection
            onSelectPillar={(pillar) => setActiveModal({ type: 'pillar', pillar })}
          />
          <EventsSection />
        </main>

        <ChristmasFooter />
      </div>

      <CommunityModal modal={activeModal} onClose={() => setActiveModal(null)} />
    </>
  );
}
