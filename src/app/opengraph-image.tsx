import { ImageResponse } from 'next/og';

export const alt = 'AWS Student Builder Group — ABV-IIITM Gwalior';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

const FABRIC_ROWS = [
  ['#8B2500', '#6BE04A', '#032B4C', '#9B4DFF', '#8A0F3B'],
  ['#FF5A00', '#34400B', '#0070FF', '#4C0B7A', '#FF3D7F'],
  ['#8B2500', '#6BE04A', '#032B4C', '#9B4DFF', '#8A0F3B'],
  ['#FF5A00', '#34400B', '#0070FF', '#4C0B7A', '#FF3D7F'],
  ['#8B2500', '#6BE04A', '#032B4C', '#9B4DFF', '#8A0F3B'],
];

export default function OpenGraphImage() {
  const cell = 11;
  const grid = cell * 5;

  return new ImageResponse(
    (
      <div
        style={{
          width: 1200,
          height: 630,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#0B0B0E',
          color: '#F4F4F6',
          padding: '64px 72px',
          position: 'relative',
          fontFamily: 'sans-serif',
        }}
      >
        {/* Subtle ambient radial glow */}
        <div
          style={{
            position: 'absolute',
            top: -120,
            left: 180,
            width: 840,
            height: 460,
            background:
              'radial-gradient(ellipse at center, rgba(242,108,41,0.16) 0%, rgba(168,100,242,0.08) 45%, transparent 75%)',
          }}
        />

        {/* Top-right AWS Builder Center geometric charm cluster */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            right: 0,
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <div style={{ display: 'flex' }}>
            <div style={{ width: 88, height: 88 }} />
            <div
              style={{
                width: 88,
                height: 88,
                backgroundColor: '#F26C29',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg width="52" height="52" viewBox="0 0 64 64" fill="none">
                <path
                  d="M16 14H48C48 23.9411 40.8366 30 32 30C23.1634 30 16 23.9411 16 14Z"
                  fill="#0B0B0E"
                />
                <path
                  d="M16 50H48C48 40.0589 40.8366 34 32 34C23.1634 34 16 40.0589 16 50Z"
                  fill="#0B0B0E"
                />
              </svg>
            </div>
            <div
              style={{
                width: 88,
                height: 88,
                backgroundColor: '#A864F2',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg width="52" height="52" viewBox="0 0 64 64" fill="none">
                <path
                  d="M16 14C16 33.8823 32.1177 50 52 50V36C39.8497 36 30 26.1503 30 14H16Z"
                  fill="#0B0B0E"
                />
              </svg>
            </div>
          </div>

          <div style={{ display: 'flex' }}>
            <div
              style={{
                width: 88,
                height: 88,
                backgroundColor: '#8CE063',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg width="52" height="52" viewBox="0 0 64 64" fill="none">
                <rect x="16" y="14" width="12" height="36" rx="6" fill="#0B0B0E" />
                <rect x="36" y="14" width="12" height="36" rx="6" fill="#0B0B0E" />
              </svg>
            </div>
            <div
              style={{
                width: 88,
                height: 88,
                backgroundColor: '#4D8EFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg width="52" height="52" viewBox="0 0 64 64" fill="none">
                <circle cx="20" cy="44" r="9" fill="#0B0B0E" />
                <circle cx="44" cy="20" r="9" fill="#0B0B0E" />
                <rect
                  x="17"
                  y="29"
                  width="30"
                  height="8"
                  rx="4"
                  transform="rotate(-45 32 32)"
                  fill="#0B0B0E"
                />
              </svg>
            </div>
            <div style={{ width: 88, height: 88 }} />
          </div>

          <div style={{ display: 'flex' }}>
            <div style={{ width: 88, height: 88 }} />
            <div style={{ width: 88, height: 88 }} />
            <div
              style={{
                width: 88,
                height: 88,
                backgroundColor: '#EC5B83',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg width="52" height="52" viewBox="0 0 64 64" fill="none">
                <circle cx="32" cy="32" r="18" fill="#0B0B0E" />
              </svg>
            </div>
          </div>
        </div>

        {/* Brand Lockup Row */}
        <div style={{ display: 'flex', alignItems: 'center', zIndex: 2 }}>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              marginRight: 18,
            }}
          >
            <span
              style={{
                fontSize: 28,
                fontWeight: 800,
                color: '#F4F4F6',
                lineHeight: 1,
                letterSpacing: -0.5,
              }}
            >
              aws
            </span>
            <svg width="46" height="12" viewBox="0 0 32 10" fill="none" style={{ marginTop: 3 }}>
              <path
                d="M2.5 2.5C9.5 7.8 20.5 7.8 27.5 3.2"
                stroke="#F26C29"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <path
                d="M25.2 1.8L29.2 2.7L27.4 6.4"
                stroke="#F26C29"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div
            style={{
              width: grid,
              height: grid,
              display: 'flex',
              flexDirection: 'column',
              marginRight: 20,
            }}
          >
            {FABRIC_ROWS.map((row, rIdx) => (
              <div key={rIdx} style={{ display: 'flex', width: grid, height: cell }}>
                {row.map((color, cIdx) => (
                  <div
                    key={cIdx}
                    style={{ width: cell, height: cell, backgroundColor: color }}
                  />
                ))}
              </div>
            ))}
          </div>

          <span
            style={{
              fontSize: 26,
              fontFamily: 'monospace',
              fontWeight: 500,
              color: '#F4F4F6',
            }}
          >
            Student Builder Group
          </span>
        </div>

        {/* Center Editorial Headline */}
        <div style={{ display: 'flex', flexDirection: 'column', zIndex: 2, maxWidth: 820 }}>
          <span
            style={{
              fontSize: 18,
              fontFamily: 'monospace',
              color: '#F26C29',
              letterSpacing: 2,
              marginBottom: 18,
            }}
          >
            ABV-IIITM GWALIOR · STUDENT CHAPTER
          </span>
          <span
            style={{
              fontSize: 78,
              fontWeight: 800,
              lineHeight: 1.04,
              letterSpacing: -2,
              color: '#F4F4F6',
              marginBottom: 20,
            }}
          >
            Build what&apos;s next.
          </span>
          <span
            style={{
              fontSize: 24,
              lineHeight: 1.4,
              color: '#ADAAAE',
            }}
          >
            Exploring AWS cloud architecture, applied AI, and software engineering through
            hands-on creation.
          </span>
        </div>

        {/* Footer Strip */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid #26262E',
            paddingTop: 22,
            zIndex: 2,
          }}
        >
          <span style={{ fontSize: 18, fontFamily: 'monospace', color: '#ADAAAE' }}>
            awssbg@iiitm.ac.in
          </span>
          <span style={{ fontSize: 18, fontFamily: 'monospace', color: '#8CE063' }}>
            Meetup · WhatsApp Community
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
