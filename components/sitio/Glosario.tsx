'use client'

import Link from 'next/link'
import { useCallback, useEffect, useId, useMemo, useRef, useState, type CSSProperties } from 'react'
import { CATEGORIAS, TERMINOS, type CategoriaId, type Termino } from '@/lib/sitio/glosario'
import styles from './Glosario.module.css'

type Lang = 'es' | 'en'

const UI = {
  es: {
    search: 'Buscar un término',
    placeholder: 'Busca una palabra, una sigla o una idea',
    filters: 'Filtrar por tema',
    all: 'Todos',
    count: (n: number, total: number) => (n === total ? `${total} ${total === 1 ? 'término' : 'términos'}` : `${n} de ${total} ${total === 1 ? 'término' : 'términos'}`),
    deep: 'A fondo',
    example: 'Un ejemplo',
    debate: 'Por qué se discute',
    related: 'Relacionados',
    source: 'Fuente',
    open: 'Ver a fondo',
    close: 'Cerrar',
    copy: 'Copiar enlace',
    copied: 'Enlace copiado',
    also: 'También se dice',
    emptyTitle: 'No encontramos ese término.',
    emptyBody: 'Prueba con otra palabra o borra la búsqueda para ver todo el glosario.',
    clear: 'Borrar búsqueda',
    clearBox: 'Borrar búsqueda',
    locale: 'es',
  },
  en: {
    search: 'Search for a term',
    placeholder: 'Look up a word, an acronym or an idea',
    filters: 'Filter by topic',
    all: 'All',
    count: (n: number, total: number) => (n === total ? `${total} ${total === 1 ? 'term' : 'terms'}` : `${n} of ${total} ${total === 1 ? 'term' : 'terms'}`),
    deep: 'In depth',
    example: 'An example',
    debate: 'Why it is debated',
    related: 'Related',
    source: 'Source',
    open: 'Read in depth',
    close: 'Close',
    copy: 'Copy link',
    copied: 'Link copied',
    also: 'Also called',
    emptyTitle: 'We could not find that term.',
    emptyBody: 'Try another word, or clear the search to see the whole glossary.',
    clear: 'Clear search',
    clearBox: 'Clear search',
    locale: 'en',
  },
} as const

function normaliza(s: string): string {
  let t = s.toLowerCase()
  if (typeof t.normalize === 'function') t = t.normalize('NFD')
  return t.replace(/[̀-ͯ]/g, '')
}

function textoBusca(t: Termino, lang: Lang): string {
  const partes = [t.termino[lang], (t.tambien ? t.tambien[lang] : []).join(' '), t.corta[lang]]
  return normaliza(partes.join(' '))
}

export default function Glosario({ lang, limite, verTodosHref }: { lang: Lang; limite?: number; verTodosHref?: string }) {
  const T = UI[lang]
  const uid = useId()
  const [q, setQ] = useState('')
  const [cat, setCat] = useState<CategoriaId | 'all'>('all')
  const [abiertos, setAbiertos] = useState<Record<string, boolean>>({})
  const [animar, setAnimar] = useState(false)
  const [copiado, setCopiado] = useState('')
  const pendiente = useRef<{ id: string; foco: boolean } | null>(null)

  // Lista base: en la portada, los primeros N en el orden curado. En la página completa, A a Z.
  const base = useMemo(() => {
    if (limite && limite > 0) return TERMINOS.slice(0, limite)
    const copia = TERMINOS.slice()
    copia.sort((a, b) => a.termino[lang].localeCompare(b.termino[lang], T.locale))
    return copia
  }, [limite, lang, T.locale])

  const porId = useMemo(() => {
    const m: Record<string, Termino> = {}
    TERMINOS.forEach(t => { m[t.id] = t })
    return m
  }, [])
  const enBase = useMemo(() => {
    const m: Record<string, boolean> = {}
    base.forEach(t => { m[t.id] = true })
    return m
  }, [base])

  const indice = useMemo(() => {
    const m: Record<string, string> = {}
    base.forEach(t => { m[t.id] = textoBusca(t, lang) })
    return m
  }, [base, lang])

  const nq = normaliza(q.trim())
  const filtrados = base.filter(t => {
    if (cat !== 'all' && t.categoria !== cat) return false
    if (!nq) return true
    const palabras = nq.split(/\s+/)
    return palabras.every(w => indice[t.id].indexOf(w) >= 0)
  })

  // Versión de la lista: cambia solo cuando cambia el conjunto, para repetir la entrada escalonada.
  const firma = filtrados.map(t => t.id).join('|')
  const versionRef = useRef({ firma, n: 0 })
  if (versionRef.current.firma !== firma) versionRef.current = { firma, n: versionRef.current.n + 1 }
  const version = versionRef.current.n

  const fijaHash = useCallback((id: string | null) => {
    try {
      const url = id ? '#t-' + id : window.location.pathname + window.location.search
      window.history.replaceState(window.history.state, '', url)
    } catch (e) { /* sin historial, no pasa nada */ }
  }, [])

  const alternar = (id: string) => {
    const abrir = !abiertos[id]
    setAbiertos(s => {
      const n: Record<string, boolean> = {}
      Object.keys(s).forEach(k => { n[k] = s[k] })
      n[id] = abrir
      return n
    })
    if (abrir) fijaHash(id)
    else if (window.location.hash === '#t-' + id) fijaHash(null)
  }

  const irA = useCallback((id: string, foco: boolean) => {
    if (!enBase[id]) return
    setQ('')
    setCat('all')
    setAbiertos(s => {
      const n: Record<string, boolean> = {}
      Object.keys(s).forEach(k => { n[k] = s[k] })
      n[id] = true
      return n
    })
    pendiente.current = { id, foco }
  }, [enBase])

  // Hash al cargar y al cambiar
  useEffect(() => {
    const leer = () => {
      const h = window.location.hash
      if (h.indexOf('#t-') !== 0) return
      let id = h.slice(3)
      try { id = decodeURIComponent(id) } catch (e) { /* se queda tal cual */ }
      irA(id, false)
    }
    leer()
    window.addEventListener('hashchange', leer)
    return () => window.removeEventListener('hashchange', leer)
  }, [irA])

  // Desplazar y mover el foco tras pintar
  useEffect(() => {
    const p = pendiente.current
    if (!p) return
    const el = document.getElementById('t-' + p.id)
    if (!el) return
    pendiente.current = null
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
    if (p.foco) {
      const b = el.querySelector('button[aria-expanded]') as HTMLButtonElement | null
      if (b) b.focus({ preventScroll: true })
    }
    if (window.location.hash !== '#t-' + p.id) fijaHash(p.id)
  })

  const copiar = (id: string) => {
    try {
      const url = window.location.origin + window.location.pathname + '#t-' + id
      const r = navigator.clipboard.writeText(url)
      if (r && typeof r.then === 'function') {
        r.then(() => {
          setCopiado(id)
          window.setTimeout(() => setCopiado(c => (c === id ? '' : c)), 2200)
        }, () => { /* sin permiso: en silencio */ })
      }
    } catch (e) { /* sin portapapeles: en silencio */ }
  }

  const limpiar = () => { setAnimar(true); setQ(''); setCat('all') }

  return (
    <div className={styles.root}>
      <div className={styles.tools}>
        <div className={styles.searchBox}>
          <svg className={styles.searchIcon} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></svg>
          <label className={styles.vh} htmlFor={uid + '-q'}>{T.search}</label>
          <input
            id={uid + '-q'}
            className={styles.search}
            type="search"
            value={q}
            placeholder={T.placeholder}
            autoComplete="off"
            spellCheck={false}
            onChange={e => { setAnimar(true); setQ(e.target.value) }}
          />
          {q && (
            <button type="button" className={styles.clearX} onClick={() => { setAnimar(true); setQ('') }} aria-label={T.clearBox}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
            </button>
          )}
        </div>
        <div className={styles.chips} role="group" aria-label={T.filters}>
          <button type="button" className={'sg-chip ' + styles.chip} aria-pressed={cat === 'all'} onClick={() => { setAnimar(true); setCat('all') }}>{T.all}</button>
          {CATEGORIAS.map(c => (
            <button key={c.id} type="button" className={'sg-chip ' + styles.chip} aria-pressed={cat === c.id} onClick={() => { setAnimar(true); setCat(c.id) }}>{c.nombre[lang]}</button>
          ))}
        </div>
        <p className={styles.count} role="status" aria-live="polite" aria-atomic="true">{T.count(filtrados.length, base.length)}</p>
      </div>

      {filtrados.length === 0 ? (
        <div className={styles.empty}>
          <p className={styles.emptyT}>{T.emptyTitle}</p>
          <p className={styles.emptyB}>{T.emptyBody}</p>
          <button type="button" className="sg-btn sg-btn-tonal" onClick={limpiar}>{T.clear}</button>
        </div>
      ) : (
        <ul className={styles.list}>
          {filtrados.map((t, i) => {
            const abierto = !!abiertos[t.id]
            const idBtn = uid + '-b-' + t.id
            const idPanel = uid + '-p-' + t.id
            const tambien = t.tambien ? t.tambien[lang] : []
            const cNombre = CATEGORIAS.filter(c => c.id === t.categoria)[0]
            return (
              <li
                key={t.id + '-' + version}
                id={'t-' + t.id}
                className={styles.card + (animar ? ' ' + styles.anima : '')}
                data-open={abierto}
                style={{ '--i': Math.min(i, 12) } as CSSProperties}
              >
                <h3 className={styles.name}>
                  <button type="button" id={idBtn} className={styles.toggle} aria-expanded={abierto} aria-controls={idPanel} onClick={() => alternar(t.id)}>
                    <span className={styles.nameText}>{t.termino[lang]}</span>
                    <span className={styles.more} aria-hidden="true">
                      <span className={styles.moreTxt}>{abierto ? T.close : T.open}</span>
                      <svg className={styles.chev} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6" /></svg>
                    </span>
                  </button>
                </h3>
                {cNombre && <p className={styles.cat}>{cNombre.nombre[lang]}</p>}
                {tambien.length > 0 && <p className={styles.also}>{T.also}: {tambien.join(', ')}</p>}
                <p className={styles.corta}>{t.corta[lang]}</p>

                <div id={idPanel} role="region" aria-labelledby={idBtn} className={styles.panel} data-open={abierto}>
                  <div className={styles.panelIn}>
                    <div className={styles.body}>
                      <h4 className={styles.lab}>{T.deep}</h4>
                      {t.detalle[lang].map((p, k) => <p key={k} className={styles.p}>{p}</p>)}

                      <h4 className={styles.lab}>{T.example}</h4>
                      <p className={styles.ejemplo}>{t.ejemplo[lang]}</p>

                      <h4 className={styles.lab}>{T.debate}</h4>
                      <p className={styles.p}>{t.debate[lang]}</p>

                      {t.relacionados.length > 0 && (
                        <>
                          <h4 className={styles.lab}>{T.related}</h4>
                          <ul className={styles.rel}>
                            {t.relacionados.map(rid => {
                              const r = porId[rid]
                              if (!r) return null
                              return (
                                <li key={rid}>
                                  {enBase[rid]
                                    ? <button type="button" className={'sg-chip ' + styles.chip} onClick={() => { setAnimar(true); irA(rid, true) }}>{r.termino[lang]}</button>
                                    : <a className={'sg-chip ' + styles.chip + ' ' + styles.chipLink} href={(verTodosHref || '') + '#t-' + rid}>{r.termino[lang]}</a>}
                                </li>
                              )
                            })}
                          </ul>
                        </>
                      )}

                      <div className={styles.foot}>
                        {t.fuente && (
                          <p className={styles.src}>
                            <span className={styles.srcLab}>{T.source}: </span>
                            <a href={t.fuente.url} target="_blank" rel="noopener noreferrer">{t.fuente.nombre}</a>
                          </p>
                        )}
                        <button type="button" className={styles.copy} onClick={() => copiar(t.id)}>
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" /><path d="M14 10a4 4 0 0 0-5.7 0l-3 3A4 4 0 0 0 11 18.7l1-1" /></svg>
                          {T.copy}
                        </button>
                        <span className={styles.copied} role="status" aria-live="polite">{copiado === t.id ? T.copied : ''}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      )}

      {verTodosHref && limite ? (
        <p className={styles.all}><Link className="sg-btn" href={verTodosHref}>{lang === 'es' ? 'Ver todas las definiciones' : 'See all definitions'}</Link></p>
      ) : null}
    </div>
  )
}
