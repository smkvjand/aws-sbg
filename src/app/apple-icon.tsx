import { ImageResponse } from 'next/og';

export const size = {
  width: 180,
  height: 180,
};

export const contentType = 'image/png';

const FABRIC_ROWS = [
  ['#8B2500', '#6BE04A', '#032B4C', '#9B4DFF', '#8A0F3B'],
  ['#FF5A00', '#34400B', '#0070FF', '#4C0B7A', '#FF3D7F'],
  ['#8B2500', '#6BE04A', '#032B4C', '#9B4DFF', '#8A0F3B'],
  ['#FF5A00', '#34400B', '#0070FF', '#4C0B7A', '#FF3D7F'],
  ['#8B2500', '#6BE04A', '#032B4C', '#9B4DFF', '#8A0F3B'],
];

export default function AppleIcon() {
  const cell = 26;
  const gridSize = cell * 5;

  return new ImageResponse(
    (
      <div
        style={{
          width: 180,
          height: 180,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#0B0B0E',
        }}
      >
        <div
          style={{
            width: gridSize,
            height: gridSize,
            display: 'flex',
            flexDirection: 'column',
            borderRadius: 12,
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
      ...size,
    },
  );
}
