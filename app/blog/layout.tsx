import type { Metadata } from 'next'
import Link from 'next/link'
import { Nav } from '@/components/sitio/Cliente'
import { CONTENIDO } from '@/lib/sitio/contenido'
import './blog.css'

export const metadata: Metadata = {
  title: { default: 'Escritos', template: '%s | Saúl A. González' },
  description: 'Escritos de Saúl A. González: política pública, tecnología, capital y Puerto Rico.',
}

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  const c = CONTENIDO.es
  return (
    <div className="sg" lang="es-PR">
      <Nav lang="es" c={c} base="/" />
      <main>{children}</main>
      <footer className="sg-footer">
        <div className="sg-wrap sg-footer-in">
          <span>© {new Date().getFullYear()} Saúl A. González · {c.footer}</span>
          <span><Link href="/privacidad">Privacidad</Link> · <Link href="/blog">Blog</Link></span>
        </div>
      </footer>
    </div>
  )
}
