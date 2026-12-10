import Link from 'next/link'
import type { Lang } from '@/lib/sitio/modelos'
import { CONTENIDO } from '@/lib/sitio/contenido'
import { TERMINOS } from '@/lib/sitio/glosario'
import { Nav } from './Cliente'
import Glosario from './Glosario'
import GlosarioBanda from './GlosarioBanda'

const SITIO = 'https://saulgonzalez.pro'

export function rutaGlosario(lang: Lang) {
  return lang === 'es' ? '/glosario' : '/en/glossary'
}

/* Página completa del glosario, con el mismo marco que el resto del sitio. */
export default function GlosarioPagina({ lang }: { lang: Lang }) {
  const c = CONTENIDO[lang]
  const g = c.glosario
  const url = SITIO + rutaGlosario(lang)
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'DefinedTermSet',
    '@id': url + '#set',
    name: g.page.setName,
    url,
    inLanguage: lang === 'es' ? 'es-PR' : 'en',
    hasDefinedTerm: TERMINOS.map(t => ({
      '@type': 'DefinedTerm',
      name: t.termino[lang],
      description: t.corta[lang],
      url: url + '#t-' + t.id,
      termCode: t.id,
    })),
  }
  return (
    <div className="sg" lang={lang === 'es' ? 'es-PR' : 'en'}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <a href="#contenido" className="sg-skip">{lang === 'es' ? 'Saltar al contenido' : 'Skip to content'}</a>
      <Nav lang={lang} c={c} base={lang === 'es' ? '/' : '/en'} />
      <main id="contenido" className="sg-section sg-band-1">
        <div className="sg-wrap">
          <div className="sg-head">
            <p className="sg-eyebrow">{g.eyebrow}</p>
            <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 3.6rem)' }}>{g.page.h1}</h1>
            <p className="sg-lead">{g.page.intro}</p>
          </div>
          <GlosarioBanda lang={lang} />
          <Glosario lang={lang} />
          <p style={{ marginTop: '2rem' }}>
            <Link className="sg-btn sg-btn-tonal" href={lang === 'es' ? '/' : '/en'}>{'← ' + g.page.home}</Link>
          </p>
        </div>
      </main>
      <footer className="sg-footer">
        <div className="sg-wrap sg-footer-in">
          <span>© {new Date().getFullYear()} Saúl A. González · {c.footer}</span>
          <span><Link href="/privacidad">{lang === 'es' ? 'Privacidad' : 'Privacy'}</Link> · <Link href="/blog">Blog</Link></span>
        </div>
      </footer>
    </div>
  )
}
