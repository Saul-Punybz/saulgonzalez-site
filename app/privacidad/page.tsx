import type { Metadata } from 'next'
import Link from 'next/link'
import { Nav } from '@/components/sitio/Cliente'
import { CONTENIDO } from '@/lib/sitio/contenido'

export const metadata: Metadata = {
  title: 'Política de Privacidad',
  description: 'Cómo saulgonzalez.pro maneja los datos del formulario de contacto y la analítica del sitio.',
  alternates: { canonical: 'https://saulgonzalez.pro/privacidad' },
}

const sections = [
  {
    t: '1. Quién es responsable',
    b: 'Saúl A. González, Puerto Rico, es responsable de los datos que se recopilan en este sitio. Contacto: saul@puny.bz.',
  },
  {
    t: '2. Qué datos recopilamos',
    b: 'Solo lo que escribes en el formulario de contacto: nombre, correo electrónico, organización (opcional), el tipo de consulta y tu mensaje. No pedimos datos bancarios, contraseñas ni información sensible. Las calculadoras e infografías del sitio funcionan en tu navegador y no guardan lo que escribes en ellas.',
  },
  {
    t: '3. Para qué los usamos',
    b: 'Para responder tu mensaje sobre charlas, medios, investigación o colaboración. No vendemos ni cedemos tus datos, ni los usamos para publicidad de terceros.',
  },
  {
    t: '4. Dónde se guardan',
    b: 'Los mensajes del formulario se guardan en Google Workspace (Google Sheets) y llegan por notificación interna. El sitio se aloja en Vercel y pasa por Cloudflare.',
  },
  {
    t: '5. Analítica',
    b: 'Usamos Google Analytics 4 y Microsoft Clarity para entender cómo se usa el sitio (páginas visitadas, tiempo, dispositivo). Puedes bloquearlos con la configuración de tu navegador o con un bloqueador de rastreo; el sitio funciona igual.',
  },
  {
    t: '6. Cuánto tiempo',
    b: 'Guardamos los mensajes mientras sean útiles para la conversación y hasta un máximo de dos años, salvo que pidas borrarlos antes.',
  },
  {
    t: '7. Tus derechos',
    b: 'Puedes pedir ver, corregir o borrar tus datos escribiendo a saul@puny.bz. Respondemos en un plazo razonable.',
  },
  {
    t: '8. Cambios',
    b: 'Si esta política cambia, la fecha de abajo se actualiza.',
  },
]

export default function Privacidad() {
  return (
    <div className="sg" lang="es-PR">
      <Nav lang="es" c={CONTENIDO.es} base="/" />
      <main className="sg-section">
        <div className="sg-wrap" style={{ maxWidth: 780 }}>
          <p className="sg-eyebrow">Privacidad</p>
          <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 3.6rem)', margin: '.6rem 0 2rem' }}>Política de privacidad</h1>
          {sections.map(s => (
            <section key={s.t} style={{ marginBottom: '1.8rem' }}>
              <h2 style={{ fontSize: '1.35rem', marginBottom: '.5rem' }}>{s.t}</h2>
              <p style={{ margin: 0, color: 'var(--sg-on-surface-variant)' }}>{s.b}</p>
            </section>
          ))}
          <p className="sg-note">Última actualización: 10 de diciembre de 2026.</p>
          <p><Link className="sg-btn sg-btn-tonal" href="/">← Volver al inicio</Link></p>
        </div>
      </main>
    </div>
  )
}
