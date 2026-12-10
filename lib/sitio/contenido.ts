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
    description: 'La inteligencia artificial ya llegó a Puerto Rico. ¿Y el acceso? Un espacio para discutir política pública, propiedad cooperativa y gobernanza de IA para economías pequeñas y no soberanas.',
  },
  nav: { tesis: 'Debate', modelos: 'Modelos', agenda: 'Agenda', glosario: 'Glosario', escritos: 'Blog', proyectos: 'Proyectos', bio: 'Bio', contacto: 'Contacto', other: 'EN', otherLabel: 'Read in English' },
  hero: {
    eyebrow: 'Saúl A. González · Puerto Rico',
    title: ['La inteligencia artificial ya llegó a Puerto Rico.', '¿Y el acceso?'],
    sub: 'Trabajo en política pública y gobernanza de la tecnología para economías pequeñas y no soberanas, empezando por Puerto Rico y el Caribe. La pregunta no es si la IA llega, sino quién queda adentro cuando llega.',
    tag: 'Preguntas de política pública desde Puerto Rico, para discutir.',
    cta1: 'Lee la agenda',
    cta2: 'Juega con los modelos',
  },
  terreno: {
    eyebrow: 'Los números',
    title: '¿Con los números de quién se diseña la política de la IA?',
    body: 'Los negocios pequeños y medianos son el 93.2% de los establecimientos de Puerto Rico y el 44.8% del empleo privado (DDEC, 2024). Si una tecnología nueva cambia sus números, la discusión es quién gana, quién paga y a quién deja afuera. Esa cuenta rara vez está sobre la mesa cuando se escribe la política.',
    items: [
      { k: '15+ años', l: 'fundando y operando empresas en Puerto Rico' },
      { k: 'Operaciones', l: 'sistemas, procesos, logística y presupuesto' },
    ],
    cierre: 'Una política que no cuadra para el negocio pequeño ni para el hogar pobre, ¿se puede llamar buena política? Que contesten los números, y lo que otros países ya probaron.',
  },
  principio: {
    eyebrow: 'Un principio en discusión',
    title: '¿Libre para emprender y obligado a sostener?',
    body: 'Esta es una propuesta desde el capitalismo, no contra él: más dueños, más competencia y más gente con capital. La IA y los robots pueden ser ecualizadores que amplíen el potencial de todos. La pregunta es qué pasa si sus ganancias se quedan en unas pocas corporaciones muy grandes.',
    idea: '¿De quién deben ser la IA y los robots: de unos pocos o de la humanidad?',
  },
  columnas: {
    eyebrow: 'Cuatro preguntas, un hilo',
    title: 'Del problema a las opciones',
    items: [
      { n: '01', rol: 'El punto de partida', t: 'El Gap de Acceso e Inteligencia', b: 'El capital, los datos y la IA se concentran donde ya había poder. ¿Cuánto mide ese gap, y quién paga por él?' },
      { n: '02', rol: 'La mirada crítica', t: 'Limitantes y Daños', b: '¿Es neutral la tecnología sin reglas? Puede desplazar trabajo, extraer datos y decidir sin rendir cuentas, sobre todo donde nadie la regula.' },
      { n: '03', rol: 'Un criterio de diseño', t: 'Accesibilidad', b: '¿Es innovación si solo le sirve a quien ya estaba conectado? Quizás sea privilegio con mejor diseño.' },
      { n: '04', rol: 'Una herramienta posible', t: 'Política pública: ¿propiedad o transferencia?', b: 'El ingreso universal le da a la gente un cheque. Las cooperativas le dan una silla en la mesa. ¿Cuál se sostiene mejor?' },
    ],
  },
  propuesta: {
    eyebrow: 'Una posición para discutir',
    title: '¿Un cheque o una silla en la mesa?',
    body: 'La posición que planteo: en Puerto Rico, donde un tercio de la población ya es dueña de una cooperativa, ¿pueden las comunidades ser dueñas de los datos, las plataformas y el capital que la IA está concentrando?',
    stats: [
      { v: 1161760, fmt: 'num', l: 'socios de cooperativas en Puerto Rico', s: 'COSSEC, 2do trimestre 2025' },
      { v: 12483, fmt: 'musd', l: 'en activos de las cooperativas de ahorro y crédito', s: 'Diciembre 2025' },
      { v: 1873, fmt: 'year', l: 'año en que comenzó el movimiento cooperativo en la isla', s: 'J. J. Ramírez, 2026' },
    ],
    hueco: 'Puerto Rico tiene la infraestructura cooperativa, pero no el puente hacia la IA. ¿Cómo se construiría ese puente?',
    ley60: { q: '¿Un incentivo sin contrato construye país, o solo preserva capital?', b: 'En 2025, el 14% de los decretos de exportación de servicios auditados y el 22% de los de individuos inversionistas estaban en incumplimiento, según el DDEC. Irlanda recuperó unos €54.8 millones en subvenciones en diez años. ¿Qué condiciones se podrían medir aquí?' },
  },
  modelos: {
    eyebrow: 'Interactivo',
    title: 'Cinco formas de repartir lo que produce la IA',
    sub: 'Toca un modelo, compáralo con otro y mira dónde se ve fuerte y dónde débil. Las puntuaciones son una posición para discutir, no un dato.',
  },
  cheque: {
    eyebrow: 'Interactivo',
    title: '¿Un cheque o una silla?',
    sub: 'El mismo presupuesto público, repartido de tres maneras. ¿Con qué se queda un hogar después de varios años?',
  },
  incentivos: {
    eyebrow: 'Interactivo',
    title: '¿Qué es progreso?',
    sub: '¿Cambia la foto de Puerto Rico según lo que decidimos contar? Mueve los pesos y mira los números.',
  },
  glosario: {
    eyebrow: 'Glosario',
    title: '¿Qué significa cada palabra de este debate?',
    sub: 'Sin jerga y sin conocimientos previos. Toca un término para verlo a fondo.',
    all: 'Ver todas las definiciones',
    credit: ['Ilustraciones: ', 'Open Peeps', '. Animación: ', 'Skiper UI', '.'],
    page: {
      title: 'Glosario: la IA, el trabajo y la propiedad en palabras claras',
      h1: 'Glosario: la IA, el trabajo y la propiedad en palabras claras',
      description: 'Las palabras que aparecen en el debate sobre la inteligencia artificial, el trabajo, el ingreso y la propiedad, explicadas sin jerga, con ejemplos y los argumentos de cada lado.',
      intro: 'Las palabras que aparecen en este debate, explicadas sin jerga. Toca un término para verlo a fondo.',
      home: 'Volver al inicio',
      setName: 'Glosario de la IA, el trabajo y la propiedad',
    },
  },
  agenda: {
    eyebrow: 'Agenda de política pública',
    title: 'Seis políticas para discutir',
    items: [
      { t: 'Incentivos con contrato', b: '¿Y si los incentivos contributivos se ataran a reinversión local, empleo y transferencia de conocimiento, y no a preservar capital?' },
      { t: 'Capital para quien no tiene abolengo', b: '¿Cómo llegan los fondos comunitarios, el capital de la diáspora y las inversiones accesibles a quien no tiene redes heredadas?' },
      { t: 'Propiedad cooperativa de datos e IA', b: '¿Podrían las comunidades ser dueñas de los datos y las plataformas que generan valor?' },
      { t: 'Infraestructura digital como bien común', b: '¿Qué cambia si la conectividad, las comunicaciones de emergencia y los servicios digitales públicos se tratan como bien común?' },
      { t: 'Gobernanza de IA para economías no soberanas', b: '¿Qué reglas propias caben en lugares que no escriben las reglas globales?' },
      { t: 'Emprendimiento en la era de la IA', b: '¿Qué educación, regulación y capital necesitan los negocios que nacen con IA?' },
    ],
  },
  escritos: {
    eyebrow: 'Blog',
    title: 'Para leer y discutir',
    sub: 'Ensayos y análisis sobre tecnología, capital, cooperativas y política pública en Puerto Rico, abiertos al debate.',
    otherLang: 'English',
    read: 'Leer',
    all: 'Ver todos los escritos',
  },
  proyectos: {
    eyebrow: 'Proyectos',
    title: 'En qué trabajo',
    items: [
      { t: 'Puny.bz', r: 'Fundador y COO · desde 2023', b: 'Infraestructura digital para negocios pequeños en Puerto Rico y América Latina. Estrategia, operaciones y finanzas. Pasé por Parallel18.', href: 'https://puny.bz' },
      { t: 'ALPFA Puerto Rico', r: 'Vicepresidente de Operaciones', b: 'Sistemas, operaciones y logística del capítulo: procesos, eventos, presupuesto y gobernanza para una organización de profesionales latinos.', href: null },
      { t: 'Ngen Energy', r: 'Cofundador y presidente · 2011–2015', b: 'Desarrollo de la primera biorefinería de etanol en Puerto Rico, en Arecibo.', href: null },
    ],
  },
  bio: {
    eyebrow: 'Bio',
    title: 'Quién escribe',
    body: [
      'Ingeniero, programador, empresario, fundador, mentor y consultor. También coleccionista de cómics.',
      'Estudié Ingeniería Eléctrica en la Universidad de Puerto Rico en Mayagüez y llevo más de quince años fundando y operando empresas desde Puerto Rico. Hoy trabajo en Puny.bz.',
      'Este sitio es para pensar en voz alta: preguntas, números, noticias y qué cuenta como progreso.',
    ],
    cv: 'Descargar CV (PDF)',
    story: 'Lee la historia completa',
  },
  contacto: {
    eyebrow: 'Contacto',
    title: 'Hablemos',
    body: 'Charlas, medios, investigación, colaboración o simplemente una conversación sobre estas ideas.',
  },
  footer: 'Hecho en Puerto Rico.',
}

type Content = typeof es

const en: Content = {
  meta: {
    title: 'Saúl A. González — Public policy and technology governance from Puerto Rico',
    description: 'Artificial intelligence has arrived in Puerto Rico. And access? A space to discuss public policy, cooperative ownership and AI governance for small, non-sovereign economies.',
  },
  nav: { tesis: 'Debate', modelos: 'Models', agenda: 'Agenda', glosario: 'Glossary', escritos: 'Blog', proyectos: 'Projects', bio: 'Bio', contacto: 'Contact', other: 'ES', otherLabel: 'Leer en español' },
  hero: {
    eyebrow: 'Saúl A. González · Puerto Rico',
    title: ['Artificial intelligence has arrived in Puerto Rico.', 'And access?'],
    sub: 'I work on public policy and technology governance for small, non-sovereign economies, starting with Puerto Rico and the Caribbean. The question is not whether AI arrives, but who is inside when it does.',
    tag: 'Public policy questions from Puerto Rico, open for discussion.',
    cta1: 'Read the agenda',
    cta2: 'Play with the models',
  },
  terreno: {
    eyebrow: 'The numbers',
    title: 'Whose numbers shape AI policy?',
    body: 'Small and mid-sized businesses are 93.2% of Puerto Rico’s establishments and 44.8% of private employment (DDEC, 2024). When a new technology changes their numbers, the debate is who wins, who pays and who gets left out. That arithmetic is rarely on the table when policy is written.',
    items: [
      { k: '15+ years', l: 'founding and running companies in Puerto Rico' },
      { k: 'Operations', l: 'systems, processes, logistics and budgets' },
    ],
    cierre: 'If a policy doesn’t add up for the small business or the poor household, can we call it good policy? Let the numbers answer, along with what other countries have already tried.',
  },
  principio: {
    eyebrow: 'A principle under discussion',
    title: 'Free to build and bound to sustain?',
    body: 'This is a proposal from within capitalism, not against it: more owners, more competition and more people with capital. AI and robots can be equalizers that widen everyone’s potential. The question is what happens if their gains stay with a few very large corporations.',
    idea: 'Who should AI and robots belong to: a few, or humanity?',
  },
  columnas: {
    eyebrow: 'Four questions, one thread',
    title: 'From the problem to the options',
    items: [
      { n: '01', rol: 'The starting point', t: 'The Access & Intelligence Gap', b: 'Capital, data and AI concentrate where power already was. How wide is that gap, and who pays for it?' },
      { n: '02', rol: 'The critical view', t: 'Limits & Harms', b: 'Is unregulated technology neutral? It can displace work, extract data and make unaccountable decisions, especially where no one governs it.' },
      { n: '03', rol: 'A design criterion', t: 'Accessibility', b: 'Is it innovation if it only works for those already connected? Perhaps it is privilege with better design.' },
      { n: '04', rol: 'A possible tool', t: 'Public policy: ownership or transfers?', b: 'Universal basic income gives people a check. Cooperatives give them a seat at the table. Which one holds up better?' },
    ],
  },
  propuesta: {
    eyebrow: 'A position to discuss',
    title: 'A check or a seat at the table?',
    body: 'The position I put forward: in Puerto Rico, where a third of the population already co-owns a cooperative, could communities own the data, platforms and capital that AI is concentrating?',
    stats: [
      { v: 1161760, fmt: 'num', l: 'cooperative members in Puerto Rico', s: 'COSSEC, Q2 2025' },
      { v: 12483, fmt: 'musd', l: 'in credit union assets', s: 'December 2025' },
      { v: 1873, fmt: 'year', l: 'year the island’s cooperative movement began', s: 'J. J. Ramírez, 2026' },
    ],
    hueco: 'Puerto Rico has the cooperative infrastructure, but not the bridge to AI. How would that bridge be built?',
    ley60: { q: 'Does an incentive without a contract build a country, or just preserve capital?', b: 'In 2025, 14% of audited export-services decrees and 22% of individual-investor decrees were out of compliance, according to Puerto Rico’s DDEC. Ireland clawed back about €54.8 million in grants over ten years. Which conditions could be measured here?' },
  },
  modelos: {
    eyebrow: 'Interactive',
    title: 'Five ways to share what AI produces',
    sub: 'Pick a model, compare it with another, and see where it looks strong and where weak. The scores are a position to discuss, not data.',
  },
  cheque: {
    eyebrow: 'Interactive',
    title: 'A check or a seat?',
    sub: 'The same public budget, split three ways. What is a household left with after several years?',
  },
  incentivos: {
    eyebrow: 'Interactive',
    title: 'What counts as progress?',
    sub: 'Does the picture of Puerto Rico change with what we decide to count? Move the weights and look at the numbers.',
  },
  glosario: {
    eyebrow: 'Glossary',
    title: 'What does each word in this debate mean?',
    sub: 'No jargon and no background needed. Tap a term to read it in depth.',
    all: 'See all definitions',
    credit: ['Illustrations: ', 'Open Peeps', '. Animation: ', 'Skiper UI', '.'],
    page: {
      title: 'Glossary: AI, work and ownership in plain words',
      h1: 'Glossary: AI, work and ownership in plain words',
      description: 'The words that come up in the debate about artificial intelligence, work, income and ownership, explained without jargon, with examples and the best argument on each side.',
      intro: 'The words that come up in this debate, explained without jargon. Tap a term to read it in depth.',
      home: 'Back to the home page',
      setName: 'Glossary of AI, work and ownership',
    },
  },
  agenda: {
    eyebrow: 'Policy agenda',
    title: 'Six policies to discuss',
    items: [
      { t: 'Incentives with a contract', b: 'What if tax incentives were tied to local reinvestment, jobs and knowledge transfer, rather than to preserving capital?' },
      { t: 'Capital beyond inherited networks', b: 'How do community funds, diaspora capital and accessible investments reach people without inherited networks?' },
      { t: 'Cooperative ownership of data and AI', b: 'Could communities own the data and platforms that create value?' },
      { t: 'Digital infrastructure as a commons', b: 'What changes if connectivity, emergency communications and public digital services are treated as a commons?' },
      { t: 'AI governance for non-sovereign economies', b: 'What rules of their own fit places that don’t write the global rules?' },
      { t: 'Entrepreneurship in the age of AI', b: 'What education, regulation and capital do businesses born with AI need?' },
    ],
  },
  escritos: {
    eyebrow: 'Blog',
    title: 'To read and discuss',
    sub: 'Essays and analysis on technology, capital, cooperatives and public policy in Puerto Rico, open to debate.',
    otherLang: 'Español',
    read: 'Read',
    all: 'See all writing',
  },
  proyectos: {
    eyebrow: 'Projects',
    title: 'What I work on',
    items: [
      { t: 'Puny.bz', r: 'Founder & COO · since 2023', b: 'Digital infrastructure for small businesses in Puerto Rico and Latin America. Strategy, operations and finance. Went through Parallel18.', href: 'https://puny.bz' },
      { t: 'ALPFA Puerto Rico', r: 'Vice President of Operations', b: 'Systems, operations and logistics for the chapter: processes, events, budget and governance for an organization of Latino professionals.', href: null },
      { t: 'Ngen Energy', r: 'Co-founder & President · 2011–2015', b: 'Developed Puerto Rico’s first ethanol biorefinery, in Arecibo.', href: null },
    ],
  },
  bio: {
    eyebrow: 'Bio',
    title: 'Who is writing',
    body: [
      'Engineer, programmer, entrepreneur, founder, mentor and consultant. Also a comic book collector.',
      'I studied Electrical Engineering at the University of Puerto Rico at Mayagüez and have spent more than fifteen years founding and running companies from Puerto Rico. Today I work at Puny.bz.',
      'This site is for thinking out loud: questions, numbers, news and what counts as progress.',
    ],
    cv: 'Download CV (PDF)',
    story: 'Read the full story (Spanish)',
  },
  contacto: {
    eyebrow: 'Contact',
    title: 'Let’s talk',
    body: 'Talks, media, research, collaboration or simply a conversation about these ideas.',
  },
  footer: 'Made in Puerto Rico.',
}

export const CONTENIDO: Record<Lang, Content> = { es, en }
export type { Content }
