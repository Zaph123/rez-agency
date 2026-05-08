import { Metadata } from 'next'
import PortfolioHero from '@/components/sections/work/PortfolioHero'
import PortfolioGrid from '@/components/sections/work/PortfolioGrid'
import JsonLd from '@/components/shared/JsonLd'

export const metadata: Metadata = {
  title: 'Portfolio',
  description: 'Explore our portfolio of successful projects across design, development, Web3, games, and more.',
  alternates: {
    canonical: '/work',
  },
}

export default function WorkPage() {
  const jsonLdData = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Portfolio | REZ Technologies',
    url: 'https://reztechnologies.com/work',
    description: 'Explore our portfolio of successful projects.',
  }

  return (
    <>
      <JsonLd data={jsonLdData} />
      <PortfolioHero />
      <PortfolioGrid />
    </>
  )
}
