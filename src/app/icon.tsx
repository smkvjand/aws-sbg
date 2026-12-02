import { ImageResponse } from 'next/og';

export const contentType = 'image/png';

const FABRIC_ROWS = [
  ['#8B2500', '#6BE04A', '#032B4C', '#9B4DFF', '#8A0F3B'],
  ['#FF5A00', '#34400B', '#0070FF', '#4C0B7A', '#FF3D7F'],
  ['#8B2500', '#6BE04A', '#032B4C', '#9B4DFF', '#8A0F3B'],
  ['#FF5A00', '#34400B', '#0070FF', '#4C0B7A', '#FF3D7F'],
  ['#8B2500', '#6BE04A', '#032B4C', '#9B4DFF', '#8A0F3B'],
];

export function generateImageMetadata() {
  return [
    {
      id: '32',
      size: { width: 32, height: 32 },
      contentType: 'image/png',
    },
    {
      id: '192',
      size: { width: 192, height: 192 },
      contentType: 'image/png',
    },
    {
      id: '512',
      size: { width: 512, height: 512 },
      contentType: 'image/png',
    },
  ];
}

export default async function Icon({ id }: { id: Promise<string> }) {
  const resolvedId = await id;
  const px = Number(resolvedId) || 192;
  const pad = px <= 32 ? 0 : Math.round(px * 0.12);
  const gridSize = px - pad * 2;
  const cell = gridSize / 5;
  const radius = px <= 32 ? 4 : Math.round(px * 0.18);

  return new ImageResponse(
    (
      <div
        style={{
          width: px,
          height: px,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#0B0B0E',
          borderRadius: radius,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: gridSize,
            height: gridSize,
            display: 'flex',
            flexDirection: 'column',
            borderRadius: px <= 32 ? 2 : Math.round(px * 0.06),
            overflow: 'hidden',
          }}
        >
          {FABRIC_ROWS.map((row, rIdx) => (
            <div key={rIdx} style={{ display: 'flex', width: gridSize, height: cell }}>
              {row.map((color, cIdx) => (
                <div
                  key={cIdx}
                  style={{
                    width: cell,
                    height: cell,
                    backgroundColor: color,
                  }}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    ),
    {
      width: px,
      height: px,
    },
  );
}
