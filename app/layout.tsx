import localFont from 'next/font/local'
import type { Metadata, Viewport } from 'next'
import './globals.css'
import './sections.css'
import './responsive.css'
import './v3.css'
import './journey-mobile.css'
import './testimonials.css'

const manrope = localFont({ src: '../assets/fonts/manrope.woff2', variable: '--font-manrope', weight: '400 700', display: 'swap' })
const instrument = localFont({ src: [{path:'../assets/fonts/instrument.woff2',weight:'400',style:'normal'},{path:'../assets/fonts/instrument-italic.woff2',weight:'400',style:'italic'}], variable: '--font-instrument', display: 'swap', preload: false })

export const metadata: Metadata = {
  title: 'Descala — De la idea al espacio | Propuesta conceptual',
  description: 'Estudio de arquitectura en Villa Carlos Paz, Córdoba. Conocé nuestra forma de entender el diseño arquitectónico y exploremos las posibilidades de tu próximo proyecto.',
  applicationName: 'Estudio Descala',
  generator: 'Next.js',
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
  openGraph: {
    title: 'Estudio Descala | Arquitectura en Villa Carlos Paz',
    description: 'Arquitectura pensada para las personas, el entorno y las distintas maneras de habitar.',
    locale: 'es_AR',
    type: 'website',
  },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f2f0e9',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-AR" className="bg-background">
      <body className={`${manrope.variable} ${instrument.variable} antialiased`}>
        {children}
      </body>
    </html>
  )
}

