import type { Metadata } from 'next'
import { IBM_Plex_Mono } from 'next/font/google'
import HeroElias from '@/components/sitio/HeroElias'
import './hero.css'

const plex = IBM_Plex_Mono({ subsets: ['latin'], weight: '400', variable: '--font-plex', display: 'swap' })

export const metadata: Metadata = {
  title: 'Prototipo de hero',
  robots: { index: false, follow: false },
}

export default function PrototipoHero() {
  return (
    <div className={`sg-elias ${plex.variable}`}>
      <HeroElias />
    </div>
  )
}
