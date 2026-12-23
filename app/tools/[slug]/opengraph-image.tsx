import { ImageResponse } from 'next/og';
import { toolBySlug, SITE_NAME } from '@/lib/tools';
import { themeFor } from '@/lib/toolThemes';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/** Simple line glyphs (24x24 grid) used inside the card and the tab icon. */
function glyph(slug: string) {
  const common = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.6,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };
  switch (slug) {
    case 'images-to-pdf':
      return (
        <g>
          <rect x="3" y="4" width="18" height="16" rx="2.5" {...common} />
          <circle cx="8.5" cy="9.5" r="1.6" {...common} />
          <path d="m4 17 4.6-4.4a2 2 0 0 1 2.7 0L20 20" {...common} />
        </g>
      );
    case 'jpg-to-pdf':
      return (
        <g>
          <rect x="3" y="4" width="18" height="16" rx="2.5" {...common} />
          <path d="M7 15v-6h2.2a2 2 0 0 1 0 4H7" {...common} />
          <path d="M14.5 15h2.2v-3h-2.2z" {...common} />
        </g>
      );
    case 'merge-pdf':
      return (
        <g>
          <path d="M7 3v5a4 4 0 0 0 4 4h6" {...common} />
          <path d="M7 21v-5a4 4 0 0 1 4-4" {...common} />
          <path d="m14 9 3 3-3 3" {...common} />
          <rect x="3" y="3" width="4" height="4" rx="1" {...common} />
          <rect x="3" y="17" width="4" height="4" rx="1" {...common} />
        </g>
      );
    case 'split-pdf':
      return (
        <g>
          <path d="M6 3v4a4 4 0 0 0 4 4h8" {...common} />
          <path d="M6 21v-4a4 4 0 0 1 4-4" {...common} />
          <path d="m15 8 3 3-3 3" {...common} />
          <rect x="3" y="16" width="4" height="4" rx="1" {...common} />
        </g>
      );
    case 'extract-pages':
      return (
        <g>
          <path d="M4 4h11l5 5v11H4z" {...common} />
          <path d="M14 4v6h6" {...common} />
          <path d="M9 14h6M12 11v6" {...common} />
        </g>
      );
    case 'remove-pages':
      return (
        <g>
          <path d="M4 4h11l5 5v11H4z" {...common} />
          <path d="M14 4v6h6" {...common} />
          <path d="M9 14h6" {...common} />
        </g>
      );
    case 'rotate-pdf':
      return (
        <g>
          <path d="M20 11a8 8 0 1 0-2.5 6.3" {...common} />
          <path d="M20 4v7h-7" {...common} />
        </g>
      );
    case 'page-numbers':
      return (
        <g>
          <rect x="4" y="3" width="16" height="18" rx="2.5" {...common} />
          <path d="M9 8h4v8M9 16h5" {...common} />
        </g>
      );
    case 'watermark':
      return (
        <g>
          <path d="M4 17 20 5" {...common} />
          <path d="M4 11h6M4 15h4M14 19h6M17 15h3" {...common} />
        </g>
      );
    case 'pdf-to-images':
      return (
        <g>
          <path d="M4 4h11l5 5v11H4z" {...common} />
          <path d="M14 4v6h6" {...common} />
          <rect x="8" y="13" width="4" height="4" rx="1" {...common} />
          <circle cx="15.5" cy="15" r="1.2" {...common} />
        </g>
      );
    case 'pdf-to-word':
      return (
        <g>
          <path d="M5 3h9l5 5v13H5z" {...common} />
          <path d="M14 3v5h5" {...common} />
          <path d="M8 12l1.6 4 1.6-3 1.6 3 1.6-4" {...common} />
          <path d="M8 19h8" {...common} />
        </g>
      );
    default:
      return <rect x="4" y="4" width="16" height="16" rx="3" {...common} />;
  }
}

function Glyph({ slug, size = 44, color = '#ffffff' }: { slug: string; size?: number; color?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      style={{ color }}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {glyph(slug)}
    </svg>
  );
}

function Badge({ label, dark = false }: { label: string; dark?: boolean }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        borderRadius: 999,
        padding: '9px 20px',
        fontSize: 22,
        color: dark ? '#ffffff' : '#14161a',
        background: dark ? 'rgba(255,255,255,0.14)' : '#ffffff',
        border: dark ? '1px solid rgba(255,255,255,0.22)' : '1px solid #d5d1c8',
      }}
    >
      {label}
    </div>
  );
}

export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tool = toolBySlug(slug);
  const theme = themeFor(slug);
  const title = tool ? tool.heading : 'Free PDF tools';
  const description = tool ? tool.short : 'Free PDF tools that run in your browser.';
  const eyebrow = theme.eyebrow;

  if (theme.layout === 1) {
    // Dark full-bleed card with watermark glyph
    return new ImageResponse(
      (
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            position: 'relative',
            background: `linear-gradient(135deg, ${theme.dark} 0%, ${theme.accent} 100%)`,
            padding: '64px 72px',
            fontFamily: 'sans-serif',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              position: 'absolute',
              right: -140,
              bottom: -160,
              width: 430,
              height: 430,
              borderRadius: 999,
              background: 'rgba(255,255,255,0.07)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Glyph slug={slug} size={230} color="rgba(255,255,255,0.28)" />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 12,
                  background: 'rgba(255,255,255,0.16)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Glyph slug={slug} size={26} />
              </div>
              <div style={{ fontSize: 28, fontWeight: 700, color: '#ffffff', letterSpacing: -0.5 }}>{SITE_NAME}</div>
              <div
                style={{
                  marginLeft: 10,
                  fontSize: 20,
                  color: '#ffffff',
                  background: 'rgba(255,255,255,0.16)',
                  borderRadius: 999,
                  padding: '6px 16px',
                }}
              >
                {eyebrow}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 920 }}>
              <div style={{ fontSize: 76, fontWeight: 700, color: '#ffffff', lineHeight: 1.06, letterSpacing: -3 }}>
                {title}
              </div>
              <div style={{ marginTop: 22, fontSize: 29, color: 'rgba(255,255,255,0.86)', lineHeight: 1.35 }}>
                {description}
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', gap: 12 }}>
                {['Free', 'No uploads', 'No watermark'].map((label) => (
                  <Badge key={label} label={label} dark />
                ))}
              </div>
              <div style={{ fontSize: 25, color: 'rgba(255,255,255,0.75)' }}>www.multiwork.in</div>
            </div>
          </div>
        </div>
      ),
      size,
    );
  }

  if (theme.layout === 2) {
    // Light card with top stripe and soft glyph circle
    return new ImageResponse(
      (
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            position: 'relative',
            background: '#ffffff',
            padding: '54px 72px 58px',
            fontFamily: 'sans-serif',
            overflow: 'hidden',
            borderTop: `14px solid ${theme.accent}`,
          }}
        >
          <div
            style={{
              position: 'absolute',
              right: -70,
              top: 60,
              width: 360,
              height: 360,
              borderRadius: 999,
              background: theme.soft,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Glyph slug={slug} size={190} color={theme.accent} />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                background: theme.accent,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Glyph slug={slug} size={25} />
            </div>
            <div style={{ fontSize: 28, fontWeight: 700, color: '#14161a', letterSpacing: -0.5 }}>{SITE_NAME}</div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', marginTop: 52, maxWidth: 760 }}>
            <div
              style={{
                display: 'flex',
                alignSelf: 'flex-start',
                fontSize: 20,
                fontWeight: 600,
                letterSpacing: 2,
                textTransform: 'uppercase',
                color: theme.accent,
              }}
            >
              {eyebrow}
            </div>
            <div
              style={{
                marginTop: 12,
                fontSize: 70,
                fontWeight: 700,
                color: '#14161a',
                lineHeight: 1.06,
                letterSpacing: -3,
              }}
            >
              {title}
            </div>
            <div style={{ marginTop: 20, fontSize: 28, color: '#4b5058', lineHeight: 1.35 }}>{description}</div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto' }}>
            <div style={{ display: 'flex', gap: 12 }}>
              {['Free', 'No uploads', 'No watermark'].map((label) => (
                <Badge key={label} label={label} />
              ))}
            </div>
            <div style={{ fontSize: 25, color: '#71767f' }}>www.multiwork.in</div>
          </div>
        </div>
      ),
      size,
    );
  }

  // Layout 0: split card — colour panel on the left, text on the right
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          background: '#fbfaf7',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            width: 400,
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 26,
            background: `linear-gradient(160deg, ${theme.dark} 0%, ${theme.accent} 100%)`,
          }}
        >
          <div
            style={{
              width: 170,
              height: 170,
              borderRadius: 38,
              background: 'rgba(255,255,255,0.15)',
              border: '2px solid rgba(255,255,255,0.28)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Glyph slug={slug} size={96} />
          </div>
          <div style={{ fontSize: 24, fontWeight: 600, color: 'rgba(255,255,255,0.9)', letterSpacing: 1 }}>
            {eyebrow}
          </div>
        </div>

        <div
          style={{
            flex: 1,
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: '56px 58px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 11,
                background: theme.accent,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Glyph slug={slug} size={23} />
            </div>
            <div style={{ fontSize: 27, fontWeight: 700, color: '#14161a', letterSpacing: -0.5 }}>{SITE_NAME}</div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: 66, fontWeight: 700, color: '#14161a', lineHeight: 1.06, letterSpacing: -2.8 }}>
              {title}
            </div>
            <div style={{ marginTop: 20, fontSize: 26, color: '#4b5058', lineHeight: 1.38 }}>{description}</div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div style={{ display: 'flex', gap: 10 }}>
              {['Free', 'No uploads', 'No watermark'].map((label) => (
                <div
                  key={label}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    borderRadius: 999,
                    padding: '8px 18px',
                    fontSize: 20,
                    color: theme.dark,
                    background: theme.soft,
                  }}
                >
                  {label}
                </div>
              ))}
            </div>
            <div style={{ fontSize: 23, color: '#71767f' }}>www.multiwork.in</div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
