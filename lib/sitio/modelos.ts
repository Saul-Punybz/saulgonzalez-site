// Datos de la infografía "Cinco formas de repartir lo que produce la IA".
// REGLA: cada hecho lleva fuente. Las puntuaciones son OPINIÓN de Saúl y la UI lo dice.
// Si cambias un hecho, cambia también su fuente.

export type Lang = 'es' | 'en'
type T = Record<Lang, string>

export type Eje = 'propiedad' | 'costo' | 'control' | 'ia' | 'evidencia'

export const EJES: { id: Eje; label: T; help: T }[] = [
  { id: 'propiedad', label: { es: 'Propiedad y dignidad', en: 'Ownership & dignity' }, help: { es: '¿La gente termina siendo dueña de algo?', en: 'Do people end up owning something?' } },
  { id: 'costo', label: { es: 'Costo fiscal sostenible', en: 'Fiscal sustainability' }, help: { es: 'Más alto = más barato de sostener para el Estado.', en: 'Higher = cheaper for the state to sustain.' } },
  { id: 'control', label: { es: 'Control democrático', en: 'Democratic control' }, help: { es: '¿Quién decide cómo se usa?', en: 'Who decides how it is used?' } },
  { id: 'ia', label: { es: 'Frena la concentración por IA', en: 'Counters AI concentration' }, help: { es: '¿Cambia quién captura el valor de la automatización?', en: 'Does it change who captures the value of automation?' } },
  { id: 'evidencia', label: { es: 'Evidencia acumulada', en: 'Body of evidence' }, help: { es: 'Cuánta experiencia real hay medida.', en: 'How much real-world experience has been measured.' } },
]

export type Modelo = {
  id: string
  nombre: T
  corto: T
  idea: T
  queRecibes: T
  fuerte: T
  debil: T
  /** 1–5. Opinión de Saúl, no dato. */
  puntos: Record<Eje, number>
  evidencia: { texto: T; fuente: string; url: string }[]
  tesis?: boolean
}

export const MODELOS: Modelo[] = [
  {
    id: 'ubi',
    nombre: { es: 'Ingreso Básico Universal', en: 'Universal Basic Income' },
    corto: { es: 'UBI', en: 'UBI' },
    idea: { es: 'Un cheque periódico, igual para todos, sin condiciones.', en: 'A regular cash payment, equal for everyone, no strings attached.' },
    queRecibes: { es: 'Un cheque', en: 'A check' },
    fuerte: { es: 'Libertad de elegir, poca burocracia, quita el estigma de pedir ayuda.', en: 'Freedom of choice, little bureaucracy, removes the stigma of asking for help.' },
    debil: { es: 'Es caro a escala y no cambia quién es dueño de lo que produce el valor. Queda abierto si el ingreso sin propiedad deja a la gente dependiente en vez de dueña.', en: 'Expensive at scale and does not change who owns what produces value. It remains open whether income without ownership leaves people dependent rather than owners.' },
    puntos: { propiedad: 1, costo: 1, control: 2, ia: 2, evidencia: 3 },
    evidencia: [
      { texto: { es: 'Finlandia (2017–2018): 2,000 personas desempleadas recibieron €560 al mes. Mejoró el bienestar; el efecto en empleo fue pequeño.', en: 'Finland (2017–2018): 2,000 unemployed people received €560 a month. Well-being improved; the employment effect was small.' }, fuente: 'Kela / STM Finlandia', url: 'https://stm.fi/en/-/perustulokokeilun-tulokset-tyollisyysvaikutukset-vahaisia-toimeentulo-ja-psyykkinen-terveys-koettiin-paremmaksi' },
      { texto: { es: 'Stockton, California (2019–2021): 125 residentes recibieron $500 al mes. En el primer año, el empleo a tiempo completo subió más que en el grupo control.', en: 'Stockton, California (2019–2021): 125 residents received $500 a month. In year one, full-time employment rose more than in the control group.' }, fuente: 'SEED', url: 'https://www.stocktondemonstration.org/' },
    ],
  },
  {
    id: 'ubs',
    nombre: { es: 'Servicios Básicos Universales', en: 'Universal Basic Services' },
    corto: { es: 'UBS', en: 'UBS' },
    idea: { es: 'Salud, educación, transporte, vivienda y conectividad garantizados como servicio, no como dinero.', en: 'Health, education, transport, housing and connectivity guaranteed as services, not cash.' },
    queRecibes: { es: 'Servicios', en: 'Services' },
    fuerte: { es: 'Llega más a quien menos tiene: en la OCDE, los servicios públicos equivalen al 76% del ingreso del quintil más pobre y al 14% del más rico.', en: 'Reaches those with least: across the OECD, public services equal 76% of the poorest quintile’s income and 14% of the richest.' },
    debil: { es: 'Depende de un Estado que funcione. Donde el servicio es malo, el derecho existe en papel.', en: 'Depends on a functioning state. Where service is poor, the right exists only on paper.' },
    puntos: { propiedad: 2, costo: 3, control: 3, ia: 2, evidencia: 4 },
    evidencia: [
      { texto: { es: 'UCL Institute for Global Prosperity: ampliar los servicios universales reduce la pobreza con más eficacia que un ingreso básico y cuesta menos.', en: 'UCL Institute for Global Prosperity: expanding universal services reduces poverty more effectively than a basic income, at lower cost.' }, fuente: 'UCL', url: 'https://www.ucl.ac.uk/news/2019/may/expanding-basic-services-could-be-more-effective-reducing-poverty-universal-basic-income' },
      { texto: { es: 'Ian Gough: los servicios públicos valen el 76% del ingreso neto del quintil más pobre, contra 14% del más rico.', en: 'Ian Gough: public services are worth 76% of the poorest quintile’s net income, versus 14% for the richest.' }, fuente: 'UNESCO Inclusive Policy Lab', url: 'https://en.unesco.org/inclusivepolicylab/node/1773' },
    ],
  },
  {
    id: 'empleo',
    nombre: { es: 'Garantía de Empleo', en: 'Job Guarantee' },
    corto: { es: 'Empleo', en: 'Jobs' },
    idea: { es: 'El Estado ofrece trabajo útil a salario digno a quien lo quiera.', en: 'The state offers useful work at a living wage to anyone who wants it.' },
    queRecibes: { es: 'Un empleo', en: 'A job' },
    fuerte: { es: 'Da ingreso, rutina y pertenencia; el trabajo se dirige a lo que la comunidad necesita.', en: 'Provides income, routine and belonging; work goes where the community needs it.' },
    debil: { es: 'Difícil de administrar bien y puede volverse clientelismo. No responde a qué pasa con el trabajo que la IA desplaza.', en: 'Hard to run well and can turn into patronage. Does not answer what happens to work AI displaces.' },
    puntos: { propiedad: 1, costo: 2, control: 2, ia: 1, evidencia: 3 },
    evidencia: [
      { texto: { es: 'India, MGNREGA (desde 2005): garantiza por ley 100 días de empleo al año a cada hogar rural que lo pida.', en: 'India, MGNREGA (since 2005): guarantees by law 100 days of work a year to every rural household that asks.' }, fuente: 'Gobierno de India', url: 'https://nrega.dord.gov.in/' },
      { texto: { es: 'Gramatneusiedl (Marienthal), Austria (2020–2024): piloto de empleo garantizado para desempleados de larga duración en todo un pueblo.', en: 'Gramatneusiedl (Marienthal), Austria (2020–2024): a guaranteed-employment pilot for the long-term unemployed across an entire town.' }, fuente: 'University of Oxford', url: 'https://www.ox.ac.uk/news/2020-11-02-world-s-first-universal-jobs-guarantee-experiment-starts-austria' },
    ],
  },
  {
    id: 'fondo',
    nombre: { es: 'Fondo de Capital Ciudadano', en: 'Citizen Wealth Fund' },
    corto: { es: 'Fondo', en: 'Fund' },
    idea: { es: 'Un fondo público invierte la riqueza común y le paga un dividendo a cada residente, o le guarda capital a cada niño.', en: 'A public fund invests common wealth and pays every resident a dividend, or sets aside capital for every child.' },
    queRecibes: { es: 'Un dividendo', en: 'A dividend' },
    fuerte: { es: 'Convierte un recurso común en patrimonio de todos, no del que llegó primero.', en: 'Turns a common resource into everyone’s wealth, not just the first mover’s.' },
    debil: { es: 'La gente cobra pero no decide: la administración queda en manos de un consejo, no de los dueños.', en: 'People get paid but do not decide: management sits with a board, not the owners.' },
    puntos: { propiedad: 3, costo: 4, control: 2, ia: 3, evidencia: 3 },
    evidencia: [
      { texto: { es: 'Alaska Permanent Fund (dividendo desde 1982): los residentes elegibles reciben una parte de los rendimientos de un fondo creado con ingresos del petróleo.', en: 'Alaska Permanent Fund (dividend since 1982): eligible residents receive a share of the returns of a fund built from oil revenue.' }, fuente: 'Alaska Permanent Fund Corp.', url: 'https://apfc.org/?p=2030' },
      { texto: { es: 'Connecticut Baby Bonds (desde 2023): $3,200 invertidos por cada niño nacido bajo Medicaid, para usar de adulto.', en: 'Connecticut Baby Bonds (since 2023): $3,200 invested for each child born on Medicaid, to use as an adult.' }, fuente: 'CT Treasurer', url: 'https://portal.ct.gov/ott/ct-baby-bonds/faq' },
    ],
  },
  {
    id: 'coop',
    nombre: { es: 'Propiedad Cooperativa', en: 'Cooperative Ownership' },
    corto: { es: 'Co-op', en: 'Co-op' },
    idea: { es: 'Las comunidades son dueñas de los datos, las plataformas y el capital que generan valor. Un socio, un voto.', en: 'Communities own the data, platforms and capital that create value. One member, one vote.' },
    queRecibes: { es: 'Una silla en la mesa', en: 'A seat at the table' },
    fuerte: { es: 'Es la única opción de la lista que apunta a cambiar quién es dueño. Puerto Rico ya tiene la infraestructura: un tercio de la población es socia de una cooperativa.', en: 'The only option here that aims to change who owns. Puerto Rico already has the infrastructure: a third of the population co-owns a cooperative.' },
    debil: { es: 'Crecer sin perder el control democrático es difícil: las cooperativas de ahorro y crédito pasaron de 108 en 2022 a 91 en marzo de 2026 (COSSEC). Y casi no aparecen en IA.', en: 'Growing without losing democratic control is hard: credit unions fell from 108 in 2022 to 91 in March 2026 (COSSEC). And they are nearly absent from AI.' },
    puntos: { propiedad: 5, costo: 4, control: 5, ia: 4, evidencia: 3 },
    evidencia: [
      { texto: { es: 'Puerto Rico: 1,161,760 socios de cooperativas (COSSEC, 2do trimestre 2025). Movimiento desde 1873.', en: 'Puerto Rico: 1,161,760 cooperative members (COSSEC, Q2 2025). A movement dating to 1873.' }, fuente: 'COSSEC / Primera Hora', url: 'https://www.primerahora.com/noticias/puerto-rico/notas/cooperativas-en-la-isla-cuentan-con-mas-socios-ahora-que-hace-cuatro-anos/' },
      { texto: { es: 'Scholz y Tortorici: las cooperativas están casi ausentes del desarrollo de IA, en medio de monopolios y extracción de datos.', en: 'Scholz & Tortorici: cooperatives are nearly absent from AI development, amid monopolies and data extraction.' }, fuente: 'Cooperative AI?', url: 'https://cyber.harvard.edu/story/2025-10/cooperative-ai' },
      { texto: { es: 'Consolidación: 108 cooperativas de ahorro y crédito en 2022, 91 en marzo de 2026. Pregunta abierta: cómo crecer sin perder el control democrático.', en: 'Consolidation: 108 credit unions in 2022, 91 in March 2026. Open question: how to grow without losing democratic control.' }, fuente: 'COSSEC', url: 'https://docs.pr.gov/files/COSSEC/Documentos%20Cooperativas/Estadisticas%20Industria%20Cooperativas%20de%20Ahorro%20y%20Credito/Estad%C3%ADsticas_Industria_Cooperativas_AC_MAR_2026.pdf' },
    ],
    tesis: true,
  },
]
