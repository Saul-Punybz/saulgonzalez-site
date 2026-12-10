import { ImageResponse } from 'next/og'

export const size = { width: 180, height: 180 }
export const contentType = 'image/png'

// Icono para pantalla de inicio: mismas iniciales y colores que app/icon.svg
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#14284b', fontSize: 92, fontWeight: 900, letterSpacing: -4 }}>
        <span style={{ color: '#f7f8fa' }}>S</span>
        <span style={{ color: '#ff8c4a' }}>G</span>
      </div>
    ),
    size
  )
}
