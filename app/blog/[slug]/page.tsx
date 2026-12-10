import { getPost, getAllPosts } from '@/lib/posts'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import type { Metadata } from 'next'
import { Reveal } from '@/components/sitio/Cliente'

// Gráfica de barras sin JavaScript. Sintaxis en el .md:
// :::grafica Título
// Etiqueta | 76.7 | 76.7%        (etiqueta | número | texto que se muestra)
// Fuente: texto o [enlace](url)
// :::
function graficaHtml(block: string): string {
  const lines = block.split('\n').map(l => l.trim()).filter(Boolean)
  const titulo = lines[0].replace(/^:::grafica\s*/, '')
  let fuente = ''
  const filas: { e: string; n: number; t: string }[] = []
  for (const l of lines.slice(1)) {
    if (l === ':::') continue
    if (/^Fuente:/i.test(l) || /^Source:/i.test(l)) { fuente = l; continue }
    const c = l.split('|').map(x => x.trim())
    const n = parseFloat((c[1] ?? '').replace(/,/g, ''))
    if (c.length >= 2 && !isNaN(n)) filas.push({ e: c[0], n, t: c[2] ?? c[1] })
  }
  const max = Math.max(...filas.map(f => f.n), 0) || 1
  const barras = filas
    .map(f => `<div class="sg-graf-fila"><span class="sg-graf-et">${f.e}</span><span class="sg-graf-pista"><span class="sg-graf-barra" style="width:${Math.max(2, (f.n / max) * 100).toFixed(1)}%"></span></span><span class="sg-graf-val">${f.t}</span></div>`)
    .join('')
  return `<figure class="sg-graf"><figcaption class="sg-graf-tit">${titulo}</figcaption>${barras}${fuente ? `<p class="sg-graf-fuente">${fuente}</p>` : ''}</figure>`
}

// Tabla de markdown: | a | b | con línea separadora |---|---|
function tablaHtml(block: string): string {
  const filas = block.split('\n').filter(l => l.trim().startsWith('|'))
    .map(l => l.trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim()))
  const cuerpo = filas.filter(f => !f.every(c => /^:?-{2,}:?$/.test(c)))
  if (!cuerpo.length) return ''
  const [cab, ...resto] = cuerpo
  return `<div class="sg-tabla"><table><thead><tr>${cab.map(c => `<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${resto.map(f => `<tr>${f.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
}

function mdToHtml(md: string): string {
  return md
    .replace(/^### (.*$)/gm, '<h3>$1</h3>')
    .replace(/^## (.*$)/gm, '<h2>$1</h2>')
    .replace(/^# (.*$)/gm, '<h1>$1</h1>')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>')
    .replace(/^---$/gm, '<hr />')
    .replace(/^> (.*$)/gm, '<blockquote>$1</blockquote>')
    .replace(/^- (.*$)/gm, '<li>$1</li>')
    .replace(/(<li>.*<\/li>\n?)+/g, '<ul>$&</ul>')
    .split('\n\n')
    .map(block => {
      if (block.match(/^<(h[1-6]|ul|ol|blockquote|hr)/)) return block
      if (block.trim() === '') return ''
      if (block.startsWith(':::grafica')) return graficaHtml(block)
      if (/^\|.*\|\s*$/m.test(block.split('\n')[0])) return tablaHtml(block)
      return `<p>${block.replace(/\n/g, ' ')}</p>`
    })
    .filter(Boolean)
    .join('\n')
}

export async function generateStaticParams() {
  return getAllPosts().map(p => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = getPost(params.slug)
  if (!post) return {}
  return {
    title: post.title,
    description: post.excerpt,
    alternates: {
      canonical: `https://saulgonzalez.pro/blog/${post.slug}`,
      types: { 'application/rss+xml': 'https://saulgonzalez.pro/blog/feed.xml' },
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.date,
      authors: ['Saúl A. González'],
    },
    twitter: { card: 'summary_large_image', creator: '@buscasaul' },
  }
}

export default function PostPage({ params }: { params: { slug: string } }) {
  const post = getPost(params.slug)
  if (!post) notFound()

  const html = mdToHtml(post.content)
  const allPosts = getAllPosts()
  const related = allPosts.filter(p => p.slug !== post.slug).slice(0, 2)

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    image: `https://saulgonzalez.pro/blog/${post.slug}/opengraph-image`,
    author: {
      '@type': 'Person',
      '@id': 'https://saulgonzalez.pro/#person',
      name: 'Saúl A. González',
      url: 'https://saulgonzalez.pro',
      image: 'https://saulgonzalez.pro/saul.jpg',
    },
    publisher: {
      '@type': 'Person',
      '@id': 'https://saulgonzalez.pro/#person',
      name: 'Saúl A. González',
      url: 'https://saulgonzalez.pro',
    },
    inLanguage: post.lang === 'en' ? 'en-US' : 'es-PR',
    mainEntityOfPage: `https://saulgonzalez.pro/blog/${post.slug}`,
    keywords: post.tags.join(', '),
    dateModified: post.date,
    isPartOf: { '@type': 'Blog', '@id': 'https://saulgonzalez.pro/blog#blog' },
  }

  const dateLocale = post.lang === 'en' ? 'en-US' : 'es-PR'
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Reveal />
      <article className="sg-article">
        <Link href="/blog" className="sg-btn sg-btn-text sg-article-back">← Escritos</Link>

        <div className="sg-post-meta">
          <time dateTime={post.date}>{new Date(post.date).toLocaleDateString(dateLocale, { year: 'numeric', month: 'long', day: 'numeric' })}</time>
          <span>·</span>
          <span>{post.readTime}{post.lang === 'en' ? ' read' : ' lectura'}</span>
        </div>

        <h1>{post.title}</h1>
        <p className="sg-article-excerpt">{post.excerpt}</p>

        {post.tags.length > 0 && (
          <div style={{ display: 'flex', gap: '.4rem', flexWrap: 'wrap', marginBottom: '1.6rem' }}>
            {post.tags.map(tag => <span key={tag} className="sg-chip sg-chip-static">{tag}</span>)}
          </div>
        )}

        {post.cover && (
          <div className="sg-article-cover">
            <Image src={post.cover} alt={post.title} fill sizes="(min-width: 1000px) 1000px, 100vw" priority />
          </div>
        )}

        <div className="sg-article-by">
          <div className="sg-article-by-img">
            <Image src="https://saulgonzalez.pro/saul.jpg" alt="Saúl A. González" fill sizes="56px" />
          </div>
          <div>
            <p className="n">Saúl A. González</p>
            <p className="r">Política pública, tecnología y Puerto Rico</p>
          </div>
        </div>

        {post.linkedinUrl && (
          <a href={post.linkedinUrl} target="_blank" rel="noopener noreferrer" className="sg-article-li">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
            </svg>
            <div style={{ minWidth: 0, flex: 1 }}>
              <b>Publicado originalmente en LinkedIn</b>
              <span>{post.linkedinUrl}</span>
            </div>
          </a>
        )}

        <div className="sg-prose" dangerouslySetInnerHTML={{ __html: html }} />

        <div className="sg-article-share">
          <span>¿Te fue útil? Compártelo.</span>
          <a
            href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(`https://saulgonzalez.pro/blog/${post.slug}`)}&via=buscasaul`}
            target="_blank" rel="noopener noreferrer" className="sg-btn sg-btn-tonal">
            Compartir en X
          </a>
        </div>

        <div className="sg-card sg-cta-quiet" style={{ marginTop: '2rem', background: 'var(--sg-primary-container)', color: 'var(--sg-on-primary-container)' }}>
          <h2 style={{ margin: '0 0 1.2rem', fontSize: 'clamp(1.4rem, 3vw, 1.9rem)' }}>¿Charla, medios o colaboración?</h2>
          <Link href="/#contacto" className="sg-btn">Escríbeme</Link>
        </div>

        {related.length > 0 && (
          <div className="sg-article-related">
            <h2>Más escritos</h2>
            <div className="sg-post-grid">
              {related.map(p => (
                <Link key={p.slug} href={`/blog/${p.slug}`} className="sg-card sg-postcard">
                  <div className="sg-post-meta">
                    <time dateTime={p.date}>{new Date(p.date).toLocaleDateString('es-PR', { month: 'short', year: 'numeric' })}</time>
                    <span>·</span><span>{p.readTime}</span>
                  </div>
                  <h3 style={{ fontSize: '1.15rem' }}>{p.title}</h3>
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>
    </>
  )
}
