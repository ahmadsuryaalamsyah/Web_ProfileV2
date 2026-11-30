import { ImageResponse } from 'next/og';

export const alt = 'Ahmad Surya Alam Syah | Quality Assurance & Front-End Web Developer';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          backgroundColor: '#0D0D11',
          backgroundImage:
            'radial-gradient(circle at 85% 20%, rgba(139, 92, 246, 0.18) 0%, transparent 45%), radial-gradient(circle at 15% 85%, rgba(236, 72, 153, 0.14) 0%, transparent 40%)',
          color: '#FFFFFF',
          fontFamily: 'sans-serif',
        }}
      >
        {/* Top Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <svg
              width="50"
              height="50"
              viewBox="0 0 48 48"
              fill="none"
              style={{ display: 'flex' }}
            >
              <defs>
                <linearGradient id="ogLogoBg" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#1E1B2E" />
                  <stop offset="100%" stopColor="#09090B" />
                </linearGradient>
                <linearGradient id="ogLogoA" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#7C3AED" />
                  <stop offset="100%" stopColor="#C084FC" />
                </linearGradient>
                <linearGradient id="ogLogoS" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#EC4899" />
                  <stop offset="100%" stopColor="#38BDF8" />
                </linearGradient>
              </defs>
              <rect width="48" height="48" rx="13" fill="url(#ogLogoBg)" />
              <rect
                width="46"
                height="46"
                x="1"
                y="1"
                rx="12"
                stroke="rgba(255, 255, 255, 0.16)"
                strokeWidth="1.2"
                fill="none"
              />
              <path
                d="M 13 36 L 24 11 L 35 36"
                stroke="url(#ogLogoA)"
                strokeWidth="3.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M 30 18 C 26 15, 21 16, 20 20 C 19 24, 29 23, 28 28 C 27 33, 20 33, 17 30"
                stroke="url(#ogLogoS)"
                strokeWidth="3.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="24" cy="23.5" r="1.8" fill="#FFFFFF" />
            </svg>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '20px', fontWeight: 800, color: '#F8FAFC' }}>
                Ahmad Surya Alam Syah
              </span>
              <span style={{ fontSize: '13px', color: '#A78BFA', fontWeight: 600 }}>
                alamsyah-five.vercel.app
              </span>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              padding: '8px 18px',
              backgroundColor: 'rgba(255, 255, 255, 0.06)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              borderRadius: '9999px',
              fontSize: '13px',
              color: '#F59E0B',
              fontWeight: 700,
            }}
          >
            Universitas Brawijaya • Cum Laude (GPA 3.90)
          </div>
        </div>

        {/* Center Hero Info */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '32px' }}>
          <div
            style={{
              fontSize: '56px',
              fontWeight: 900,
              lineHeight: 1.1,
              letterSpacing: '-0.02em',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <span>Ahmad Surya</span>
            <span
              style={{
                background: 'linear-gradient(to right, #A78BFA, #F472B6, #818CF8)',
                backgroundClip: 'text',
                color: 'transparent',
              }}
            >
              Alam Syah
            </span>
          </div>

          <div style={{ fontSize: '24px', fontWeight: 600, color: '#DDD6FE', marginTop: '6px' }}>
            Quality Assurance &amp; Front-End Web Developer
          </div>

          <div style={{ fontSize: '16px', color: '#94A3B8', maxWidth: '820px', lineHeight: 1.5 }}>
            Quality Assurance &amp; Front-End Developer Intern at PT XLSmart Telecom Sejahtera Tbk.
            Experienced in Katalon, Playwright, Postman, Next.js, React, and Laravel.
          </div>
        </div>

        {/* Bottom Tech Pills */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            {['Katalon', 'Playwright', 'Postman', 'Next.js', 'React.js', 'Laravel'].map(
              (tech) => (
                <div
                  key={tech}
                  style={{
                    padding: '8px 16px',
                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '10px',
                    fontSize: '14px',
                    fontWeight: 600,
                    color: '#E2E8F0',
                  }}
                >
                  {tech}
                </div>
              )
            )}
          </div>

          <div style={{ fontSize: '13px', color: '#64748B', fontWeight: 600 }}>
            Interactive 3D Portfolio
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}

