import { ImageResponse } from 'next/og';

/**
 * Social preview card (WhatsApp, Instagram, Twitter/X, LinkedIn).
 * Generated on demand so the shop always has a branded thumbnail when a link
 * is shared, without shipping a static binary asset.
 */
export const runtime = 'edge';
export const alt = 'Casa Wiki — Muebles de álamo macizo artesanales';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          backgroundColor: '#F5F1EA',
          backgroundImage:
            'radial-gradient(circle at 85% 15%, #E4D8C5 0%, transparent 55%)',
          color: '#1F1C18',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 999,
              backgroundColor: '#1F1C18',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#F5F1EA',
              fontSize: 30,
              fontWeight: 700,
            }}
          >
            C
          </div>
          <div style={{ fontSize: 30, letterSpacing: 6, fontWeight: 600 }}>
            CASA WIKI
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              fontSize: 76,
              lineHeight: 1.08,
              fontWeight: 700,
            }}
          >
            <div>Muebles de álamo</div>
            <div>macizo artesanales</div>
          </div>
          <div style={{ display: 'flex', fontSize: 30, color: '#5A5348' }}>
            Diseño consciente para hogares con alma · Fabricación nacional
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontSize: 26,
            color: '#5A5348',
          }}
        >
          <div>casawiki.com.ar</div>
          <div>Mesas · Combos · Ratonas</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
