import type { Metadata } from 'next'
import HomePage from '@/components/HomePage'

// Homepage de Levanta. Se sirve en levanta.saulgonzalez.pro/ (rewrite en middleware.ts).
export const metadata: Metadata = {
  title: { absolute: 'Levanta — Kit para levantar capital sin regalar tu empresa' },
  description: 'Herramientas gratis en español para levantar capital: genera tu SAFE y nota convertible, calcula tu dilución, arma tu dataroom y detecta cláusulas predatorias. Creado por un founder que lo vive.',
  alternates: { canonical: 'https://levanta.saulgonzalez.pro' },
  openGraph: {
    title: 'Levanta — Kit para levantar capital sin regalar tu empresa',
    description: 'Herramientas gratis en español para levantar capital. Creado por Saúl A. González.',
    url: 'https://levanta.saulgonzalez.pro',
    siteName: 'Levanta',
  },
}

export default function Levanta() {
  return <HomePage />
}
