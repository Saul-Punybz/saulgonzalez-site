import Link from 'next/link'
import type { Lang } from '@/lib/sitio/modelos'
import { CONTENIDO, SOCIAL } from '@/lib/sitio/contenido'
import { getAllPosts } from '@/lib/posts'
import { Nav, Reveal, Contador, Contacto } from './Cliente'
import ModelosInfografia from './ModelosInfografia'
import ChequeVsSilla from './ChequeVsSilla'
import SimuladorIncentivos from './SimuladorIncentivos'

const ICONS: Record<string, JSX.Element> = {
  linkedin: <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05C20.6 8.65 21 11.3 21 14.7V21h-4v-5.6c0-1.34-.03-3.06-1.86-3.06-1.87 0-2.15 1.46-2.15 2.96V21H9z" />,
  x: <path d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.77zm-1.08 16.2h1.7L7.4 4.7H5.58z" />,
  instagram: <path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zM17.3 5.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4zM12 2c-2.7 0-3.05 0-4.1.06C4.9 2.2 2.2 4.9 2.06 7.9 2 8.95 2 9.3 2 12s0 3.05.06 4.1c.14 3 2.84 5.7 5.84 5.84C8.95 22 9.3 22 12 22s3.05 0 4.1-.06c3-.14 5.7-2.84 5.84-5.84C22 15.05 22 14.7 22 12s0-3.05-.06-4.1C21.8 4.9 19.1 2.2 16.1 2.06 15.05 2 14.7 2 12 2z" />,
  facebook: <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z" />,
}

export default function Sitio({ lang }: { lang: Lang }) {
  const c = CONTENIDO[lang]
  const all = getAllPosts()
  const destacados = all.filter(p => p.featured)
  const posts = [
    ...destacados.filter(p => (p.lang ?? 'es') === lang),
    ...destacados.filter(p => (p.lang ?? 'es') !== lang),
  ].slice(0, 6)
  const fecha = (d: string) => new Date(d + 'T12:00:00').toLocaleDateString(lang === 'es' ? 'es-PR' : 'en-US', { day: 'numeric', month: 'long', year: 'numeric' })
  return (
    <div className="sg" lang={lang === 'es' ? 'es-PR' : 'en'}>
      <a href="#contenido" className="sg-skip">{lang === 'es' ? 'Saltar al contenido' : 'Skip to content'}</a>
      <Nav lang={lang} c={c} />
      <Reveal />

      <main id="contenido">
        {/* HERO */}
        <section className="sg-hero">
          <div className="sg-hero-shapes" aria-hidden="true"><span /><span /><span /></div>
          <div className="sg-wrap sg-hero-in">
            <p className="sg-eyebrow">{c.hero.eyebrow}</p>
            <h1>
              <span className="sg-hero-l1">{c.hero.title[0]}</span>{' '}
              <span className="sg-hero-l2">{c.hero.title[1]}</span>
            </h1>
            <p className="sg-lead sg-hero-sub">{c.hero.sub}</p>
            <p className="sg-hero-tag">{c.hero.tag}</p>
            <div className="sg-hero-cta">
              <a className="sg-btn" href="#agenda">{c.hero.cta1}</a>
              <a className="sg-btn sg-btn-tonal" href="#modelos">{c.hero.cta2}</a>
            </div>
          </div>
        </section>

        {/* TERRENO — credenciales de práctica */}
        <section className="sg-section sg-terreno">
          <div className="sg-wrap">
            <div className="sg-head sg-reveal">
              <p className="sg-eyebrow">{c.terreno.eyebrow}</p>
              <h2>{c.terreno.title}</h2>
              <p className="sg-lead">{c.terreno.body}</p>
            </div>
            <ul className="sg-terreno-grid">
              {c.terreno.items.map(it => (
                <li key={it.k} className="sg-terreno-i sg-reveal">
                  <span className="sg-terreno-k sg-display">{it.k}</span>
                  <span>{it.l}</span>
                </li>
              ))}
            </ul>
            <p className="sg-terreno-cierre sg-reveal">{c.terreno.cierre}</p>
          </div>
        </section>

        {/* PRINCIPIO */}
        <section id="tesis" className="sg-section sg-band-inverse">
          <div className="sg-wrap sg-principio sg-reveal">
            <p className="sg-eyebrow">{c.principio.eyebrow}</p>
            <h2 className="sg-principio-t">{c.principio.title}</h2>
            <p className="sg-principio-b">{c.principio.body}</p>
            <p className="sg-principio-idea">{c.principio.idea}</p>
          </div>
        </section>

        {/* COLUMNAS */}
        <section className="sg-section">
          <div className="sg-wrap">
            <div className="sg-head sg-reveal">
              <p className="sg-eyebrow">{c.columnas.eyebrow}</p>
              <h2>{c.columnas.title}</h2>
            </div>
            <ol className="sg-cols">
              {c.columnas.items.map((it, i) => (
                <li key={it.n} className={`sg-card sg-col sg-col-${i} sg-reveal`}>
                  <span className="sg-col-n">{it.n}</span>
                  <span className="sg-col-rol">{it.rol}</span>
                  <h3>{it.t}</h3>
                  <p>{it.b}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* PROPUESTA */}
        <section className="sg-section sg-band-1">
          <div className="sg-wrap sg-prop">
            <div className="sg-reveal">
              <p className="sg-eyebrow">{c.propuesta.eyebrow}</p>
              <h2>{c.propuesta.title}</h2>
              <p className="sg-lead">{c.propuesta.body}</p>
            </div>
            <div className="sg-stats">
              {c.propuesta.stats.map(s => (
                <div key={s.l} className="sg-stat sg-reveal">
                  <span className="sg-stat-v sg-display"><Contador v={s.v} fmt={s.fmt as 'num' | 'musd' | 'year'} lang={lang} /></span>
                  <span className="sg-stat-l">{s.l}</span>
                  <span className="sg-note">{s.s}</span>
                </div>
              ))}
            </div>
            <p className="sg-prop-hueco sg-reveal">{c.propuesta.hueco}</p>
            <blockquote className="sg-ley60 sg-reveal">
              <p className="sg-display">“{c.propuesta.ley60.q}”</p>
              <footer>{c.propuesta.ley60.b}</footer>
            </blockquote>
          </div>
        </section>

        {/* MODELOS */}
        <section id="modelos" className="sg-section">
          <div className="sg-wrap">
            <div className="sg-head sg-reveal">
              <p className="sg-eyebrow">{c.modelos.eyebrow}</p>
              <h2>{c.modelos.title}</h2>
              <p className="sg-lead">{c.modelos.sub}</p>
            </div>
            <ModelosInfografia lang={lang} />
          </div>
        </section>

        {/* CHEQUE VS SILLA */}
        <section className="sg-section sg-band-1">
          <div className="sg-wrap">
            <div className="sg-head sg-reveal">
              <p className="sg-eyebrow">{c.cheque.eyebrow}</p>
              <h2>{c.cheque.title}</h2>
              <p className="sg-lead">{c.cheque.sub}</p>
            </div>
            <ChequeVsSilla lang={lang} />
          </div>
        </section>

        {/* AGENDA */}
        <section id="agenda" className="sg-section">
          <div className="sg-wrap">
            <div className="sg-head sg-reveal">
              <p className="sg-eyebrow">{c.agenda.eyebrow}</p>
              <h2>{c.agenda.title}</h2>
            </div>
            <ol className="sg-agenda">
              {c.agenda.items.map((it, i) => (
                <li key={it.t} className="sg-agenda-i sg-reveal">
                  <span className="sg-agenda-n sg-display">{i + 1}</span>
                  <div><h3>{it.t}</h3><p>{it.b}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* INCENTIVOS */}
        <section className="sg-section sg-band-2">
          <div className="sg-wrap">
            <div className="sg-head sg-reveal">
              <p className="sg-eyebrow">{c.incentivos.eyebrow}</p>
              <h2>{c.incentivos.title}</h2>
              <p className="sg-lead">{c.incentivos.sub}</p>
            </div>
            <SimuladorIncentivos lang={lang} />
          </div>
        </section>

        {/* ESCRITOS */}
        <section id="escritos" className="sg-section">
          <div className="sg-wrap">
            <div className="sg-head sg-reveal">
              <p className="sg-eyebrow">{c.escritos.eyebrow}</p>
              <h2>{c.escritos.title}</h2>
              <p className="sg-lead">{c.escritos.sub}</p>
            </div>
            <div className="sg-blog-grid">
              {posts.map((p, i) => (
                <Link key={p.slug} href={`/blog/${p.slug}`} className={`sg-card sg-post sg-reveal ${i === 0 ? 'sg-post-lead' : ''}`}>
                  <span className="sg-post-meta">
                    {(p.tags[0] ?? 'Blog')}{(p.lang ?? 'es') !== lang && <> · <strong>{c.escritos.otherLang}</strong></>}
                  </span>
                  <h3>{p.title}</h3>
                  <p>{p.excerpt}</p>
                  <span className="sg-post-foot">{fecha(p.date)} · {p.readTime} <span className="sg-arrow-inline" aria-hidden="true">→</span></span>
                </Link>
              ))}
            </div>
            <p className="sg-more"><Link className="sg-btn sg-btn-text" href="/blog">{c.escritos.all} →</Link></p>
          </div>
        </section>

        {/* PROYECTOS */}
        <section id="proyectos" className="sg-section sg-band-1">
          <div className="sg-wrap">
            <div className="sg-head sg-reveal">
              <p className="sg-eyebrow">{c.proyectos.eyebrow}</p>
              <h2>{c.proyectos.title}</h2>
            </div>
            <div className="sg-grid2">
              {c.proyectos.items.map(it => {
                const inner = (<><h3>{it.t}</h3><span className="sg-proj-r">{it.r}</span><p>{it.b}</p></>)
                return it.href
                  ? <a key={it.t} href={it.href} className="sg-card sg-proj sg-reveal" target={it.href.startsWith('http') ? '_blank' : undefined} rel="noopener">{inner}<span className="sg-arrow" aria-hidden="true">↗</span></a>
                  : <div key={it.t} className="sg-card sg-proj sg-reveal">{inner}</div>
              })}
            </div>
          </div>
        </section>

        {/* BIO */}
        <section id="bio" className="sg-section">
          <div className="sg-wrap sg-bio">
            <div className="sg-bio-photo sg-reveal">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/saul.jpg" alt="Saúl A. González" width={420} height={520} loading="lazy" />
            </div>
            <div className="sg-reveal">
              <p className="sg-eyebrow">{c.bio.eyebrow}</p>
              <h2>{c.bio.title}</h2>
              {c.bio.body.map((p, i) => <p key={i} className={i === 0 ? 'sg-lead' : ''}>{p}</p>)}
              <div className="sg-hero-cta">
                <Link className="sg-btn sg-btn-tonal" href="/blog/de-arecibo-a-parallel18">{c.bio.story}</Link>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACTO */}
        <section id="contacto" className="sg-section sg-band-inverse">
          <div className="sg-wrap sg-contact-wrap">
            <div className="sg-reveal">
              <p className="sg-eyebrow">{c.contacto.eyebrow}</p>
              <h2>{c.contacto.title}</h2>
              <p className="sg-lead sg-on-inverse">{c.contacto.body}</p>
              <ul className="sg-social">
                {(Object.keys(SOCIAL) as (keyof typeof SOCIAL)[]).map(k => (
                  <li key={k}><a href={SOCIAL[k]} target="_blank" rel="me noopener" aria-label={k}>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">{ICONS[k]}</svg>
                  </a></li>
                ))}
              </ul>
            </div>
            <div className="sg-reveal"><Contacto lang={lang} /></div>
          </div>
        </section>

      </main>

      <footer className="sg-footer">
        <div className="sg-wrap sg-footer-in">
          <span>© {new Date().getFullYear()} Saúl A. González · {c.footer}</span>
          <span><Link href="/privacidad">{lang === 'es' ? 'Privacidad' : 'Privacy'}</Link> · <Link href="/blog">Blog</Link></span>
        </div>
      </footer>
    </div>
  )
}
