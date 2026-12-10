'use client';

import { useEffect, useId, useMemo, useRef, useState } from 'react';
import styles from './ChequeVsSilla.module.css';

type Lang = 'es' | 'en';
type Shares = { c: number; s: number; p: number };
type Key = keyof Shares;

const UI = {
  es: {
    eyebrow: 'El cheque o la silla',
    title: 'El mismo presupuesto, tres destinos',
    lead: 'Un cheque te da efectivo. Una cooperativa te da una silla en la mesa. Reparte el mismo dinero público y mira qué le queda a un hogar.',
    budget: 'Presupuesto por persona al año',
    years: 'Años',
    yearsUnit: (n: number) => (n === 1 ? 'año' : 'años'),
    split: 'Cómo se reparte',
    presets: 'Atajos',
    pAll: { c: 'Todo cheque', s: 'Todo servicios', p: 'Todo propiedad', mix: 'Mezcla' },
    cheque: 'Cheque',
    servicios: 'Servicios',
    propiedad: 'Propiedad',
    chequeSub: 'efectivo',
    serviciosSub: 'servicios universales',
    propiedadSub: 'capital cooperativo',
    assumptions: 'Supuestos',
    ret: 'Rendimiento anual del capital cooperativo',
    div: 'Parte del rendimiento pagada como dividendo (el resto se reinvierte)',
    cashTotal: 'Efectivo recibido',
    cashLeft: 'Patrimonio que queda',
    cashLeftNote: 'se consume',
    svcTotal: 'Servicios recibidos',
    gTitle: 'Peso de los servicios sobre el ingreso',
    gPoor: 'Quintil más pobre',
    gRich: 'Quintil más rico',
    gNote: (x: string) => `Cada dólar en servicios pesa unas ${x} veces más, en relación con el ingreso, para el hogar más pobre (76 / 14).`,
    eqEnd: 'Capital que queda y es tuyo',
    eqDiv: 'Dividendos recibidos',
    votes: 'Votos',
    votesNote: '1 socio = 1 voto',
    votesLabel: (p: number) => `Silla en la mesa: ${p}% llena`,
    compare: 'Recibido vs. queda tuyo',
    received: 'recibido',
    yours: 'queda tuyo',
    summary: (n: number, y: string, c: string, s: string, o: string) =>
      `Después de ${n} ${n === 1 ? 'año' : 'años'}: recibiste ${c} en efectivo, ${s} en servicios y eres dueño de ${o}.`,
    caption: 'Modelo ilustrativo con supuestos editables, no una proyección. Fuente del 76%/14%:',
    source: 'Ian Gough vía UNESCO Inclusive Policy Lab',
  },
  en: {
    eyebrow: 'The check or the seat',
    title: 'The same budget, three destinations',
    lead: 'A check gives you cash. A cooperative gives you a seat at the table. Split the same public money and see what a household is left with.',
    budget: 'Budget per person per year',
    years: 'Years',
    yearsUnit: (n: number) => (n === 1 ? 'year' : 'years'),
    split: 'How it is split',
    presets: 'Presets',
    pAll: { c: 'All check', s: 'All services', p: 'All ownership', mix: 'Mix' },
    cheque: 'Check',
    servicios: 'Services',
    propiedad: 'Ownership',
    chequeSub: 'cash',
    serviciosSub: 'universal services',
    propiedadSub: 'cooperative equity',
    assumptions: 'Assumptions',
    ret: 'Annual return on cooperative equity',
    div: 'Share of returns paid as dividend (the rest is reinvested)',
    cashTotal: 'Cash received',
    cashLeft: 'Wealth left',
    cashLeftNote: 'consumed',
    svcTotal: 'Services received',
    gTitle: 'Weight of services relative to income',
    gPoor: 'Poorest quintile',
    gRich: 'Richest quintile',
    gNote: (x: string) => `Each services dollar weighs about ${x}x more relative to income for the poorest household (76 / 14).`,
    eqEnd: 'Equity left, and it is yours',
    eqDiv: 'Dividends received',
    votes: 'Votes',
    votesNote: '1 member = 1 vote',
    votesLabel: (p: number) => `Seat at the table: ${p}% filled`,
    compare: 'Received vs. still yours',
    received: 'received',
    yours: 'still yours',
    summary: (n: number, y: string, c: string, s: string, o: string) =>
      `After ${n} ${n === 1 ? 'year' : 'years'}: you received ${c} in cash, ${s} in services and you own ${o}.`,
    caption: 'Illustrative model with editable assumptions, not a projection. Source of the 76%/14%:',
    source: 'Ian Gough via UNESCO Inclusive Policy Lab',
  },
} as const;

const SOURCE_URL = 'https://en.unesco.org/inclusivepolicylab/node/1773';

function rebalance(prev: Shares, key: Key, raw: number): Shares {
  const v = Math.max(0, Math.min(100, Math.round(raw)));
  const others = (['c', 's', 'p'] as Key[]).filter((k) => k !== key);
  const rest = 100 - v;
  const sum = prev[others[0]] + prev[others[1]];
  const next: Shares = { ...prev, [key]: v };
  if (sum === 0) {
    const a = Math.round(rest / 2);
    next[others[0]] = a;
    next[others[1]] = rest - a;
  } else {
    const a = Math.round((prev[others[0]] / sum) * rest);
    next[others[0]] = a;
    next[others[1]] = rest - a;
  }
  return next;
}

function useReduced() {
  const [r, setR] = useState(false);
  useEffect(() => {
    const m = window.matchMedia('(prefers-reduced-motion: reduce)');
    setR(m.matches);
    const f = () => setR(m.matches);
    m.addEventListener('change', f);
    return () => m.removeEventListener('change', f);
  }, []);
  return r;
}

function useCountUp(target: number, reduced: boolean) {
  const [v, setV] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    if (reduced) {
      from.current = target;
      setV(target);
      return;
    }
    const start = from.current;
    const t0 = performance.now();
    const dur = 700;
    let raf = 0;
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / dur);
      const e = 1 - Math.pow(1 - k, 3);
      const cur = start + (target - start) * e;
      from.current = cur;
      setV(cur);
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, reduced]);
  return v;
}

function Money({ value, fmt, reduced, className }: { value: number; fmt: Intl.NumberFormat; reduced: boolean; className?: string }) {
  const v = useCountUp(value, reduced);
  return <span className={className}>{fmt.format(Math.round(v))}</span>;
}

export default function ChequeVsSilla({ lang }: { lang: 'es' | 'en' }) {
  const t = UI[lang as Lang] ?? UI.es;
  const uid = useId();
  const reduced = useReduced();

  const [budget, setBudget] = useState(1200);
  const [years, setYears] = useState(10);
  const [sh, setSh] = useState<Shares>({ c: 100, s: 0, p: 0 });
  const [ret, setRet] = useState(4);
  const [div, setDiv] = useState(50);

  const fmt = useMemo(
    () => new Intl.NumberFormat(lang === 'es' ? 'es-PR' : 'en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }),
    [lang],
  );

  const r = useMemo(() => {
    const cash = budget * (sh.c / 100) * years;
    const services = budget * (sh.s / 100) * years;
    const contrib = budget * (sh.p / 100);
    const rate = ret / 100;
    const d = div / 100;
    let bal = 0;
    let divs = 0;
    for (let y = 0; y < years; y++) {
      bal += contrib;
      const gain = bal * rate;
      divs += gain * d;
      bal += gain * (1 - d);
    }
    return { cash, services, equity: bal, divs };
  }, [budget, years, sh, ret, div]);

  const ratio = (76 / 14).toFixed(1);
  const ratioTxt = lang === 'es' ? ratio.replace('.', ',') : ratio;

  const scale = Math.max(r.cash, r.services, r.divs + r.equity, 1);
  const frac = (n: number) => `scaleX(${Math.min(1, n / scale)})`;

  const buckets: { k: Key; label: string; sub: string; color: string; recv: number; keep: number }[] = [
    { k: 'c', label: t.cheque, sub: t.chequeSub, color: 'var(--sg-tertiary)', recv: r.cash, keep: 0 },
    { k: 's', label: t.servicios, sub: t.serviciosSub, color: 'var(--sg-secondary)', recv: r.services, keep: 0 },
    { k: 'p', label: t.propiedad, sub: t.propiedadSub, color: 'var(--sg-primary)', recv: r.divs, keep: r.equity },
  ];

  const presets: { id: string; label: string; v: Shares }[] = [
    { id: 'c', label: t.pAll.c, v: { c: 100, s: 0, p: 0 } },
    { id: 's', label: t.pAll.s, v: { c: 0, s: 100, p: 0 } },
    { id: 'p', label: t.pAll.p, v: { c: 0, s: 0, p: 100 } },
    { id: 'm', label: t.pAll.mix, v: { c: 34, s: 33, p: 33 } },
  ];

  return (
    <section className={`${styles.root} sg-card`} aria-labelledby={`${uid}-t`} data-reduced={reduced ? 'true' : 'false'}>
      <p className="sg-eyebrow">{t.eyebrow}</p>
      <h3 id={`${uid}-t`} className={styles.title}>{t.title}</h3>
      <p className="sg-lead">{t.lead}</p>

      <div className={styles.grid}>
        <div className={styles.controls}>
          <div className={styles.field}>
            <label htmlFor={`${uid}-b`} className={styles.label}>
              {t.budget} <strong className={styles.val}>{fmt.format(budget)}</strong>
            </label>
            <input id={`${uid}-b`} type="range" min={300} max={5000} step={50} value={budget} onChange={(e) => setBudget(+e.target.value)} />
          </div>

          <div className={styles.field}>
            <label htmlFor={`${uid}-y`} className={styles.label}>
              {t.years} <strong className={styles.val}>{years} {t.yearsUnit(years)}</strong>
            </label>
            <input id={`${uid}-y`} type="range" min={1} max={20} step={1} value={years} onChange={(e) => setYears(+e.target.value)} />
          </div>

          <fieldset className={styles.fieldset}>
            <legend className={styles.label}>{t.split}</legend>
            <div className={styles.splitBar} aria-hidden="true">
              {buckets.map((b) => (
                <span key={b.k} className={styles.seg} style={{ flexGrow: sh[b.k], background: b.color, minWidth: sh[b.k] > 0 ? 8 : 0 }}>
                  {sh[b.k] >= 14 ? `${sh[b.k]}%` : ''}
                </span>
              ))}
            </div>
            {buckets.map((b) => (
              <div key={b.k} className={styles.splitRow}>
                <label htmlFor={`${uid}-${b.k}`} className={styles.splitLabel}>
                  <i className={styles.dot} style={{ background: b.color }} />
                  {b.label} <span className="sg-note">({b.sub})</span>
                  <strong className={styles.val}>{sh[b.k]}%</strong>
                </label>
                <input
                  id={`${uid}-${b.k}`}
                  type="range"
                  min={0}
                  max={100}
                  step={1}
                  value={sh[b.k]}
                  style={{ accentColor: b.color }}
                  onChange={(e) => setSh((p) => rebalance(p, b.k, +e.target.value))}
                />
              </div>
            ))}
            <div className={styles.chips} role="group" aria-label={t.presets}>
              {presets.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  className="sg-chip"
                  aria-pressed={sh.c === p.v.c && sh.s === p.v.s && sh.p === p.v.p}
                  onClick={() => setSh(p.v)}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </fieldset>

          <details className={styles.details}>
            <summary className={styles.summaryToggle}>{t.assumptions}</summary>
            <div className={styles.field}>
              <label htmlFor={`${uid}-r`} className={styles.label}>
                {t.ret} <strong className={styles.val}>{ret}%</strong>
              </label>
              <input id={`${uid}-r`} type="range" min={0} max={8} step={0.5} value={ret} onChange={(e) => setRet(+e.target.value)} />
            </div>
            <div className={styles.field}>
              <label htmlFor={`${uid}-d`} className={styles.label}>
                {t.div} <strong className={styles.val}>{div}%</strong>
              </label>
              <input id={`${uid}-d`} type="range" min={0} max={100} step={5} value={div} onChange={(e) => setDiv(+e.target.value)} />
            </div>
          </details>
        </div>

        <div className={styles.outputs}>
          <p className={styles.sentence} aria-live="polite">
            {t.summary(years, '', fmt.format(Math.round(r.cash)), fmt.format(Math.round(r.services)), fmt.format(Math.round(r.equity)))}
          </p>

          <div className={styles.cards}>
            <div className={styles.out} style={{ background: 'var(--sg-tertiary-container)', color: 'var(--sg-on-tertiary-container)' }}>
              <span className={styles.outLabel}>{t.cashTotal}</span>
              <Money value={r.cash} fmt={fmt} reduced={reduced} className={styles.big} />
              <span className={styles.outSub}>{t.cashLeft}: {fmt.format(0)} <em>({t.cashLeftNote})</em></span>
            </div>

            <div className={styles.out} style={{ background: 'var(--sg-secondary-container)', color: 'var(--sg-on-secondary-container)' }}>
              <span className={styles.outLabel}>{t.svcTotal}</span>
              <Money value={r.services} fmt={fmt} reduced={reduced} className={styles.big} />
              <div className={styles.gough} role="img" aria-label={`${t.gPoor} 76%, ${t.gRich} 14%`}>
                <span className={styles.gRow}><small>{t.gPoor}</small><i className={styles.gBar} style={{ width: '76%' }} /><b>76%</b></span>
                <span className={styles.gRow}><small>{t.gRich}</small><i className={styles.gBar} style={{ width: '14%', opacity: 0.55 }} /><b>14%</b></span>
              </div>
              <span className={styles.outSub}>{t.gNote(ratioTxt)}</span>
            </div>

            <div className={styles.out} style={{ background: 'var(--sg-primary-container)', color: 'var(--sg-on-primary-container)' }}>
              <span className={styles.outLabel}>{t.eqEnd}</span>
              <Money value={r.equity} fmt={fmt} reduced={reduced} className={styles.big} />
              <span className={styles.outSub}>{t.eqDiv}: <Money value={r.divs} fmt={fmt} reduced={reduced} /></span>
              <div className={styles.votes}>
                <Chair fill={sh.p} label={t.votesLabel(sh.p)} />
                <span><strong>{t.votes}</strong><br /><small>{t.votesNote}</small></span>
              </div>
            </div>
          </div>

          <div className={styles.compare}>
            <h4 className={styles.cmpTitle}>{t.compare}</h4>
            {buckets.map((b) => (
              <div key={b.k} className={styles.cmpRow}>
                <span className={styles.cmpName}>{b.label}</span>
                <div className={styles.track}>
                  <span className={styles.barRecv} style={{ transform: frac(b.recv), background: b.color }} title={t.received} />
                  <span className={styles.barKeep} style={{ transform: frac(b.keep), background: b.color }} title={t.yours} />
                </div>
                <span className={styles.cmpNums}>
                  {t.received} {fmt.format(Math.round(b.recv))} · {t.yours} {fmt.format(Math.round(b.keep))}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <p className="sg-note">
        {t.caption}{' '}
        <a className="sg-link" href={SOURCE_URL} target="_blank" rel="noopener noreferrer">{t.source}</a>.
      </p>
    </section>
  );
}

function Chair({ fill, label }: { fill: number; label: string }) {
  const path = (
    <>
      <rect x="14" y="4" width="28" height="30" rx="8" />
      <rect x="10" y="32" width="36" height="10" rx="5" />
      <rect x="14" y="42" width="6" height="14" rx="3" />
      <rect x="36" y="42" width="6" height="14" rx="3" />
    </>
  );
  return (
    <span className={styles.chair} role="img" aria-label={label}>
      <svg viewBox="0 0 56 60" width="56" height="60" aria-hidden="true" className={styles.chairGhost}>{path}</svg>
      <svg
        viewBox="0 0 56 60"
        width="56"
        height="60"
        aria-hidden="true"
        className={styles.chairSolid}
        style={{ clipPath: `inset(${100 - fill}% 0 0 0)` }}
      >
        {path}
      </svg>
    </span>
  );
}
