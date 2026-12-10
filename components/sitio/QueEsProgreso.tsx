'use client';

import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { EJES, indice, puntaje, puntajeEje, type EjeId } from '@/lib/sitio/progreso';
import styles from './QueEsProgreso.module.css';

type Lang = 'es' | 'en';
type Pesos = Record<EjeId, number>;
type Preset = 'igual' | 'acceso' | 'propiedad' | null;

const UI = {
  es: {
    weightsTitle: 'Cuánto pesa cada eje',
    weightOf: (n: number) => `Peso ${n} de 10`,
    weightShort: (n: number) => `Peso ${n}`,
    presets: 'Preajustes',
    igual: 'Todo pesa igual',
    acceso: 'Primero el acceso',
    propiedad: 'Primero la propiedad',
    legend: 'Puerto Rico frente a la referencia, con tus pesos',
    scoreOf: 'de 100',
    noScore: 'Sin dato',
    axisScores: 'Puntaje por eje',
    sentence: (up: string, down: string) =>
      `Con estos pesos, lo que más sube la foto es ${up} y lo que más la baja es ${down}.`,
    sentenceOne: (x: string) => `Con estos pesos, el único eje que cuenta es ${x}.`,
    empty: 'Dale peso a por lo menos un eje.',
    tableTitle: 'De dónde salen los números',
    tableCaption: 'Indicadores usados, con valor de Puerto Rico, referencia, año y fuente',
    thAxis: 'Eje',
    thIndicator: 'Indicador',
    thPr: 'Puerto Rico',
    thRef: 'Referencia',
    thYear: 'Año',
    thSource: 'Fuente',
    noRef: 'Sin referencia',
    caption:
      'Modelo ilustrativo para discutir. Cada puntaje compara a Puerto Rico con una referencia (100 = igual o mejor que la referencia). Cambiar los indicadores o los pesos cambia la foto, y esa es la discusión.',
    invite: '¿Qué indicador falta? Escríbeme.',
    locale: 'es-PR',
  },
  en: {
    weightsTitle: 'How much each axis weighs',
    weightOf: (n: number) => `Weight ${n} of 10`,
    weightShort: (n: number) => `Weight ${n}`,
    presets: 'Presets',
    igual: 'Everything weighs the same',
    acceso: 'Access first',
    propiedad: 'Ownership first',
    legend: 'Puerto Rico against the reference, with your weights',
    scoreOf: 'out of 100',
    noScore: 'No data',
    axisScores: 'Score by axis',
    sentence: (up: string, down: string) =>
      `With these weights, what lifts the picture most is ${up} and what pulls it down most is ${down}.`,
    sentenceOne: (x: string) => `With these weights, the only axis that counts is ${x}.`,
    empty: 'Give weight to at least one axis.',
    tableTitle: 'Where the numbers come from',
    tableCaption: 'Indicators used, with the Puerto Rico value, reference, year and source',
    thAxis: 'Axis',
    thIndicator: 'Indicator',
    thPr: 'Puerto Rico',
    thRef: 'Reference',
    thYear: 'Year',
    thSource: 'Source',
    noRef: 'No reference',
    caption:
      'Illustrative model for discussion. Each score compares Puerto Rico with a reference (100 = equal to or better than the reference). Changing the indicators or the weights changes the picture, and that is the discussion.',
    invite: 'Which indicator is missing? Write to me.',
    locale: 'en-US',
  },
} as const;

const PRESETS: Record<Exclude<Preset, null>, Pesos> = {
  igual: { educacion: 5, accesibilidad: 5, conexiones: 5, propiedad: 5, ejecucion: 5 },
  acceso: { educacion: 10, accesibilidad: 10, conexiones: 3, propiedad: 3, ejecucion: 3 },
  propiedad: { educacion: 3, accesibilidad: 3, conexiones: 10, propiedad: 10, ejecucion: 3 },
};

function useCount(target: number, reduced: boolean): number {
  const [val, setVal] = useState(target);
  const from = useRef(target);
  const cur = useRef(target);
  useEffect(() => {
    if (reduced) {
      cur.current = target;
      setVal(target);
      return;
    }
    from.current = cur.current;
    const start = performance.now();
    const dur = 900;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / dur);
      const e = 1 - Math.pow(1 - p, 3);
      cur.current = from.current + (target - from.current) * e;
      setVal(cur.current);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, reduced]);
  return val;
}

export default function QueEsProgreso({ lang }: { lang: Lang }) {
  const t = UI[lang];
  const uid = useId();
  const [pesos, setPesos] = useState<Pesos>({ ...PRESETS.igual });
  const [preset, setPreset] = useState<Preset>('igual');
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);

  const nf = useMemo(() => new Intl.NumberFormat(t.locale, { maximumFractionDigits: 0 }), [t.locale]);
  const nf1 = useMemo(() => new Intl.NumberFormat(t.locale, { maximumFractionDigits: 1 }), [t.locale]);

  const idx = indice(pesos);
  const aIdx = useCount(idx === null ? 0 : idx, reduced);

  const filas = EJES.map((e) => ({ eje: e, score: puntajeEje(e), w: pesos[e.id] }));

  // Contribución al índice: peso * puntaje. Solo ejes con peso y puntaje.
  const elegibles = filas.filter((f) => f.score !== null && f.w > 0);
  let up = null as (typeof filas)[number] | null;
  let down = null as (typeof filas)[number] | null;
  for (let i = 0; i < elegibles.length; i++) {
    const f = elegibles[i];
    const c = f.w * (f.score as number);
    if (up === null || c > up.w * (up.score as number)) up = f;
    if (down === null || c < down.w * (down.score as number)) down = f;
  }

  let frase: string;
  if (idx === null || up === null || down === null) frase = t.empty;
  else if (up.eje.id === down.eje.id) frase = t.sentenceOne(up.eje.nombre[lang]);
  else frase = t.sentence(up.eje.nombre[lang], down.eje.nombre[lang]);

  const setPeso = (id: EjeId, v: number) => {
    setPesos((p) => ({ ...p, [id]: v }));
    setPreset(null);
  };
  const aplicar = (k: Exclude<Preset, null>) => {
    setPesos({ ...PRESETS[k] });
    setPreset(k);
  };

  const fmtVal = (n: number, unidad: string) => `${nf1.format(n)}${unidad ? (unidad === '%' ? '%' : ` ${unidad}`) : ''}`;

  return (
    <section className={`sg-card ${styles.root}`} aria-labelledby={`${uid}-h`}>
      <h3 id={`${uid}-h`} className={styles.vh}>{t.weightsTitle}</h3>

      <div className={styles.grid}>
        <div className={styles.controls}>
          <div role="group" aria-label={t.presets} className={styles.seg}>
            {(['igual', 'acceso', 'propiedad'] as const).map((k) => (
              <button key={k} type="button" className="sg-chip" aria-pressed={preset === k} onClick={() => aplicar(k)}>
                {t[k]}
              </button>
            ))}
          </div>

          {EJES.map((e) => {
            const w = pesos[e.id];
            return (
              <div className={styles.field} key={e.id}>
                <label htmlFor={`${uid}-${e.id}`} className={styles.label}>
                  <span>{e.nombre[lang]}</span>
                  <strong className={styles.val}>{w}</strong>
                </label>
                <p id={`${uid}-${e.id}-q`} className={styles.q}>{e.pregunta[lang]}</p>
                <input
                  id={`${uid}-${e.id}`}
                  type="range"
                  min={0}
                  max={10}
                  step={1}
                  value={w}
                  aria-describedby={`${uid}-${e.id}-q`}
                  aria-valuetext={t.weightOf(w)}
                  onChange={(ev) => setPeso(e.id, +ev.target.value)}
                />
              </div>
            );
          })}
        </div>

        <div className={styles.out}>
          <p className={`sg-display ${styles.big}`} aria-hidden="true">{idx === null ? '–' : nf.format(aIdx)}</p>
          <p className={styles.legend}>
            <span className={styles.vh}>{idx === null ? t.noScore : `${nf.format(idx)} ${t.scoreOf}. `}</span>
            {t.legend}
          </p>

          <ul className={styles.bars} aria-label={t.axisScores}>
            {filas.map((f) => {
              const pct = f.score === null ? 0 : f.score;
              const op = 0.35 + 0.65 * (f.w / 10);
              const h = 0.55 + 0.7 * (f.w / 10);
              return (
                <li key={f.eje.id} className={styles.row}>
                  <span className={styles.rowName}>
                    {f.eje.nombre[lang]}
                    <span className={styles.rowW}>{t.weightShort(f.w)}</span>
                  </span>
                  <span className={styles.track} aria-hidden="true" style={{ height: `${h}rem` }}>
                    <span className={styles.fill} style={{ width: `${pct}%`, opacity: op }} />
                  </span>
                  <span className={styles.rowScore}>{f.score === null ? t.noScore : nf.format(f.score)}</span>
                </li>
              );
            })}
          </ul>

          <p className={styles.sentence} aria-live="polite" aria-atomic="true">{frase}</p>
        </div>
      </div>

      <h4 className={styles.tableTitle}>{t.tableTitle}</h4>
      <div className={styles.tableWrap} role="region" aria-label={t.tableTitle} tabIndex={0}>
        <table className={styles.table}>
          <caption className={styles.vh}>{t.tableCaption}</caption>
          <thead>
            <tr>
              <th scope="col">{t.thAxis}</th>
              <th scope="col">{t.thIndicator}</th>
              <th scope="col">{t.thPr}</th>
              <th scope="col">{t.thRef}</th>
              <th scope="col">{t.thYear}</th>
              <th scope="col">{t.thSource}</th>
            </tr>
          </thead>
          <tbody>
            {EJES.map((e) =>
              e.indicadores.map((ind, i) => {
                const sc = puntaje(ind);
                return (
                  <tr key={`${e.id}-${i}`}>
                    {i === 0 && (
                      <th scope="row" rowSpan={e.indicadores.length}>{e.nombre[lang]}</th>
                    )}
                    <td>
                      {ind.nombre[lang]}
                      {ind.nota && <span className={styles.nota}>{ind.nota[lang]}</span>}
                    </td>
                    <td className={styles.num}>{fmtVal(ind.pr, ind.unidad)}</td>
                    <td className={styles.num}>
                      {ind.ref === null ? t.noRef : fmtVal(ind.ref, ind.unidad)}
                      {ind.ref !== null && ind.refNombre && <span className={styles.nota}>{ind.refNombre[lang]}</span>}
                      {sc !== null && <span className={styles.nota}>{nf.format(sc)} / 100</span>}
                    </td>
                    <td className={styles.num}>{ind.anio}</td>
                    <td>
                      <a href={ind.url} target="_blank" rel="noopener noreferrer">{ind.fuente}</a>
                    </td>
                  </tr>
                );
              }),
            )}
          </tbody>
        </table>
      </div>

      <p className={`sg-note ${styles.caption}`}>
        {t.caption} <a href="#contacto">{t.invite}</a>
      </p>
    </section>
  );
}
