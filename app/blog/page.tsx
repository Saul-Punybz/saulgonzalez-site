import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { getAllPosts } from '@/lib/posts'
import { Reveal } from '@/components/sitio/Cliente'

export const metadata: Metadata = {
  title: 'Escritos',
  description: 'Escritos de Saúl A. González: política pública, tecnología, capital y Puerto Rico.',
  alternates: {
    canonical: 'https://saulgonzalez.pro/blog',
    types: { 'application/rss+xml': 'https://saulgonzalez.pro/blog/feed.xml' },
  },
}

export default function Home() {
  const posts = getAllPosts()
  const [featured, ...rest] = posts

  const blogSchema = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    '@id': 'https://saulgonzalez.pro/blog#blog',
    name: 'Escritos — Saúl A. González',
    url: 'https://saulgonzalez.pro/blog',
    description: 'Escritos de Saúl A. González: política pública, tecnología, capital y Puerto Rico.',
    inLanguage: 'es-PR',
    author: {
      '@type': 'Person',
      name: 'Saúl A. González',
      url: 'https://saulgonzalez.pro',
    },
    blogPost: posts.map(p => ({
      '@type': 'BlogPosting',
      headline: p.title,
      url: `https://saulgonzalez.pro/blog/${p.slug}`,
      datePublished: p.date,
      description: p.excerpt,
    })),
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }} />
      <Reveal />
      <section className="sg-section" style={{ paddingBottom: 'clamp(1.5rem, 4vw, 3rem)' }}>
        <div className="sg-wrap">
          <div className="sg-head sg-reveal">
            <p className="sg-eyebrow">Escritos</p>
            <h1>Política pública, tecnología y Puerto Rico</h1>
            <p className="sg-lead">Ensayos y notas sobre política pública, tecnología, capital y el futuro de Puerto Rico.</p>
          </div>

          {featured && (
            <Link href={`/blog/${featured.slug}`} className="sg-card sg-post-feat sg-reveal" style={{ display: 'grid', background: 'var(--sg-primary-container)', color: 'var(--sg-on-primary-container)' }}>
              <div className="sg-post-cover">
                {featured.cover ? (
                  <Image src={featured.cover} alt={featured.title} fill sizes="(min-width: 900px) 600px, 100vw" />
                ) : (
                  <div className="sg-post-cover-ph" aria-hidden="true">PR</div>
                )}
              </div>
              <div>
                <div className="sg-post-meta" style={{ color: 'inherit' }}>
                  <span className="sg-eyebrow" style={{ color: 'inherit' }}>Más reciente</span>
                  <span>·</span>
                  <time dateTime={featured.date}>{new Date(featured.date).toLocaleDateString('es-PR', { year: 'numeric', month: 'long', day: 'numeric' })}</time>
                  <span>·</span>
                  <span>{featured.readTime}</span>
                </div>
                <h2>{featured.title}</h2>
                <p style={{ color: 'inherit', opacity: 0.85 }}>{featured.excerpt}</p>
                <div style={{ display: 'flex', gap: '.4rem', flexWrap: 'wrap', marginTop: '1rem' }}>
                  {featured.tags.slice(0, 3).map(tag => <span key={tag} className="sg-chip sg-chip-static">{tag}</span>)}
                </div>
              </div>
            </Link>
          )}

          {rest.length > 0 && (
            <div className="sg-post-grid">
              {rest.map(post => (
                <Link key={post.slug} href={`/blog/${post.slug}`} className="sg-card sg-postcard sg-reveal">
                  <div className="sg-post-cover">
                    {post.cover ? (
                      <Image src={post.cover} alt={post.title} fill sizes="(min-width: 900px) 360px, 100vw" />
                    ) : (
                      <div className="sg-post-cover-ph" aria-hidden="true">PR</div>
                    )}
                  </div>
                  <div className="sg-post-meta">
                    <time dateTime={post.date}>{new Date(post.date).toLocaleDateString('es-PR', { month: 'short', day: 'numeric', year: 'numeric' })}</time>
                    <span>·</span>
                    <span>{post.readTime}</span>
                    {post.linkedinUrl && <span className="sg-li-dot" title="Publicado en LinkedIn"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg></span>}
                  </div>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                  {post.tags[0] && <div style={{ marginTop: '.9rem' }}><span className="sg-chip sg-chip-static">{post.tags[0]}</span></div>}
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="sg-section sg-band-1 sg-cta-quiet">
        <div className="sg-wrap sg-reveal">
          <h2>¿Charla, medios o colaboración?</h2>
          <Link href="/#contacto" className="sg-btn">Escríbeme</Link>
        </div>
      </section>
    </>
  )
}
