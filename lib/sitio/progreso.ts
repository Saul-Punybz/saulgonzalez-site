export type Indicador = {
  nombre: { es: string; en: string }
  pr: number
  ref: number | null
  unidad: string
  refNombre: { es: string; en: string } | null
  anio: string
  mayorEsMejor: boolean
  fuente: string
  url: string
  nota?: { es: string; en: string }
}

export type EjeId = 'educacion' | 'accesibilidad' | 'conexiones' | 'propiedad' | 'ejecucion'

export type Eje = {
  id: EjeId
  nombre: { es: string; en: string }
  pregunta: { es: string; en: string }
  indicadores: Indicador[]
}

export const EJES: Eje[] = [
  {
    id: 'educacion',
    nombre: { es: 'Educación', en: 'Education' },
    pregunta: {
      es: '¿La gente tiene las destrezas para usar la tecnología, no solo consumirla?',
      en: 'Do people have the skills to use technology, not just consume it?',
    },
    indicadores: [
      {
        nombre: { es: 'Adultos de 25 años o más con bachillerato o más', en: 'Adults 25+ with a bachelor’s degree or higher' },
        pr: 30.8,
        ref: 36.2,
        unidad: '%',
        refNombre: { es: 'Estados Unidos', en: 'United States' },
        anio: '2023',
        mayorEsMejor: true,
        fuente: 'Censo, ACS 2023 (tabla B15003)',
        url: 'https://www2.census.gov/programs-surveys/acs/summary_file/2023/table-based-SF/data/1YRData/acsdt1y2023-b15003.dat',
      },
      {
        nombre: { es: 'Adultos de 25 años o más con escuela superior o más', en: 'Adults 25+ with high school or higher' },
        pr: 82.0,
        ref: 89.8,
        unidad: '%',
        refNombre: { es: 'Estados Unidos', en: 'United States' },
        anio: '2023',
        mayorEsMejor: true,
        fuente: 'Censo, ACS 2023 (tabla B15003)',
        url: 'https://www2.census.gov/programs-surveys/acs/summary_file/2023/table-based-SF/data/1YRData/acsdt1y2023-b15003.dat',
      },
      {
        nombre: { es: 'Matemáticas de octavo grado, puntuación promedio NAEP', en: 'Eighth-grade math, average NAEP score' },
        pr: 216,
        ref: 272,
        unidad: 'pts',
        refNombre: { es: 'Escuelas públicas de la nación', en: 'Nation, public schools' },
        anio: '2024',
        mayorEsMejor: true,
        fuente: 'NCES, NAEP 2024',
        url: 'https://nces.ed.gov/nationsreportcard/subject/publications/stt2024/pdf/2024219PR8.pdf',
        nota: { es: 'La escala NAEP va de 0 a 500. Comparar puntuaciones como porcentaje es una simplificación.', en: 'The NAEP scale runs from 0 to 500. Comparing scores as a percentage is a simplification.' },
      },
    ],
  },
  {
    id: 'accesibilidad',
    nombre: { es: 'Accesibilidad', en: 'Accessibility' },
    pregunta: {
      es: '¿Llega a todos, o solo a quien ya tenía señal, inglés y tarjeta?',
      en: 'Does it reach everyone, or only those who already had signal, English and a card?',
    },
    indicadores: [
      {
        nombre: { es: 'Hogares con suscripción de banda ancha', en: 'Households with a broadband subscription' },
        pr: 85.5,
        ref: 92.1,
        unidad: '%',
        refNombre: { es: 'Estados Unidos', en: 'United States' },
        anio: '2023',
        mayorEsMejor: true,
        fuente: 'Censo, ACS 2023 (tabla B28002)',
        url: 'https://www2.census.gov/programs-surveys/acs/summary_file/2023/table-based-SF/data/1YRData/acsdt1y2023-b28002.dat',
        nota: { es: 'Mide suscripción, no velocidad, costo ni calidad del servicio.', en: 'Measures subscription, not speed, cost or service quality.' },
      },
      {
        nombre: { es: 'Hogares con computadora', en: 'Households with a computer' },
        pr: 87.7,
        ref: 96.1,
        unidad: '%',
        refNombre: { es: 'Estados Unidos', en: 'United States' },
        anio: '2023',
        mayorEsMejor: true,
        fuente: 'Censo, ACS 2023 (tabla B28003)',
        url: 'https://www2.census.gov/programs-surveys/acs/summary_file/2023/table-based-SF/data/1YRData/acsdt1y2023-b28003.dat',
        nota: { es: 'El Censo cuenta el teléfono inteligente como computadora.', en: 'The Census counts a smartphone as a computer.' },
      },
    ],
  },
  {
    id: 'conexiones',
    nombre: { es: 'Conexiones y capital', en: 'Connections and capital' },
    pregunta: {
      es: '¿Hay redes para crecer juntos y atraer inversión?',
      en: 'Are there networks to grow together and attract investment?',
    },
    indicadores: [
      {
        nombre: { es: 'Personas de origen puertorriqueño que viven en Estados Unidos', en: 'People of Puerto Rican origin living in the United States' },
        pr: 5840782,
        ref: null,
        unidad: '',
        refNombre: null,
        anio: '2023',
        mayorEsMejor: true,
        fuente: 'Censo, ACS 2023 (tabla B03001)',
        url: 'https://www2.census.gov/programs-surveys/acs/summary_file/2023/table-based-SF/data/1YRData/acsdt1y2023-b03001.dat',
        nota: { es: 'En Puerto Rico viven 3,067,233 personas de origen puertorriqueño. Es contexto, no un puntaje: no se encontró una cifra oficial y comparable de capital invertido o de redes de negocio. Ese vacío también es parte de la discusión.', en: '3,067,233 people of Puerto Rican origin live in Puerto Rico. This is context, not a score: no official, comparable figure for invested capital or business networks was found. That gap is part of the discussion too.' },
      },
    ],
  },
  {
    id: 'propiedad',
    nombre: { es: 'Propiedad', en: 'Ownership' },
    pregunta: {
      es: '¿Quién es dueño de lo que se produce aquí?',
      en: 'Who owns what is produced here?',
    },
    indicadores: [
      {
        nombre: { es: 'Hogares que son dueños de su vivienda', en: 'Households that own their home' },
        pr: 68.4,
        ref: 65.2,
        unidad: '%',
        refNombre: { es: 'Estados Unidos', en: 'United States' },
        anio: '2023',
        mayorEsMejor: true,
        fuente: 'Censo, ACS 2023 (tabla B25003)',
        url: 'https://www2.census.gov/programs-surveys/acs/summary_file/2023/table-based-SF/data/1YRData/acsdt1y2023-b25003.dat',
      },
      {
        nombre: { es: 'Socios de cooperativas de ahorro y crédito, como por ciento de la población', en: 'Credit union members as a share of the population' },
        pr: 36.1,
        ref: 42.5,
        unidad: '%',
        refNombre: { es: 'Estados Unidos', en: 'United States' },
        anio: '2024',
        mayorEsMejor: true,
        fuente: 'COSSEC (dic. 2024), NCUA (4.º trimestre 2024) y Censo',
        url: 'https://docs.pr.gov/files/COSSEC/Documentos%20Cooperativas/Estadisticas%20Industria%20Cooperativas%20de%20Ahorro%20y%20Credito/Estad%C3%ADsticas_Industria_Cooperativas_AC_DIC_2024.pdf',
        nota: { es: 'Cálculo propio: 1,155,843 socios en Puerto Rico y 142.3 millones en Estados Unidos, divididos entre la población de 2023. Son membresías, no personas únicas.', en: 'Own calculation: 1,155,843 members in Puerto Rico and 142.3 million in the United States, divided by 2023 population. These are memberships, not unique people.' },
      },
    ],
  },
  {
    id: 'ejecucion',
    nombre: { es: 'Ejecución', en: 'Execution' },
    pregunta: {
      es: '¿Los planes se cumplen y las métricas son verdaderas?',
      en: 'Are plans carried out, and are the metrics true?',
    },
    indicadores: [
      {
        nombre: { es: 'Fondos de FEMA para la red eléctrica: obligados, del total asignado', en: 'FEMA funds for the power grid: obligated, out of the amount allotted' },
        pr: 84.1,
        ref: 100,
        unidad: '%',
        refNombre: { es: 'Todo lo asignado', en: 'Everything allotted' },
        anio: 'dic. 2025',
        mayorEsMejor: true,
        fuente: 'GAO-26-107772',
        url: 'https://files.gao.gov/reports/GAO-26-107772/index.html',
        nota: { es: 'Cálculo propio: $11.1 mil millones obligados de $13.2 mil millones. Solo cubre la red eléctrica.', en: 'Own calculation: $11.1 billion obligated out of $13.2 billion. Covers the power grid only.' },
      },
      {
        nombre: { es: 'Fondos de FEMA para la red eléctrica: desembolsados, de lo obligado', en: 'FEMA funds for the power grid: disbursed, out of the amount obligated' },
        pr: 24.3,
        ref: 100,
        unidad: '%',
        refNombre: { es: 'Todo lo obligado', en: 'Everything obligated' },
        anio: 'dic. 2025',
        mayorEsMejor: true,
        fuente: 'GAO-26-107772',
        url: 'https://files.gao.gov/reports/GAO-26-107772/index.html',
        nota: { es: 'Cálculo propio: $2.7 mil millones desembolsados de $11.1 mil millones. GAO indica que cerca del 75% no se ha desembolsado.', en: 'Own calculation: $2.7 billion disbursed out of $11.1 billion. GAO reports about 75% has not been disbursed.' },
      },
    ],
  },
]

/** 0-100 contra la referencia; null si no hay referencia. Sin redondear. */
export function puntaje(ind: Indicador): number | null {
  if (ind.ref === null) return null
  if (ind.mayorEsMejor) {
    if (ind.ref === 0) return null
    return Math.max(0, Math.min(100, (ind.pr / ind.ref) * 100))
  }
  if (ind.pr <= 0) return 100
  return Math.max(0, Math.min(100, (ind.ref / ind.pr) * 100))
}

/** Promedio de los puntajes no nulos del eje; null si ninguno. */
export function puntajeEje(eje: Eje): number | null {
  let sum = 0
  let n = 0
  for (let i = 0; i < eje.indicadores.length; i++) {
    const p = puntaje(eje.indicadores[i])
    if (p !== null) {
      sum += p
      n++
    }
  }
  return n === 0 ? null : sum / n
}

/** Promedio ponderado por los pesos del visitante; ignora ejes sin puntaje; null si la suma de pesos es 0. */
export function indice(pesos: Record<EjeId, number>, ejes: Eje[] = EJES): number | null {
  let num = 0
  let den = 0
  let totalPesos = 0
  for (let i = 0; i < ejes.length; i++) {
    const w = Math.max(0, pesos[ejes[i].id] || 0)
    totalPesos += w
    const p = puntajeEje(ejes[i])
    if (p !== null) {
      num += p * w
      den += w
    }
  }
  if (totalPesos === 0 || den === 0) return null
  return num / den
}
