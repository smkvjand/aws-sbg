import React from 'react';
import { CharmColor, CharmShape } from '../data/communityData';

const CHARM_BG_MAP: Record<CharmColor, string> = {
  orange: 'bg-charm-orange',
  purple: 'bg-charm-purple',
  blue: 'bg-charm-blue',
  green: 'bg-charm-green',
  pink: 'bg-charm-pink',
};

interface CharmSvgProps {
  shape: CharmShape;
  className?: string;
  fill?: string;
}

export const CharmSvg: React.FC<CharmSvgProps> = ({
  shape,
  className = 'w-7 h-7',
  fill = '#0B0B0E',
}) => {
  switch (shape) {
    case 'hourglass':
      return (
        <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <path
            d="M16 14H48C48 23.9411 40.8366 30 32 30C23.1634 30 16 23.9411 16 14Z"
            fill={fill}
          />
          <path
            d="M16 50H48C48 40.0589 40.8366 34 32 34C23.1634 34 16 40.0589 16 50Z"
            fill={fill}
          />
        </svg>
      );
    case 'quarterArc':
      return (
        <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <path
            d="M16 14C16 33.8823 32.1177 50 52 50V36C39.8497 36 30 26.1503 30 14H16Z"
            fill={fill}
          />
        </svg>
      );
    case 'doublePill':
      return (
        <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <rect x="16" y="14" width="12" height="36" rx="6" fill={fill} />
          <rect x="36" y="14" width="12" height="36" rx="6" fill={fill} />
        </svg>
      );
    case 'barbell':
      return (
        <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <circle cx="20" cy="44" r="9" fill={fill} />
          <circle cx="44" cy="20" r="9" fill={fill} />
          <rect
            x="17"
            y="29"
            width="30"
            height="8"
            rx="4"
            transform="rotate(-45 32 32)"
            fill={fill}
          />
        </svg>
      );
    case 'circle':
      return (
        <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="18" fill={fill} />
        </svg>
      );
    case 'splitCurves':
      return (
        <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <path
            d="M12 14C24 14 28 22 28 32C28 42 24 50 12 50V14Z"
            fill={fill}
          />
          <path
            d="M52 14C40 14 36 22 36 32C36 42 40 50 52 50V14Z"
            fill={fill}
          />
        </svg>
      );
    case 'fiveDots':
      return (
        <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <circle cx="18" cy="18" r="6" fill={fill} />
          <circle cx="46" cy="18" r="6" fill={fill} />
          <circle cx="32" cy="32" r="7" fill={fill} />
          <circle cx="18" cy="46" r="6" fill={fill} />
          <circle cx="46" cy="46" r="6" fill={fill} />
        </svg>
      );
    case 'clover':
      return (
        <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <circle cx="22" cy="22" r="10" fill={fill} />
          <circle cx="42" cy="22" r="10" fill={fill} />
          <circle cx="22" cy="42" r="10" fill={fill} />
          <circle cx="42" cy="42" r="10" fill={fill} />
          <circle cx="32" cy="32" r="7" fill="#A864F2" />
        </svg>
      );
    case 'waveBrackets':
      return (
        <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <path
            d="M12 30C22 30 30 22 30 12H18C18 17.5 15.5 20 12 20V30Z"
            fill={fill}
          />
          <path
            d="M52 34C42 34 34 42 34 52H46C46 46.5 48.5 44 52 44V34Z"
            fill={fill}
          />
        </svg>
      );
    case 'halfCircle':
      return (
        <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <path
            d="M22 14C34 14 42 22 42 32C42 42 34 50 22 50V14Z"
            fill={fill}
          />
        </svg>
      );
  }
};

interface CharmTileProps {
  color: CharmColor;
  shape: CharmShape;
  boxClassName?: string;
  iconClassName?: string;
  interactive?: boolean;
}

export const CharmTile: React.FC<CharmTileProps> = ({
  color,
  shape,
  boxClassName = 'w-12 h-12',
  iconClassName = 'w-7 h-7',
  interactive = false,
}) => {
  return (
    <div
      className={`${boxClassName} ${CHARM_BG_MAP[color]} flex items-center justify-center shrink-0 ${
        interactive ? 'charm-block' : ''
      }`}
    >
      <CharmSvg shape={shape} className={iconClassName} />
    </div>
  );
};

interface PixelGridBlockProps {
  size?: number;
  className?: string;
}

export const PixelGridBlock: React.FC<PixelGridBlockProps> = ({ size = 70, className }) => (
  <svg
    width={className ? undefined : size}
    height={className ? undefined : size}
    className={className}
    viewBox="0 0 25 25"
    fill="none"
    aria-hidden="true"
  >
    {/* Row 0 */}
    <rect x="0" y="0" width="5" height="5" fill="#8B2500" />
    <rect x="5" y="0" width="5" height="5" fill="#6BE04A" />
    <rect x="10" y="0" width="5" height="5" fill="#032B4C" />
    <rect x="15" y="0" width="5" height="5" fill="#9B4DFF" />
    <rect x="20" y="0" width="5" height="5" fill="#8A0F3B" />

    {/* Row 1 */}
    <rect x="0" y="5" width="5" height="5" fill="#FF5A00" />
    <rect x="5" y="5" width="5" height="5" fill="#34400B" />
    <rect x="10" y="5" width="5" height="5" fill="#0070FF" />
    <rect x="15" y="5" width="5" height="5" fill="#4C0B7A" />
    <rect x="20" y="5" width="5" height="5" fill="#FF3D7F" />

    {/* Row 2 */}
    <rect x="0" y="10" width="5" height="5" fill="#8B2500" />
    <rect x="5" y="10" width="5" height="5" fill="#6BE04A" />
    <rect x="10" y="10" width="5" height="5" fill="#032B4C" />
    <rect x="15" y="10" width="5" height="5" fill="#9B4DFF" />
    <rect x="20" y="10" width="5" height="5" fill="#8A0F3B" />

    {/* Row 3 */}
    <rect x="0" y="15" width="5" height="5" fill="#FF5A00" />
    <rect x="5" y="15" width="5" height="5" fill="#34400B" />
    <rect x="10" y="15" width="5" height="5" fill="#0070FF" />
    <rect x="15" y="15" width="5" height="5" fill="#4C0B7A" />
    <rect x="20" y="15" width="5" height="5" fill="#FF3D7F" />

    {/* Row 4 */}
    <rect x="0" y="20" width="5" height="5" fill="#8B2500" />
    <rect x="5" y="20" width="5" height="5" fill="#6BE04A" />
    <rect x="10" y="20" width="5" height="5" fill="#032B4C" />
    <rect x="15" y="20" width="5" height="5" fill="#9B4DFF" />
    <rect x="20" y="20" width="5" height="5" fill="#8A0F3B" />
  </svg>
);
