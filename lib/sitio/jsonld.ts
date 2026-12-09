import type { Lang } from './modelos'
import { CONTENIDO, SOCIAL } from './contenido'

export function schemaSitio(lang: Lang) {
  const c = CONTENIDO[lang]
  const url = lang === 'es' ? 'https://saulgonzalez.pro' : 'https://saulgonzalez.pro/en'
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': 'https://saulgonzalez.pro/#person',
        name: 'Saúl A. González',
        alternateName: ['Saul A. González Alonso', 'Saul Gonzalez'],
        url: 'https://saulgonzalez.pro',
        image: 'https://saulgonzalez.pro/saul.jpg',
        birthPlace: { '@type': 'Place', name: 'Arecibo, Puerto Rico' },
        jobTitle: lang === 'es' ? 'Política pública y gobernanza de la tecnología' : 'Public policy and technology governance',
        description: c.hero.sub,
        knowsAbout: ['public policy', 'technology governance', 'AI governance', 'cooperative ownership', 'platform cooperativism', 'access to capital', 'Puerto Rico', 'Caribbean', 'small non-sovereign economies', 'universal basic services', 'entrepreneurship'],
        alumniOf: { '@type': 'CollegeOrUniversity', name: 'Universidad de Puerto Rico, Recinto de Mayagüez' },
        worksFor: { '@type': 'Organization', name: 'Puny.bz', url: 'https://puny.bz' },
        sameAs: [SOCIAL.linkedin, SOCIAL.x, SOCIAL.instagram, SOCIAL.facebook, 'https://www.wikidata.org/wiki/Q139551608'],
      },
      {
        '@type': 'WebSite',
        '@id': 'https://saulgonzalez.pro/#website',
        url: 'https://saulgonzalez.pro',
        name: 'Saúl A. González',
        inLanguage: ['es-PR', 'en-US'],
        publisher: { '@id': 'https://saulgonzalez.pro/#person' },
      },
      {
        '@type': 'ProfilePage',
        '@id': `${url}#webpage`,
        url,
        name: c.meta.title,
        inLanguage: lang === 'es' ? 'es-PR' : 'en-US',
        mainEntity: { '@id': 'https://saulgonzalez.pro/#person' },
        isPartOf: { '@id': 'https://saulgonzalez.pro/#website' },
      },
    ],
  }
}
