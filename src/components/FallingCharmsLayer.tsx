import React from 'react';
import { CharmSvg } from './Charms';
import { CharmShape } from '../data/communityData';

const CHARM_COLORS = ['#F26C29', '#A864F2', '#4D8EFF', '#8CE063', '#EC5B83'] as const;
const FALLING_SHAPES: CharmShape[] = [
  'hourglass',
  'circle',
  'quarterArc',
  'clover',
  'fiveDots',
];

const CHARM_ITEMS = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  size: 16 + (i % 4) * 7,
  leftPct: (i * 19 + 7) % 94,
  duration: 17 + (i % 5) * 3,
  delay: -(i * 2.2),
  drift: (i % 2 === 0 ? 1 : -1) * (14 + (i % 4) * 6),
  color: CHARM_COLORS[i % CHARM_COLORS.length],
  shape: FALLING_SHAPES[i % FALLING_SHAPES.length],
  mobileVisible: i < 6,
}));

export const FallingCharmsLayer: React.FC = () => {
  return (
    <div
      id="falling-charms-layer"
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden builder-grid-bg"
    >
      {CHARM_ITEMS.map((item) => (
        <div
          key={item.id}
          className={`falling-charm ${item.mobileVisible ? '' : 'hidden md:block'}`}
          style={
            {
              left: `${item.leftPct}%`,
              width: `${item.size}px`,
              height: `${item.size}px`,
              color: item.color,
              '--duration': `${item.duration}s`,
              '--delay': `${item.delay}s`,
              '--drift': `${item.drift}px`,
            } as React.CSSProperties
          }
        >
          <CharmSvg
            shape={item.shape}
            fill="currentColor"
            className="w-full h-full"
          />
        </div>
      ))}
    </div>
  );
};
