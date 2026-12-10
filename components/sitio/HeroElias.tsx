'use client'

import Elias from '@/components/ui/elias-author-hero'
import type { EliasProps } from '@/components/ui/elias-author-hero'
import { SOCIAL } from '@/lib/sitio/contenido'
import type { Lang } from '@/lib/sitio/modelos'

const PORTADA_NARANJA = { cover: '#f3d9c9', type: '#14284b', spine: '#b8470f' }
const PORTADA_AZUL = { cover: '#d9e2f0', type: '#14284b', spine: '#14284b' }

// Los "libros" son los artículos del blog; el texto sale de cada artículo
const LIBROS_ES: NonNullable<EliasProps['books']> = [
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
    title: 'El acceso no puede ser un privilegio',
    coverLines: ['El acceso', 'no es un', 'privilegio'],
    topics: ['Acceso', 'IA'],
    art: 'days',
    colors: PORTADA_AZUL,
    chapter: 'Del blog',
    chapterTitle: 'No es innovación',
    text: 'Si una tecnología solo funciona para quien ya tenía señal, inglés y tarjeta de crédito, no es innovación: es privilegio con mejor diseño.',
    href: '/blog/el-acceso-no-puede-ser-un-privilegio',
  },
  {
    label: 'También en el blog',
    title: '¿Incentivos sin contrato?',
    coverLines: ['¿Incen-', 'tivos sin', 'contrato?'],
    topics: ['Ley 60', 'Incentivos'],
    art: 'sunrise',
    colors: PORTADA_NARANJA,
    chapter: 'Del blog',
    chapterTitle: 'Lo que dicen los números',
    text: 'En 2025, el 14% y el 22% de los decretos auditados estaban en incumplimiento. Irlanda recupera lo que no se cumple. ¿Y aquí?',
    href: '/blog/uso-los-incentivos-que-critico',
  },
  {
    label: 'También en el blog',
    title: '¿Quién diseña la política de la IA?',
    coverLines: ['¿Quién', 'diseña la', 'política?'],
    topics: ['Números', 'Negocios'],
    art: 'days',
    colors: PORTADA_AZUL,
    chapter: 'Del blog',
    chapterTitle: 'Los números del negocio pequeño',
    text: 'Las PyMEs son el 93.2% de los establecimientos y el 44.8% del empleo privado. ¿Están en la mesa cuando se decide?',
    href: '/blog/no-soy-politico',
  },
]

const LIBROS_EN: NonNullable<EliasProps['books']> = [
  {
    label: 'Latest brief',
    title: 'Ownership, not handouts',
    coverLines: ['Owner-', 'ship, not', 'handouts'],
    topics: ['Co-ops', 'AI'],
    art: 'sunrise',
    colors: PORTADA_NARANJA,
    chapter: 'From the blog',
    chapterTitle: 'Cooperative AI',
    text: 'Puerto Rico has more than a million co-op members, but no bridge to AI. This brief argues for building one.',
    href: '/blog/ownership-not-handouts-cooperative-ai',
  },
  {
    label: 'Also on the blog',
    title: "AI governance for places that don't write the global rules",
    coverLines: ['Writing', 'our own', 'rules'],
    topics: ['Governance', 'Caribbean'],
    art: 'days',
    colors: PORTADA_AZUL,
    chapter: 'From the blog',
    chapterTitle: 'Real levers',
    text: 'Commons governance, public procurement and regional coordination give small, non-sovereign economies real levers over AI.',
    href: '/blog/ai-governance-non-sovereign-economies',
  },
  { ...LIBROS_ES[0], label: 'In Spanish', chapter: 'From the blog' },
  { ...LIBROS_ES[1], label: 'In Spanish', chapter: 'From the blog' },
]

const COPIA = {
  es: {
    locale: 'es-PR',
    a11y: { nav: 'Principal', socials: 'Redes sociales', readAbout: 'Leer' },
    read: 'Abrir',
    home: '/',
    left: [
      { label: 'Tesis', href: '#tesis' },
      { label: 'Agenda', href: '#agenda' },
    ],
    right: [
      { label: 'Blog', href: '#escritos' },
      { label: 'EN', href: '/en' },
    ],
    cta: 'Contacto',
    status: { label: 'Escribiendo', detail: 'Policy brief' },
    intro: {
      roles: ['Política pública', 'Operaciones', 'Puerto Rico'],
      headline: ['La IA ya llegó', 'a Puerto Rico.', 'El acceso, todavía no.'],
      description:
        'Política pública y gobernanza de la tecnología para economías pequeñas y no soberanas. La pregunta no es si la IA llega, sino quién queda adentro.',
    },
    alt: 'Saúl A. González, sonriendo, con chaqueta color vino',
    books: LIBROS_ES,
    bookCard: { href: '/blog', open: 'Abrir', close: 'Cerrar y ver el siguiente', folio: '1' },
    letter: {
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
    },
  },
  en: {
    locale: 'en-US',
    a11y: { nav: 'Main', socials: 'Social links', readAbout: 'Read' },
    read: 'Open',
    home: '/en',
    left: [
      { label: 'Thesis', href: '#tesis' },
      { label: 'Agenda', href: '#agenda' },
    ],
    right: [
      { label: 'Blog', href: '#escritos' },
      { label: 'ES', href: '/' },
    ],
    cta: 'Contact',
    status: { label: 'Now writing', detail: 'Policy brief' },
    intro: {
      roles: ['Public policy', 'Operations', 'Puerto Rico'],
      headline: ['AI has arrived', 'in Puerto Rico.', 'Access hasn’t.'],
      description:
        'Public policy and technology governance for small, non-sovereign economies. The question is not whether AI arrives, but who is inside when it does.',
    },
    alt: 'Saúl A. González, smiling, in a wine-colored jacket',
    books: LIBROS_EN,
    bookCard: { href: '/blog', open: 'Open', close: 'Close and show the next one', folio: '1' },
    letter: {
      eyebrow: 'A letter to tomorrow',
      greeting: 'Dear tomorrow,',
      stamp: 'Seal & send',
      postmark: 'Tomorrow',
      seal: 'S',
      sealing: 'Sealed for tomorrow',
      messages: [
        'May every incentive come with a contract: local reinvestment, jobs and knowledge.',
        'May communities own the data and platforms that create value.',
        'May connectivity reach everyone, not just those who already had a signal.',
        'May we write our own AI rules, even if we don’t write the global ones.',
      ],
      counter: 'Letter',
    },
  },
}

export default function HeroElias({ lang }: { lang: Lang }) {
  const t = COPIA[lang]
  return (
    <Elias
      locale={t.locale}
      lastScale={0.75}
      a11y={t.a11y}
      motion={{ cursor: { readLabel: t.read } }}
      brand={{ name: 'Saúl', href: t.home }}
      navLinks={{ left: t.left, right: t.right }}
      navCta={{ label: t.cta, href: '#contacto' }}
      navStatus={t.status}
      name={{ first: 'Saúl', last: 'González' }}
      intro={t.intro}
      portrait={{ src: '/saul-recorte.webp', width: 960, height: 1200, alt: t.alt }}
      books={t.books}
      bookCard={t.bookCard}
      letter={t.letter}
      socialLinks={[
        { label: 'LinkedIn', href: SOCIAL.linkedin },
        { label: 'X', href: SOCIAL.x },
        { label: 'Instagram', href: SOCIAL.instagram },
      ]}
    />
  )
}
