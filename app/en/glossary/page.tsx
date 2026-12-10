import type { Metadata } from 'next'
import GlosarioPagina from '@/components/sitio/GlosarioPagina'
import { CONTENIDO } from '@/lib/sitio/contenido'

const g = CONTENIDO.en.glosario

export const metadata: Metadata = {
  title: { absolute: g.page.title },
  description: g.page.description,
  alternates: {
    canonical: 'https://saulgonzalez.pro/en/glossary',
    languages: { es: 'https://saulgonzalez.pro/glosario', en: 'https://saulgonzalez.pro/en/glossary', 'x-default': 'https://saulgonzalez.pro/glosario' },
  },
  openGraph: { title: g.page.title, description: g.page.description, url: 'https://saulgonzalez.pro/en/glossary', locale: 'en_US', type: 'website' },
  twitter: { title: g.page.title, description: g.page.description },
}

export default function GlosarioEn() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: "document.documentElement.lang='en'" }} />
      <GlosarioPagina lang="en" />
    </>
  )
}
