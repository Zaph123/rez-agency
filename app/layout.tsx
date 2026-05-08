import type { Metadata } from 'next'
import { Syne, Inter, Montserrat } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import Navbar from '@/components/shared/Navbar'
import Footer from '@/components/shared/Footer'
import PageTransition from '@/components/shared/PageTransition'

const syne = Syne({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-syne'
})
const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-inter'
})
const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-montserrat'
})

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://reztechnologies.com'),
  title: {
    template: '%s | REZ Technologies',
    default: 'REZ Technologies | Full-Service Tech Agency',
  },
  description: 'Design. Develop. Deliver. — Building Digital Experiences for Tomorrow',
  keywords: ['Tech Agency', 'Web Development', 'Mobile App Development', 'UI/UX Design', 'Web3', 'Blockchain', 'Game Development'],
  authors: [{ name: 'REZ Technologies' }],
  creator: 'REZ Technologies',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName: 'REZ Technologies',
    title: 'REZ Technologies | Full-Service Tech Agency',
    description: 'Design. Develop. Deliver. — Building Digital Experiences for Tomorrow',
    images: [
      {
        url: '/api/og', // Will be overridden by opengraph-image.tsx but good fallback
        width: 1200,
        height: 630,
        alt: 'REZ Technologies',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'REZ Technologies | Full-Service Tech Agency',
    description: 'Design. Develop. Deliver. — Building Digital Experiences for Tomorrow',
    creator: '@reztech',
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
  alternates: {
    canonical: '/',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${montserrat.variable} ${syne.variable} ${inter.variable} bg-rez-navy`}>
      <body className="font-syne antialiased text-rez-white bg-rez-navy">
        <Navbar />
        <PageTransition>{children}</PageTransition>
        <Footer />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
