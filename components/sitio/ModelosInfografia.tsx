'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { EJES, MODELOS, type Eje, type Lang, type Modelo } from '@/lib/sitio/modelos'
import s from './ModelosInfografia.module.css'

const UI = {
  es: {
    title: 'Cinco formas de repartir lo que produce la IA',
    mine: 'Mi posición',
    compare: 'Comparar con…',
    none: 'Nada',
    strong: 'A favor',
    weak: 'En contra',
    evidence: 'Evidencia',
    caption: 'Las puntuaciones son una posición para discutir, no un dato. Las fuentes de los hechos están en cada modelo.',
    all: 'Los cinco, eje por eje',
    scale: 'Escala 1 a 5',
    of: 'de 5',
    chart: 'Gráfica de araña de',
    vs: 'frente a',
  },
  en: {
    title: 'Five ways to share what AI produces',
    mine: 'My position',
    compare: 'Compare with…',
    none: 'None',
    strong: 'For',
    weak: 'Against',
    evidence: 'Evidence',
    caption: 'Scores are a position to discuss, not data. Sources for each fact are listed under every model.',
    all: 'All five, axis by axis',
    scale: 'Scale 1 to 5',
    of: 'of 5',
    chart: 'Radar chart of',
    vs: 'versus',
  },
} as const

const CX = 210, CY = 175, R = 100, LR = 122
const ang = (i: number) => -Math.PI / 2 + (i * 2 * Math.PI) / EJES.length
const pt = (i: number, v: number) => {
  const r = (R * v) / 5
  return [CX + r * Math.cos(ang(i)), CY + r * Math.sin(ang(i))] as const
}
const vals = (m: Modelo | undefined) => EJES.map((e) => (m ? m.puntos[e.id] : 0))

function wrap(label: string): string[] {
  const w = label.split(' ')
  if (w.length < 3) return w.length === 2 && label.length > 12 ? w : [label]
  const mid = Math.ceil(w.length / 2)
  return [w.slice(0, mid).join(' '), w.slice(mid).join(' ')]
}

/** Interpola hacia el objetivo con rAF (resorte suave); sin movimiento si el usuario lo pide. */
function useSpring(target: number[]) {
  const [cur, setCur] = useState(target)
  const curRef = useRef(target)
  const vel = useRef(target.map(() => 0))
  const key = target.join(',')
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      curRef.current = target
      setCur(target)
      return
    }
    let raf = 0
    const step = () => {
      let moving = false
      const next = curRef.current.map((v, i) => {
        const f = (target[i] - v) * 0.16
        vel.current[i] = (vel.current[i] + f) * 0.74
        const nv = v + vel.current[i]
        if (Math.abs(target[i] - nv) > 0.002 || Math.abs(vel.current[i]) > 0.002) moving = true
        return nv
      })
      curRef.current = next
      setCur(next)
      if (moving) raf = requestAnimationFrame(step)
      else {
        curRef.current = target
        setCur(target)
      }
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])
  return cur
}

function Icon({ id }: { id: string }) {
  const p = { fill: 'none', stroke: 'currentColor', strokeWidth: 2.6, strokeLinecap: 'round', strokeLinejoin: 'round' } as const
  return (
    <svg viewBox="0 0 48 48" width="40" height="40" aria-hidden="true" focusable="false">
      {id === 'ubi' && (
        <>
          <rect x="6" y="14" width="36" height="20" rx="5" {...p} />
          <circle cx="24" cy="24" r="5" {...p} />
          <path d="M11 24h.01M37 24h.01" {...p} />
        </>
      )}
      {id === 'ubs' && (
        <>
          <path d="M6 20 24 8l18 12" {...p} />
          <path d="M10 22v16M19 22v16M29 22v16M38 22v16M6 40h36" {...p} />
        </>
      )}
      {id === 'empleo' && (
        <>
          <path d="M8 32a16 16 0 0 1 32 0Z" {...p} />
          <path d="M24 16v16M6 38h36" {...p} />
        </>
      )}
      {id === 'fondo' && (
        <>
          <path d="M10 28c0-8 6-13 14-13s14 5 14 13-5 11-9 11H19c-4 0-9-3-9-11Z" {...p} />
          <path d="M20 15h8M36 24l5-2M17 25h.01" {...p} />
          <path d="M24 8v4" {...p} />
        </>
      )}
      {id === 'coop' && (
        <>
          <circle cx="24" cy="24" r="6" {...p} />
          <circle cx="24" cy="8" r="3.5" {...p} />
          <circle cx="38" cy="32" r="3.5" {...p} />
          <circle cx="10" cy="32" r="3.5" {...p} />
          <path d="M24 12v6M34.5 30 29 27M13.5 30 19 27" {...p} />
        </>
      )}
    </svg>
  )
}

export default function ModelosInfografia({ lang }: { lang: Lang }) {
  const t = UI[lang]
  const [sel, setSel] = useState<string>('coop')
  const [cmp, setCmp] = useState<string | null>(null)
  const a = MODELOS.find((m) => m.id === sel) ?? MODELOS[0]
  const b = cmp ? MODELOS.find((m) => m.id === cmp) : undefined

  const va = useSpring(vals(a))
  const vb = useSpring(vals(b))

  const pick = (id: string) => {
    setSel(id)
    if (cmp === id) setCmp(null)
  }
  const pickCmp = (id: string | null) => setCmp(id === cmp ? null : id)

  const poly = (v: number[]) => v.map((x, i) => pt(i, Math.max(x, 0)).join(',')).join(' ')
  const aria = useMemo(() => {
    const d = (m: Modelo) => EJES.map((e) => `${e.label[lang]} ${m.puntos[e.id]} ${t.of}`).join(', ')
    return `${t.chart} ${a.nombre[lang]}: ${d(a)}.` + (b ? ` ${t.vs} ${b.nombre[lang]}: ${d(b)}.` : '')
  }, [a, b, lang, t])

  return (
    <section className={s.root} aria-label={t.title}>
      <div className={s.tiles} role="group" aria-label={t.title}>
        {MODELOS.map((m, i) => (
          <button
            key={m.id}
            type="button"
            aria-pressed={sel === m.id}
            onClick={() => pick(m.id)}
            className={`${s.tile} ${m.tesis ? s.tesis : ''}`}
            style={{ ['--i' as string]: i }}
          >
            {m.tesis && <span className={s.badge}>{t.mine}</span>}
            <span className={s.icon}><Icon id={m.id} /></span>
            <span className={s.tcorto}>{m.corto[lang]}</span>
            <span className={s.tget}>{m.queRecibes[lang]}</span>
          </button>
        ))}
      </div>

      <div className={s.grid}>
        <div className={`sg-card ${s.chartCard}`}>
          <svg viewBox="0 0 420 350" className={s.svg} role="img" aria-label={aria}>
            {[1, 2, 3, 4, 5].map((lv) => (
              <polygon
                key={lv}
                points={EJES.map((_, i) => pt(i, lv).join(',')).join(' ')}
                className={lv % 2 ? s.ringA : s.ringB}
              />
            ))}
            {EJES.map((_, i) => {
              const [x, y] = pt(i, 5)
              return <line key={i} x1={CX} y1={CY} x2={x} y2={y} className={s.spoke} />
            })}
            {b && <polygon points={poly(vb)} className={s.polyB} />}
            <polygon points={poly(va)} className={s.polyA} />
            {va.map((v, i) => {
              const [x, y] = pt(i, v)
              return <circle key={i} cx={x} cy={y} r={5} className={s.dotA} />
            })}
            {b && vb.map((v, i) => {
              const [x, y] = pt(i, v)
              return <circle key={i} cx={x} cy={y} r={4} className={s.dotB} />
            })}
            {EJES.map((e, i) => {
              const c = Math.cos(ang(i))
              const x = CX + LR * c
              const y = CY + (LR + 6) * Math.sin(ang(i))
              const anchor = Math.abs(c) < 0.2 ? 'middle' : c > 0 ? 'start' : 'end'
              const lines = wrap(e.label[lang])
              return (
                <text key={e.id} x={x} y={y - ((lines.length - 1) * 7) + 4} textAnchor={anchor} className={s.axis}>
                  {lines.map((l, k) => (
                    <tspan key={k} x={x} dy={k === 0 ? 0 : 14}>{l}</tspan>
                  ))}
                </text>
              )
            })}
          </svg>

          <div className={s.legend}>
            <span className={s.keyA}>{a.nombre[lang]}</span>
            {b && <span className={s.keyB}>{b.nombre[lang]}</span>}
          </div>

          <div className={s.cmp} role="group" aria-label={t.compare}>
            <span className={s.cmpLabel}>{t.compare}</span>
            {MODELOS.filter((m) => m.id !== a.id).map((m) => (
              <button
                key={m.id}
                type="button"
                className={`sg-chip ${s.cchip}`}
                aria-pressed={cmp === m.id}
                onClick={() => pickCmp(m.id)}
              >
                {m.corto[lang]}
              </button>
            ))}
            {b && (
              <button type="button" className={`sg-chip ${s.cchip}`} aria-pressed={false} onClick={() => setCmp(null)}>
                {t.none}
              </button>
            )}
          </div>
          <p className={`sg-note ${s.caption}`}>{t.caption}</p>
          <p className={`sg-note ${s.scale}`}>{t.scale}</p>
        </div>

        <article className={`sg-card ${s.detail}`} key={a.id} aria-live="polite">
          <p className="sg-eyebrow">{a.tesis ? t.mine : a.corto[lang]}</p>
          <h3>{a.nombre[lang]}</h3>
          <p className={s.idea}>{a.idea[lang]}</p>
          <div className={s.sw}>
            <div className={s.good}>
              <h4>{t.strong}</h4>
              <p>{a.fuerte[lang]}</p>
            </div>
            <div className={s.bad}>
              <h4>{t.weak}</h4>
              <p>{a.debil[lang]}</p>
            </div>
          </div>
          <h4 className={s.evh}>{t.evidence}</h4>
          <ul className={s.ev}>
            {a.evidencia.map((e) => (
              <li key={e.url}>
                <span>{e.texto[lang]}</span>{' '}
                <a className="sg-link" href={e.url} target="_blank" rel="noopener">{e.fuente} ↗</a>
              </li>
            ))}
          </ul>
        </article>
      </div>

      <div className={`sg-card ${s.all}`}>
        <h4 className={s.allh}>{t.all}</h4>
        {EJES.map((e: { id: Eje; label: Record<Lang, string> }) => (
          <div key={e.id} className={s.axisRow}>
            <p className={s.axisName}>{e.label[lang]}</p>
            <ul className={s.bars}>
              {MODELOS.map((m) => (
                <li key={m.id} className={`${s.barRow} ${m.id === a.id ? s.barSel : ''}`}>
                  <span className={s.barLab}>{m.corto[lang]}</span>
                  <span className={s.track}>
                    <span className={`${s.fill} ${m.tesis ? s.fillT : ''}`} style={{ transform: `scaleX(${m.puntos[e.id] / 5})` }} />
                  </span>
                  <span className={s.barVal}>{m.puntos[e.id]}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
