'use client';

import { useEffect, useId, useMemo, useRef, useState } from 'react';
import styles from './SimuladorIncentivos.module.css';

type Lang = 'es' | 'en';
type Mode = 'free' | 'contract';
type ShareKey = 'reinv' | 'payroll' | 'know';

const UI = {
  es: {
    eyebrow: 'Política n.º 1',
    title: 'Incentivos con contrato',
    tagline: '¿Qué cambia cuando el incentivo viene con contrato? Mueve las condiciones y mira los números.',
    income: 'Ingreso neto de la empresa por año',
    regular: 'Tasa contributiva regular (supuesto)',
    incentive: 'Tasa con incentivo',
    mode: 'Modo',
    free: 'Sin contrato',
    contract: 'Con contrato',
    terms: 'Términos del contrato (% del ahorro contributivo)',
    reinv: 'Reinversión local',
    payroll: 'Nómina local nueva',
    know: 'Transferencia de conocimiento (formación, mentoría, compras locales)',
    voluntary: 'Lo que se queda voluntariamente',
    forgoes: 'Lo que el Estado deja de cobrar',
    perYear: 'por año',
    stays: 'Se queda en Puerto Rico',
    leaves: 'Sale',
    total: (a: string, s: string) => `En 10 años (horizonte fijo): ${a} que el Estado deja de cobrar, ${s} se quedan en Puerto Rico.`,
    sentence: (m: Mode, x: number) =>
      m === 'contract'
        ? `Con contrato, de cada $100 que el Estado deja de cobrar, $${x} se quedan trabajando aquí.`
        : `Sin contrato, de cada $100 que el Estado deja de cobrar, $${x} se quedan trabajando aquí.`,
    sumNote: 'La suma de los tres términos no pasa de 100%.',
    caption:
      'Modelo ilustrativo. Las tasas son supuestos editables, no asesoría contributiva; los porcentajes de reinversión son el tipo de condición que se propone discutir, no la ley vigente.',
    locale: 'es-PR',
  },
  en: {
    eyebrow: 'Policy no. 1',
    title: 'Incentives with a contract',
    tagline: 'What changes when the incentive comes with a contract? Move the terms and watch the numbers.',
    income: 'Company net income per year',
    regular: 'Regular tax rate (assumption)',
    incentive: 'Incentive rate',
    mode: 'Mode',
    free: 'No contract',
    contract: 'With contract',
    terms: 'Contract terms (% of the tax savings)',
    reinv: 'Local reinvestment',
    payroll: 'New local payroll',
    know: 'Knowledge transfer (training, mentoring, local procurement)',
    voluntary: 'What stays voluntarily',
    forgoes: 'What the state forgoes',
    perYear: 'per year',
    stays: 'Stays in Puerto Rico',
    leaves: 'Leaves',
    total: (a: string, s: string) => `Over 10 years (fixed horizon): ${a} forgone by the state, ${s} stays in Puerto Rico.`,
    sentence: (m: Mode, x: number) =>
      m === 'contract'
        ? `With a contract, of every $100 the state forgoes, $${x} stays here, working.`
        : `With no contract, of every $100 the state forgoes, $${x} stays here, working.`,
    sumNote: 'The three terms add up to at most 100%.',
    caption:
      'Illustrative model. Rates are editable assumptions, not tax advice; the reinvestment percentages are the kind of condition proposed for discussion, not current law.',
    locale: 'en-US',
  },
} as const;

const MIN_INC = 250_000;
const MAX_INC = 20_000_000;
const T_MAX = 1000;

function tToIncome(t: number): number {
  const raw = MIN_INC * Math.pow(MAX_INC / MIN_INC, t / T_MAX);
  const step = raw < 1_000_000 ? 10_000 : raw < 5_000_000 ? 50_000 : 250_000;
  return Math.min(MAX_INC, Math.max(MIN_INC, Math.round(raw / step) * step));
}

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

export default function SimuladorIncentivos({ lang }: { lang: Lang }) {
  const t = UI[lang];
  const uid = useId();
  const [tIdx, setTIdx] = useState(475);
  const [regular, setRegular] = useState(37.5);
  const [incentive, setIncentive] = useState(4);
  const [mode, setMode] = useState<Mode>('free');
  const [shares, setShares] = useState<Record<ShareKey, number>>({ reinv: 40, payroll: 25, know: 10 });
  const [voluntary, setVoluntary] = useState(15);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);

  const income = tToIncome(tIdx);
  const rate = Math.max(0, regular - incentive) / 100;
  const savings = income * rate;
  const sharePct = mode === 'contract' ? shares.reinv + shares.payroll + shares.know : voluntary;
  const stays = savings * (sharePct / 100);
  const leaves = savings - stays;

  const setShare = (key: ShareKey, raw: number) => {
    const v = Math.max(0, Math.min(100, raw));
    setShares((prev) => {
      const keys = (['reinv', 'payroll', 'know'] as ShareKey[]).filter((k) => k !== key);
      const others = keys.reduce((s, k) => s + prev[k], 0);
      const room = 100 - v;
      const next = { ...prev, [key]: v };
      if (others > room) {
        const f = others === 0 ? 0 : room / others;
        keys.forEach((k) => (next[k] = Math.floor(prev[k] * f)));
      }
      return next;
    });
  };

  const money = useMemo(() => {
    const n0 = new Intl.NumberFormat(t.locale, { maximumFractionDigits: 0 });
    const n1 = new Intl.NumberFormat(t.locale, { maximumFractionDigits: 1 });
    return (n: number) => {
      const r = Math.max(0, n);
      return r >= 1_000_000 ? `$${n1.format(r / 1_000_000)}M` : `$${n0.format(Math.round(r))}`;
    };
  }, [t.locale]);

  const aSav = useCount(savings, reduced);
  const aStay = useCount(stays, reduced);
  const aLeave = useCount(leaves, reduced);
  const aTotal = useCount(savings * 10, reduced);
  const aTotalStay = useCount(stays * 10, reduced);

  const per100 = Math.round(sharePct);
  const contract = mode === 'contract';
  const shareSum = shares.reinv + shares.payroll + shares.know;

  const num = (v: string, lo: number, hi: number, fallback: number) => {
    const n = parseFloat(v);
    return Number.isFinite(n) ? Math.min(hi, Math.max(lo, n)) : fallback;
  };

  return (
    <section className={`sg-card ${styles.root}`} aria-labelledby={`${uid}-h`}>
      <p className="sg-eyebrow">{t.eyebrow}</p>
      <h3 id={`${uid}-h`} className={styles.title}>{t.title}</h3>
      <p className={styles.tagline}>{t.tagline}</p>

      <div className={styles.grid}>
        <div className={styles.controls}>
          <div className={styles.field}>
            <label htmlFor={`${uid}-inc`} className={styles.label}>
              {t.income} <strong className={styles.val}>{money(income)}</strong>
            </label>
            <input id={`${uid}-inc`} type="range" min={0} max={T_MAX} step={5} value={tIdx}
              onChange={(e) => setTIdx(+e.target.value)} aria-valuetext={money(income)} />
          </div>

          <div className={styles.rates}>
            <label className={styles.rate}>
              <span className={styles.label}>{t.regular}</span>
              <span className={styles.numWrap}>
                <input type="number" inputMode="decimal" min={20} max={40} step={0.5} value={regular}
                  onChange={(e) => setRegular(num(e.target.value, 20, 40, 37.5))} />
                <span aria-hidden="true">%</span>
              </span>
            </label>
            <label className={styles.rate}>
              <span className={styles.label}>{t.incentive}</span>
              <span className={styles.numWrap}>
                <input type="number" inputMode="decimal" min={0} max={10} step={0.5} value={incentive}
                  onChange={(e) => setIncentive(num(e.target.value, 0, 10, 4))} />
                <span aria-hidden="true">%</span>
              </span>
            </label>
          </div>

          <div role="group" aria-label={t.mode} className={styles.seg}>
            <button type="button" className="sg-chip" aria-pressed={!contract} onClick={() => setMode('free')}>{t.free}</button>
            <button type="button" className="sg-chip" aria-pressed={contract} onClick={() => setMode('contract')}>{t.contract}</button>
          </div>

          <div className={`${styles.terms} ${contract ? styles.termsOn : ''}`}>
            {contract ? (
              <fieldset className={styles.fieldset}>
                <legend className={styles.legend}>{t.terms}</legend>
                {(['reinv', 'payroll', 'know'] as ShareKey[]).map((k) => (
                  <div className={styles.field} key={k}>
                    <label htmlFor={`${uid}-${k}`} className={styles.label}>
                      {t[k]} <strong className={styles.val}>{shares[k]}%</strong>
                    </label>
                    <input id={`${uid}-${k}`} type="range" min={0} max={100} step={1} value={shares[k]}
                      onChange={(e) => setShare(k, +e.target.value)} />
                  </div>
                ))}
                <p className="sg-note">{t.sumNote} ({shareSum}%)</p>
              </fieldset>
            ) : (
              <div className={styles.field}>
                <label htmlFor={`${uid}-vol`} className={styles.label}>
                  {t.voluntary} <strong className={styles.val}>{voluntary}%</strong>
                </label>
                <input id={`${uid}-vol`} type="range" min={0} max={100} step={1} value={voluntary}
                  onChange={(e) => setVoluntary(+e.target.value)} />
              </div>
            )}
          </div>
        </div>

        <div className={styles.out}>
          <p className={styles.kicker}>{t.forgoes} · {t.perYear}</p>
          <p className={`sg-display ${styles.big}`}>{money(aSav)}</p>

          <div className={styles.bar} aria-hidden="true">
            <div className={`${styles.seg1} ${contract ? styles.seg1On : ''}`} style={{ width: `${sharePct}%` }} />
            <div className={`${styles.seg2} ${contract ? styles.seg2On : ''}`} style={{ width: `${100 - sharePct}%` }} />
          </div>

          <div className={styles.split}>
            <div>
              <p className={styles.kickerStay}>{t.stays}</p>
              <p className={`sg-display ${styles.mid} ${styles.stay}`}>{money(aStay)}</p>
            </div>
            <div>
              <p className={styles.kickerLeave}>{t.leaves}</p>
              <p className={`sg-display ${styles.mid} ${styles.leave}`}>{money(aLeave)}</p>
            </div>
          </div>

          <p className={styles.total}>{t.total(money(aTotal), money(aTotalStay))}</p>
          <p className={styles.sentence} aria-live="polite" aria-atomic="true">{t.sentence(mode, per100)}</p>
        </div>
      </div>

      <p className={`sg-note ${styles.caption}`}>{t.caption}</p>
    </section>
  );
}
