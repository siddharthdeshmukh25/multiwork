import { ImageResponse } from 'next/og';
import { themeFor } from '@/lib/toolThemes';

export const runtime = 'nodejs';

function glyph(slug: string) {
  const common = {
    fill: 'none',
    stroke: '#ffffff',
    strokeWidth: 1.8,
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
    default:
      return <rect x="4" y="4" width="16" height="16" rx="3" {...common} />;
  }
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const theme = themeFor(slug);

  const image = new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: `linear-gradient(150deg, ${theme.dark} 0%, ${theme.accent} 100%)`,
        }}
      >
        <svg
          width={42}
          height={42}
          viewBox="0 0 24 24"
          fill="none"
          stroke="#ffffff"
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {glyph(slug)}
        </svg>
      </div>
    ),
    { width: 64, height: 64 },
  );

  return new Response(image.body, {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=86400, s-maxage=604800, immutable',
    },
  });
}
