'use client'

import Elias from '@/components/ui/elias-author-hero'
import type { EliasProps } from '@/components/ui/elias-author-hero'
import { SOCIAL } from '@/lib/sitio/contenido'

const PORTADA_NARANJA = { cover: '#f3d9c9', type: '#14284b', spine: '#b8470f' }
const PORTADA_AZUL = { cover: '#d9e2f0', type: '#14284b', spine: '#14284b' }

// Los "libros" son los artículos del blog; el texto sale de cada artículo
const LIBROS: NonNullable<EliasProps['books']> = [
  {
    label: 'Lo más reciente',
    title: 'Propiedad, no limosna',
    coverLines: ['Propie-', 'dad, no', 'limosna'],
    topics: ['Cooperativas', 'IA'],
    art: 'sunrise',
    colors: PORTADA_NARANJA,
    chapter: 'Del blog',
    chapterTitle: 'El cheque no te sienta en la mesa',
    text: 'El ingreso universal le da a la gente un cheque. Las cooperativas le dan una silla en la mesa.',
    href: '/blog/propiedad-no-limosna',
  },
  {
    label: 'También en el blog',
    title: 'Si no llega a Arecibo, no es innovación',
    coverLines: ['Si no', 'llega a', 'Arecibo'],
    topics: ['Acceso', 'IA'],
    art: 'days',
    colors: PORTADA_AZUL,
    chapter: 'Del blog',
    chapterTitle: 'No es innovación',
    text: 'Si una tecnología solo funciona para quien ya tenía señal, inglés y tarjeta de crédito, no es innovación: es privilegio con mejor diseño.',
    href: '/blog/si-no-llega-a-arecibo',
  },
  {
    label: 'También en el blog',
    title: 'Uso los incentivos que critico',
    coverLines: ['Uso los', 'incen-', 'tivos que', 'critico'],
    topics: ['Ley 60', 'Incentivos'],
    art: 'sunrise',
    colors: PORTADA_NARANJA,
    chapter: 'Del blog',
    chapterTitle: 'Por eso sé dónde fallan',
    text: 'Un incentivo sin contrato premia preservar capital, no construir país.',
    href: '/blog/uso-los-incentivos-que-critico',
  },
  {
    label: 'También en el blog',
    title: 'No soy político',
    coverLines: ['No soy', 'político'],
    topics: ['Números', 'Negocios'],
    art: 'days',
    colors: PORTADA_AZUL,
    chapter: 'Del blog',
    chapterTitle: 'Vengo del lado de los números',
    text: 'He vendido, cobrado, hecho nómina y levantado capital desde Puerto Rico.',
    href: '/blog/no-soy-politico',
  },
]

export default function HeroElias() {
  return (
    <Elias
      locale="es-PR"
      lastScale={0.75}
      a11y={{ nav: 'Principal', socials: 'Redes sociales', readAbout: 'Leer' }}
      motion={{ cursor: { readLabel: 'Abrir' } }}
      brand={{ name: 'Saúl', href: '/' }}
      navLinks={{
        left: [
          { label: 'Inicio', href: '/', active: true },
          { label: 'Tesis', href: '/#tesis' },
        ],
        right: [
          { label: 'Blog', href: '/blog' },
          { label: 'Agenda', href: '/#agenda' },
        ],
      }}
      navCta={{ label: 'Contacto', href: '/#contacto' }}
      navStatus={{ label: 'Escribiendo', detail: 'Policy brief' }}
      name={{ first: 'Saúl', last: 'González' }}
      intro={{
        roles: ['Política pública', 'Operaciones', 'Puerto Rico'],
        headline: ['La IA ya llegó', 'a Puerto Rico.', 'El acceso, todavía no.'],
        description:
          'Política pública y gobernanza de la tecnología para economías pequeñas y no soberanas. Vengo de vender, operar y levantar capital, no de la política.',
      }}
      portrait={{
        src: '/saul-recorte.webp',
        width: 960,
        height: 1200,
        alt: 'Saúl A. González, sonriendo, con chaqueta color vino',
      }}
      books={LIBROS}
      bookCard={{ href: '/blog', open: 'Abrir', close: 'Cerrar y ver el siguiente', folio: '1' }}
      letter={{
        eyebrow: 'Una carta al mañana',
        greeting: 'Querido mañana,',
        stamp: 'Sellar y enviar',
        postmark: 'Mañana',
        seal: 'S',
        sealing: 'Sellada para mañana',
        messages: [
          'Que cada incentivo venga con contrato: reinversión local, empleo y conocimiento.',
          'Que las comunidades sean dueñas de los datos y las plataformas que generan valor.',
          'Que la conectividad llegue a todos, no solo a quien ya tenía señal.',
          'Que escribamos nuestras propias reglas de IA, aunque no escribamos las globales.',
        ],
        counter: 'Carta',
      }}
      socialLinks={[
        { label: 'LinkedIn', href: SOCIAL.linkedin },
        { label: 'X', href: SOCIAL.x },
        { label: 'Instagram', href: SOCIAL.instagram },
      ]}
    />
  )
}
