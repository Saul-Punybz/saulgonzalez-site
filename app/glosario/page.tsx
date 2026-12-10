import type { Metadata } from 'next'
import GlosarioPagina from '@/components/sitio/GlosarioPagina'
import { CONTENIDO } from '@/lib/sitio/contenido'

const g = CONTENIDO.es.glosario

export const metadata: Metadata = {
  title: { absolute: g.page.title },
  description: g.page.description,
  alternates: {
    canonical: 'https://saulgonzalez.pro/glosario',
    languages: { es: 'https://saulgonzalez.pro/glosario', en: 'https://saulgonzalez.pro/en/glossary', 'x-default': 'https://saulgonzalez.pro/glosario' },
  },
  openGraph: { title: g.page.title, description: g.page.description, url: 'https://saulgonzalez.pro/glosario', locale: 'es_PR', type: 'website' },
  twitter: { title: g.page.title, description: g.page.description },
}

export default function GlosarioEs() {
  return <GlosarioPagina lang="es" />
}
