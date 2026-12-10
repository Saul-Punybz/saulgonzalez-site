import type { Metadata } from 'next'
import { Inter, Fraunces, Roboto_Flex, IBM_Plex_Mono } from 'next/font/google'
import './globals.css'
import './sitio.css'
import Providers from '@/components/Providers'
import Script from 'next/script'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})
const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
  axes: ['SOFT', 'WONK', 'opsz'],
  style: ['normal', 'italic'],
})
const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-plex',
  display: 'swap',
})
const robotoFlex = Roboto_Flex({
  subsets: ['latin'],
  variable: '--font-roboto-flex',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://saulgonzalez.pro'),
  title: {
    default: 'Saúl A. González — Política pública y gobernanza de la tecnología',
    template: '%s · Saúl A. González',
  },
  description: 'La inteligencia artificial ya llegó a Puerto Rico. El acceso, todavía no. Política pública, propiedad cooperativa y gobernanza de IA para economías pequeñas y no soberanas.',
  authors: [{ name: 'Saúl A. González', url: 'https://saulgonzalez.pro' }],
  creator: 'Saúl A. González',
  publisher: 'Saúl A. González',
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  verification: {
    other: { 'msvalidate.01': 'A55D0ABE58E66961B21F784DD7BEEC31' },
  },
  openGraph: {
    type: 'website',
    url: 'https://saulgonzalez.pro',
    siteName: 'Saúl A. González',
    locale: 'es_PR',
  },
  twitter: {
    card: 'summary_large_image',
    site: '@buscasaul',
    creator: '@buscasaul',
  },
  icons: { icon: '/icon.svg', shortcut: '/icon.svg', apple: '/icon.svg' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${inter.variable} ${fraunces.variable} ${robotoFlex.variable} ${plexMono.variable}`} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.clarity.ms" />
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="bg-white dark:bg-ink text-slate-900 dark:text-white">
        <Providers>
          {children}
        </Providers>
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-97K7WKN9VT" strategy="afterInteractive" />
        <Script id="ga4" strategy="afterInteractive">{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-97K7WKN9VT');
        `}</Script>
        <Script id="clarity" strategy="afterInteractive">{`
          (function(c,l,a,r,i,t,y){
            c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
            t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
          })(window, document, "clarity", "script", "wga80r1gg6");
        `}</Script>
      </body>
    </html>
  )
}
