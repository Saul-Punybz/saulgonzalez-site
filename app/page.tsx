import type { Metadata } from 'next'
import Sitio from '@/components/sitio/Sitio'
import { CONTENIDO } from '@/lib/sitio/contenido'
import { schemaSitio } from '@/lib/sitio/jsonld'

const c = CONTENIDO.es

export const metadata: Metadata = {
  title: { absolute: c.meta.title },
  description: c.meta.description,
  alternates: {
    canonical: 'https://saulgonzalez.pro',
    languages: { 'x-default': 'https://saulgonzalez.pro', es: 'https://saulgonzalez.pro', en: 'https://saulgonzalez.pro/en' },
  },
  openGraph: { title: c.meta.title, description: c.meta.description, url: 'https://saulgonzalez.pro', locale: 'es_PR', type: 'profile' },
  twitter: { title: c.meta.title, description: c.meta.description },
}

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaSitio('es')) }} />
      <Sitio lang="es" />
    </>
  )
}
