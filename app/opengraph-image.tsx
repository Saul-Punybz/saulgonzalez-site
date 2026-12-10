import { ImageResponse } from 'next/og'

export const alt = 'Saúl A. González — La inteligencia artificial ya llegó a Puerto Rico. El acceso, todavía no.'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '72px 80px', background: '#14284b', color: '#eef0f3', fontFamily: 'Georgia, serif', position: 'relative' }}>
        <div style={{ position: 'absolute', right: -120, top: -120, width: 520, height: 520, borderRadius: '62% 38% 46% 54% / 55% 41% 59% 45%', background: '#b8470f', opacity: 0.9, display: 'flex' }} />
        <div style={{ position: 'absolute', right: 170, bottom: -90, width: 240, height: 240, borderRadius: '40% 60% 70% 30% / 40% 50% 50% 60%', background: '#4e5560', display: 'flex' }} />
        <div style={{ display: 'flex', fontSize: 26, fontWeight: 700, letterSpacing: 4, textTransform: 'uppercase', color: '#ffb48a', fontFamily: 'sans-serif' }}>Saúl A. González · Puerto Rico</div>
        <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 860 }}>
          <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.05 }}>La inteligencia artificial ya llegó a Puerto Rico.</div>
          <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.05, fontStyle: 'italic', color: '#ff8c4a', marginTop: 8 }}>El acceso, todavía no.</div>
        </div>
        <div style={{ display: 'flex', fontSize: 28, fontFamily: 'sans-serif', color: '#dbe4f5' }}>Política pública · Tecnología · Propiedad cooperativa</div>
      </div>
    ),
    size,
  )
}
