import type { Metadata } from 'next'
import Sitio from '@/components/sitio/Sitio'
import { CONTENIDO } from '@/lib/sitio/contenido'
import { schemaSitio } from '@/lib/sitio/jsonld'

const c = CONTENIDO.en

export const metadata: Metadata = {
  title: { absolute: c.meta.title },
  description: c.meta.description,
  alternates: {
    canonical: 'https://saulgonzalez.pro/en',
    languages: { 'x-default': 'https://saulgonzalez.pro', es: 'https://saulgonzalez.pro', en: 'https://saulgonzalez.pro/en' },
  },
  openGraph: { title: c.meta.title, description: c.meta.description, url: 'https://saulgonzalez.pro/en', locale: 'en_US', type: 'profile' },
  twitter: { title: c.meta.title, description: c.meta.description },
}

export default function HomeEn() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaSitio('en')) }} />
      <script dangerouslySetInnerHTML={{ __html: "document.documentElement.lang='en'" }} />
      <Sitio lang="en" />
    </>
  )
}
