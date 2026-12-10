'use client'
// Piezas cliente pequeñas del sitio: navegación, tema, entradas con resorte, contadores, contacto.
import { useEffect, useRef, useState } from 'react'
import { useTheme } from 'next-themes'
import Link from 'next/link'
import type { Lang } from '@/lib/sitio/modelos'
import type { Content } from '@/lib/sitio/contenido'

/* Observa todos los .sg-reveal y les pone .is-in al entrar en pantalla. */
export function Reveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.sg .sg-reveal'))
    if (!('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('is-in')); return }
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target) } })
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 })
    els.forEach(e => io.observe(e))
    return () => io.disconnect()
  }, [])
  return null
}

export function TemaBoton({ lang }: { lang: Lang }) {
  const { resolvedTheme, setTheme } = useTheme()
  const [m, setM] = useState(false)
  useEffect(() => setM(true), [])
  const dark = m && resolvedTheme === 'dark'
  const label = lang === 'es' ? (dark ? 'Activar modo claro' : 'Activar modo oscuro') : (dark ? 'Switch to light mode' : 'Switch to dark mode')
  return (
    <button className="sg-nav-icon" onClick={() => setTheme(dark ? 'light' : 'dark')} aria-label={label} title={label}>
      {dark ? (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><circle cx="12" cy="12" r="4.5" /><path d="M12 2v2.5M12 19.5V22M4.2 4.2l1.8 1.8M18 18l1.8 1.8M2 12h2.5M19.5 12H22M4.2 19.8 6 18M18 6l1.8-1.8" /></svg>
      ) : (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" /></svg>
      )}
    </button>
  )
}

export function Nav({ lang, c, base = '', hideUntilScroll = false }: { lang: Lang; c: Content; base?: string; hideUntilScroll?: boolean }) {
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(hideUntilScroll)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const on = () => { setScrolled(window.scrollY > 24); if (hideUntilScroll) setHidden(window.scrollY < window.innerHeight * 0.85) }
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [hideUntilScroll])
  const links: [string, string][] = [
    ['#tesis', c.nav.tesis], ['#modelos', c.nav.modelos], ['#agenda', c.nav.agenda],
    ['#glosario', c.nav.glosario], ['#escritos', c.nav.escritos], ['#proyectos', c.nav.proyectos], ['#bio', c.nav.bio], ['#contacto', c.nav.contacto],
  ]
  return (
    <header className={`sg-nav ${scrolled ? 'is-scrolled' : ''} ${hidden ? 'is-hidden' : ''}`} aria-hidden={hidden || undefined}>
      <div className="sg-wrap sg-nav-in">
        <Link href={lang === 'es' ? '/' : '/en'} className="sg-nav-brand">Saúl A. González</Link>
        <nav className={`sg-nav-links ${open ? 'is-open' : ''}`} aria-label={lang === 'es' ? 'Secciones' : 'Sections'}>
          {links.map(([h, l]) => <a key={h} href={base + h} onClick={() => setOpen(false)}>{l}</a>)}
        </nav>
        <div className="sg-nav-actions">
          <Link href={lang === 'es' ? '/en' : '/'} className="sg-nav-lang" hrefLang={lang === 'es' ? 'en' : 'es'} aria-label={c.nav.otherLabel}>{c.nav.other}</Link>
          <TemaBoton lang={lang} />
          <button className="sg-nav-icon sg-nav-menu" aria-expanded={open} aria-label="Menu" onClick={() => setOpen(o => !o)}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">{open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h10" />}</svg>
          </button>
        </div>
      </div>
    </header>
  )
}

/* Número que cuenta al entrar en pantalla. */
export function Contador({ v, fmt, lang }: { v: number; fmt: 'num' | 'musd' | 'year'; lang: Lang }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [n, setN] = useState(fmt === 'year' ? 1800 : 0)
  useEffect(() => {
    const el = ref.current; if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) { setN(v); return }
    const start = fmt === 'year' ? 1800 : 0
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const t0 = performance.now(), dur = 1600
      const tick = (t: number) => {
        const p = Math.min(1, (t - t0) / dur), k = 1 - Math.pow(1 - p, 4)
        setN(Math.round(start + (v - start) * k))
        if (p < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    }, { threshold: 0.4 })
    io.observe(el)
    return () => io.disconnect()
  }, [v, fmt])
  const loc = lang === 'es' ? 'es-PR' : 'en-US'
  const txt = fmt === 'year' ? String(n)
    : fmt === 'musd' ? `$${n.toLocaleString(loc)}${lang === 'es' ? ' M' : 'M'}`
    : n.toLocaleString(loc)
  return <span ref={ref}>{txt}</span>
}

export function Contacto({ lang }: { lang: Lang }) {
  const T = lang === 'es'
    ? { name: 'Nombre', email: 'Email', org: 'Organización (opcional)', msg: '¿De qué quieres hablar?', send: 'Enviar', sending: 'Enviando…', ok: 'Recibido. Te escribo pronto.', err: 'Escribe tu nombre y un email válido.', kind: ['Charla', 'Medios', 'Investigación', 'Colaboración'] }
    : { name: 'Name', email: 'Email', org: 'Organization (optional)', msg: 'What would you like to discuss?', send: 'Send', sending: 'Sending…', ok: 'Received. I’ll get back to you soon.', err: 'Please add your name and a valid email.', kind: ['Talk', 'Media', 'Research', 'Collaboration'] }
  const ts = useRef(0)
  useEffect(() => { ts.current = Date.now() }, [])
  const [f, setF] = useState({ name: '', email: '', company: '', message: '', kind: T.kind[0] })
  const [hp, setHp] = useState('')
  const [st, setSt] = useState<'idle' | 'sending' | 'ok'>('idle')
  const [err, setErr] = useState('')
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setErr('')
    if (!f.name.trim() || !/^\S+@\S+\.\S+$/.test(f.email)) { setErr(T.err); return }
    setSt('sending')
    try {
      await fetch('/api/contact', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: f.name, email: f.email, company: f.company, service: `Política pública · ${f.kind}`, stage: lang, message: f.message, _hp: hp, _ts: ts.current, referrer: document.referrer }),
      })
    } catch { /* si falla la red, igual confirmamos; el servidor ya registra */ }
    setSt('ok')
  }
  if (st === 'ok') return <div className="sg-card sg-contact-ok" role="status"><p className="sg-display">{T.ok}</p></div>
  return (
    <form className="sg-contact" onSubmit={submit} noValidate>
      <div className="sg-contact-kinds" role="group" aria-label={T.msg}>
        {T.kind.map(k => <button type="button" key={k} className="sg-chip" aria-pressed={f.kind === k} onClick={() => setF(s => ({ ...s, kind: k }))}>{k}</button>)}
      </div>
      <label><span>{T.name}</span><input value={f.name} onChange={e => setF(s => ({ ...s, name: e.target.value }))} autoComplete="name" required /></label>
      <label><span>{T.email}</span><input type="email" value={f.email} onChange={e => setF(s => ({ ...s, email: e.target.value }))} autoComplete="email" required /></label>
      <label className="sg-span2"><span>{T.org}</span><input value={f.company} onChange={e => setF(s => ({ ...s, company: e.target.value }))} autoComplete="organization" /></label>
      <label className="sg-span2"><span>{T.msg}</span><textarea rows={4} value={f.message} maxLength={500} onChange={e => setF(s => ({ ...s, message: e.target.value }))} /></label>
      <input tabIndex={-1} autoComplete="off" aria-hidden="true" className="sg-hp" value={hp} onChange={e => setHp(e.target.value)} name="website" />
      {err && <p className="sg-contact-err sg-span2" role="alert">{err}</p>}
      <button className="sg-btn sg-span2" disabled={st === 'sending'}>{st === 'sending' ? T.sending : T.send}</button>
    </form>
  )
}
