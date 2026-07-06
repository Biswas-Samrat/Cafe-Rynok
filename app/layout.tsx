// import { Analytics } from '@vercel/analytics/next'
// import type { Metadata, Viewport } from 'next'
// import { Plus_Jakarta_Sans, Playfair_Display } from 'next/font/google'
// import './globals.css'

// const plusJakarta = Plus_Jakarta_Sans({
//   subsets: ['latin'],
//   variable: '--font-sans',
//   display: 'swap',
// })

// const playfair = Playfair_Display({
//   subsets: ['latin'],
//   variable: '--font-serif',
//   display: 'swap',
// })

// export const metadata: Metadata = {
//   title: 'Café Rynok — Authentic Ukrainian Kitchen, Coimbra',
//   description:
//     'Authentic Ukrainian home cooking at the Coimbra Municipal Market. Varenyky, Borscht, Holubtsy & more. Tue–Sat 12h–15h.',
//   generator: 'v0.app',
// }

// export const viewport: Viewport = {
//   colorScheme: 'light',
//   themeColor: '#1a1a1a',
// }

// export default function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode
// }>) {
//   return (
//     <html lang="en" className={`${plusJakarta.variable} ${playfair.variable} bg-zinc-950`}>
//       <body className="antialiased font-sans">
//         {children}
//         {process.env.NODE_ENV === 'production' && <Analytics />}
//       </body>
//     </html>
//   )
// }


import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Plus_Jakarta_Sans, Playfair_Display } from 'next/font/google'
import './globals.css'

// 1. Import your context and components
import { AppProvider } from '@/lib/context'
import DemoControlBar from '@/components/DemoControlBar'
import Header from '@/components/Header'
import CartDrawer from '@/components/CartDrawer'
import Footer from '@/components/Footer'

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Café Rynok — Authentic Ukrainian Kitchen, Coimbra',
  description:
    'Authentic Ukrainian home cooking at the Coimbra Municipal Market. Varenyky, Borscht, Holubtsy & more. Tue–Sat 12h–15h.',
  generator: 'v0.app',
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#1a1a1a',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${playfair.variable} bg-zinc-950`}>
      <body className="antialiased font-sans">
        {/* 2. Wrap everything in the AppProvider so all sub-pages can read the design concept state */}
        <AppProvider>
          <DemoControlBar />
          <Header />
          <CartDrawer />

          {/* This renders the actual page contents (Home, Menu, Contact, etc.) */}
          {children}

          <Footer />
        </AppProvider>

        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}