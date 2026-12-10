// Texto del sitio principal (ES / EN). Fuente: ~/Downloads/saulgonzalez-pro-rediseno.md (9 dic 2026)
// + LinkedIn (experiencia). No agregar cifras sin fuente.
import type { Lang } from './modelos'

export const SOCIAL = {
  linkedin: 'https://www.linkedin.com/in/saulgonzalez11',
  x: 'https://x.com/buscasaul',
  instagram: 'https://www.instagram.com/buscasaul',
  facebook: 'https://www.facebook.com/buscasaul',
}

const es = {
  meta: {
    title: 'Saúl A. González — Política pública y gobernanza de la tecnología desde Puerto Rico',
    description: 'La inteligencia artificial ya llegó a Puerto Rico. El acceso, todavía no. Política pública, propiedad cooperativa y gobernanza de IA para economías pequeñas y no soberanas.',
  },
  nav: { tesis: 'Tesis', modelos: 'Modelos', agenda: 'Agenda', escritos: 'Blog', proyectos: 'Proyectos', bio: 'Bio', contacto: 'Contacto', other: 'EN', otherLabel: 'Read in English' },
  hero: {
    eyebrow: 'Saúl A. González · Puerto Rico',
    title: ['La inteligencia artificial ya llegó a Puerto Rico.', 'El acceso, todavía no.'],
    sub: 'Trabajo en política pública y gobernanza de la tecnología para economías pequeñas y no soberanas, empezando por Puerto Rico y el Caribe. La pregunta no es si la IA llega, sino quién queda adentro cuando llega.',
    tag: 'Políticas hechas en Puerto Rico. Diseñadas para el mundo.',
    cta1: 'Lee la agenda',
    cta2: 'Juega con los modelos',
  },
  terreno: {
    eyebrow: 'Desde el terreno',
    title: '¿Con los números de quién se diseña la política de la IA?',
    body: 'Los negocios pequeños y medianos son el 93.2% de los establecimientos de Puerto Rico y el 44.8% del empleo privado (DDEC, 2024). Si una tecnología nueva cambia sus números, la discusión es quién gana, quién paga y a quién deja afuera. Esa cuenta rara vez está sobre la mesa cuando se escribe la política.',
    items: [
      { k: '15+ años', l: 'fundando y operando empresas en Puerto Rico' },
      { k: 'Operaciones', l: 'COO de Puny.bz y VP de Operaciones de ALPFA Puerto Rico' },
    ],
    cierre: 'Una política que no cuadra para el negocio pequeño ni para el hogar pobre, ¿se puede llamar buena política? Que contesten los números, y lo que otros países ya probaron.',
  },
  principio: {
    eyebrow: 'El principio',
    title: 'Libre para emprender. Obligado a sostener.',
    body: 'El Estado te deja crear, competir y crecer. A cambio, pagas por la infraestructura que hace posible que otros también lo hagan.',
    idea: 'Dignidad por propiedad, no por transferencia.',
  },
  columnas: {
    eyebrow: 'Cuatro columnas, un argumento',
    title: 'Del problema a la herramienta',
    items: [
      { n: '01', rol: 'El problema', t: 'El Gap de Acceso e Inteligencia', b: 'El capital, los datos y la IA se concentran donde ya había poder. ¿Cuánto mide ese gap, y quién paga por él?' },
      { n: '02', rol: 'El análisis crítico', t: 'Limitantes y Daños', b: 'La tecnología sin reglas no es neutral. Desplaza trabajo, extrae datos y decide sin rendir cuentas, sobre todo donde nadie la regula.' },
      { n: '03', rol: 'El principio de diseño', t: 'Accesibilidad', b: 'Si solo le sirve a quien ya estaba conectado, no es innovación. Es privilegio con mejor diseño.' },
      { n: '04', rol: 'La herramienta', t: 'Política Pública: propiedad, no limosna', b: 'El ingreso universal le da a la gente un cheque. Las cooperativas le dan una silla en la mesa.' },
    ],
  },
  propuesta: {
    eyebrow: 'La propuesta',
    title: 'Propiedad, no limosna',
    body: 'Propongo políticas desde Puerto Rico, donde un tercio de la población ya es dueña de una cooperativa, para que las comunidades sean dueñas de los datos, las plataformas y el capital que la IA está concentrando.',
    stats: [
      { v: 1161760, fmt: 'num', l: 'socios de cooperativas en Puerto Rico', s: 'COSSEC, 2do trimestre 2025' },
      { v: 12483, fmt: 'musd', l: 'en activos de las cooperativas de ahorro y crédito', s: 'Diciembre 2025' },
      { v: 1873, fmt: 'year', l: 'año en que comenzó el movimiento cooperativo en la isla', s: 'J. J. Ramírez, 2026' },
    ],
    hueco: 'Puerto Rico tiene la infraestructura cooperativa, pero no el puente hacia la IA. Ese hueco es la propuesta.',
    ley60: { q: '¿Un incentivo sin contrato construye país, o solo preserva capital?', b: 'En 2025, el 14% de los decretos de exportación de servicios auditados y el 22% de los de individuos inversionistas estaban en incumplimiento, según el DDEC. Irlanda recuperó unos €54.8 millones en subvenciones en diez años. Puny.bz opera bajo Ley 60: la pregunta también nos toca.' },
  },
  modelos: {
    eyebrow: 'Interactivo',
    title: 'Cinco formas de repartir lo que produce la IA',
    sub: 'Toca un modelo, compáralo con otro y mira dónde gana y dónde pierde.',
  },
  cheque: {
    eyebrow: 'Interactivo',
    title: 'El cheque o la silla',
    sub: 'El mismo presupuesto público, repartido de tres maneras. Mira con qué se queda un hogar después de varios años.',
  },
  incentivos: {
    eyebrow: 'Interactivo',
    title: 'Incentivos con contrato',
    sub: 'Lo que el Estado deja de cobrar, ¿se queda trabajando aquí o se va? Cambia las condiciones y verás.',
  },
  agenda: {
    eyebrow: 'Agenda de política pública',
    title: 'Las políticas que necesitamos',
    items: [
      { t: 'Incentivos con contrato', b: 'Incentivos contributivos atados a reinversión local, empleo y transferencia de conocimiento, no a preservar capital.' },
      { t: 'Capital para quien no tiene abolengo', b: 'Fondos comunitarios, capital de la diáspora e instrumentos de inversión accesibles.' },
      { t: 'Propiedad cooperativa de datos e IA', b: 'Que las comunidades sean dueñas de los datos y las plataformas que generan valor.' },
      { t: 'Infraestructura digital como bien común', b: 'Conectividad, comunicaciones de emergencia y servicios digitales públicos al alcance de todos.' },
      { t: 'Gobernanza de IA para economías no soberanas', b: 'Reglas propias para lugares que no escriben las reglas globales.' },
      { t: 'Emprendimiento para el próximo siglo', b: 'Educación, regulación y capital pensados para negocios que nacen con IA, no para los del siglo pasado.' },
    ],
  },
  escritos: {
    eyebrow: 'Blog',
    title: 'Escribo en público',
    sub: 'Ensayos y análisis sobre tecnología, capital, cooperativas y política pública desde Puerto Rico.',
    otherLang: 'English',
    read: 'Leer',
    all: 'Ver todos los escritos',
  },
  proyectos: {
    eyebrow: 'Proyectos y evidencia',
    title: 'Lo que he construido',
    items: [
      { t: 'Puny.bz', r: 'Fundador y COO · desde 2023', b: 'Infraestructura digital para negocios pequeños en Puerto Rico y América Latina. Estrategia, operaciones y finanzas. Pasé por Parallel18.', href: 'https://puny.bz' },
      { t: 'ALPFA Puerto Rico', r: 'Vicepresidente de Operaciones', b: 'Sistemas, operaciones y logística del capítulo: procesos, eventos, presupuesto y gobernanza para una organización de profesionales latinos.', href: null },
      { t: 'Ngen Energy', r: 'Cofundador y presidente · 2011–2015', b: 'Desarrollo de la primera biorefinería de etanol en Puerto Rico, en Arecibo.', href: null },
    ],
  },
  bio: {
    eyebrow: 'Bio',
    title: 'De Arecibo',
    body: [
      'Me crié en Arecibo y estudié en escuela pública. Me formé en Ingeniería Eléctrica en la Universidad de Puerto Rico en Mayagüez.',
      'Llevo más de quince años fundando y operando empresas desde Puerto Rico: una biorefinería de etanol, startups de mercados locales y hoy Puny.bz.',
      'Hoy también soy Vicepresidente de Operaciones de ALPFA Puerto Rico. Mi oficio es que los sistemas funcionen: procesos, logística, presupuesto y gente.',
      'Esa experiencia es el punto de partida, no el argumento. El argumento lo ponen los números y lo que otros países ya probaron.',
    ],
    cv: 'Descargar CV (PDF)',
    story: 'Lee la historia completa',
  },
  contacto: {
    eyebrow: 'Contacto',
    title: 'Hablemos',
    body: 'Charlas, medios, investigación o colaboración en política pública.',
  },
  footer: 'Hecho en Puerto Rico.',
}

type Content = typeof es

const en: Content = {
  meta: {
    title: 'Saúl A. González — Public policy and technology governance from Puerto Rico',
    description: 'Artificial intelligence has arrived in Puerto Rico. Access hasn’t. Public policy, cooperative ownership and AI governance for small, non-sovereign economies.',
  },
  nav: { tesis: 'Thesis', modelos: 'Models', agenda: 'Agenda', escritos: 'Blog', proyectos: 'Projects', bio: 'Bio', contacto: 'Contact', other: 'ES', otherLabel: 'Leer en español' },
  hero: {
    eyebrow: 'Saúl A. González · Puerto Rico',
    title: ['Artificial intelligence has arrived in Puerto Rico.', 'Access hasn’t.'],
    sub: 'I work on public policy and technology governance for small, non-sovereign economies, starting with Puerto Rico and the Caribbean. The question is not whether AI arrives, but who is inside when it does.',
    tag: 'Policy built in Puerto Rico. Designed for the world.',
    cta1: 'Read the agenda',
    cta2: 'Play with the models',
  },
  terreno: {
    eyebrow: 'From the ground',
    title: 'Whose numbers shape AI policy?',
    body: 'Small and mid-sized businesses are 93.2% of Puerto Rico’s establishments and 44.8% of private employment (DDEC, 2024). When a new technology changes their numbers, the debate is who wins, who pays and who gets left out. That arithmetic is rarely on the table when policy is written.',
    items: [
      { k: '15+ years', l: 'founding and running companies in Puerto Rico' },
      { k: 'Operations', l: 'COO of Puny.bz and VP of Operations at ALPFA Puerto Rico' },
    ],
    cierre: 'If a policy doesn’t add up for the small business or the poor household, can we call it good policy? Let the numbers answer, along with what other countries have already tried.',
  },
  principio: {
    eyebrow: 'The principle',
    title: 'Free to build. Bound to sustain.',
    body: 'The state lets you create, compete and grow. In return, you fund the infrastructure that lets others do the same.',
    idea: 'Dignity through ownership, not transfers.',
  },
  columnas: {
    eyebrow: 'Four pillars, one argument',
    title: 'From the problem to the tool',
    items: [
      { n: '01', rol: 'The problem', t: 'The Access & Intelligence Gap', b: 'Capital, data and AI concentrate where power already was. How wide is that gap, and who pays for it?' },
      { n: '02', rol: 'The critique', t: 'Limits & Harms', b: 'Unregulated technology isn’t neutral. It displaces work, extracts data and makes unaccountable decisions, especially where no one governs it.' },
      { n: '03', rol: 'The design principle', t: 'Accessibility', b: 'If it only works for those already connected, it isn’t innovation. It’s privilege with better design.' },
      { n: '04', rol: 'The tool', t: 'Public Policy: ownership, not handouts', b: 'Universal basic income gives people a check. Cooperatives give them a seat at the table.' },
    ],
  },
  propuesta: {
    eyebrow: 'The proposal',
    title: 'Ownership, not handouts',
    body: 'I design policy from Puerto Rico, where a third of the population already co-owns a cooperative, so communities own the data, platforms and capital that AI is concentrating.',
    stats: [
      { v: 1161760, fmt: 'num', l: 'cooperative members in Puerto Rico', s: 'COSSEC, Q2 2025' },
      { v: 12483, fmt: 'musd', l: 'in credit union assets', s: 'December 2025' },
      { v: 1873, fmt: 'year', l: 'year the island’s cooperative movement began', s: 'J. J. Ramírez, 2026' },
    ],
    hueco: 'Puerto Rico has the cooperative infrastructure, but not the bridge to AI. That gap is the proposal.',
    ley60: { q: 'Does an incentive without a contract build a country, or just preserve capital?', b: 'In 2025, 14% of audited export-services decrees and 22% of individual-investor decrees were out of compliance, according to Puerto Rico’s DDEC. Ireland clawed back about €54.8 million in grants over ten years. Puny.bz operates under Act 60: the question applies to us too.' },
  },
  modelos: {
    eyebrow: 'Interactive',
    title: 'Five ways to share what AI produces',
    sub: 'Pick a model, compare it with another, and see where it wins and where it loses.',
  },
  cheque: {
    eyebrow: 'Interactive',
    title: 'The check or the seat',
    sub: 'The same public budget, split three ways. See what a household is left with after several years.',
  },
  incentivos: {
    eyebrow: 'Interactive',
    title: 'Incentives with a contract',
    sub: 'Does the tax the state forgoes stay and work here, or leave? Change the terms and see.',
  },
  agenda: {
    eyebrow: 'Policy agenda',
    title: 'The policies we need',
    items: [
      { t: 'Incentives with a contract', b: 'Tax incentives tied to local reinvestment, jobs and knowledge transfer, not to preserving capital.' },
      { t: 'Capital beyond inherited networks', b: 'Community funds, diaspora capital and accessible investment instruments.' },
      { t: 'Cooperative ownership of data and AI', b: 'Communities owning the data and platforms that create value.' },
      { t: 'Digital infrastructure as a commons', b: 'Connectivity, emergency communications and public digital services within everyone’s reach.' },
      { t: 'AI governance for non-sovereign economies', b: 'Our own rules for places that don’t write the global rules.' },
      { t: 'Entrepreneurship for the AI century', b: 'Education, regulation and capital designed for businesses born with AI, not for last century’s.' },
    ],
  },
  escritos: {
    eyebrow: 'Blog',
    title: 'I write in public',
    sub: 'Essays and analysis on technology, capital, cooperatives and public policy from Puerto Rico.',
    otherLang: 'Español',
    read: 'Read',
    all: 'See all writing',
  },
  proyectos: {
    eyebrow: 'Projects & evidence',
    title: 'What I’ve built',
    items: [
      { t: 'Puny.bz', r: 'Founder & COO · since 2023', b: 'Digital infrastructure for small businesses in Puerto Rico and Latin America. Strategy, operations and finance. Went through Parallel18.', href: 'https://puny.bz' },
      { t: 'ALPFA Puerto Rico', r: 'Vice President of Operations', b: 'Systems, operations and logistics for the chapter: processes, events, budget and governance for an organization of Latino professionals.', href: null },
      { t: 'Ngen Energy', r: 'Co-founder & President · 2011–2015', b: 'Developed Puerto Rico’s first ethanol biorefinery, in Arecibo.', href: null },
    ],
  },
  bio: {
    eyebrow: 'Bio',
    title: 'From Arecibo',
    body: [
      'I grew up in Arecibo and went to public school. I trained in Electrical Engineering at the University of Puerto Rico at Mayagüez.',
      'I’ve spent more than fifteen years founding and running companies from Puerto Rico: an ethanol biorefinery, local-market startups and now Puny.bz.',
      'I also serve as Vice President of Operations at ALPFA Puerto Rico. My craft is making systems work: processes, logistics, budget and people.',
      'That experience is the starting point, not the argument. The argument comes from the numbers and from what other countries have already tried.',
    ],
    cv: 'Download CV (PDF)',
    story: 'Read the full story (Spanish)',
  },
  contacto: {
    eyebrow: 'Contact',
    title: 'Let’s talk',
    body: 'Talks, media, research or public policy collaboration.',
  },
  footer: 'Made in Puerto Rico.',
}

export const CONTENIDO: Record<Lang, Content> = { es, en }
export type { Content }
