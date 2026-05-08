import { Metadata } from 'next'
import ServicesHero from '@/components/sections/services/ServicesHero'
import MarqueeStrip from '@/components/sections/services/MarqueeStrip'
import ServicesGrid from '@/components/sections/services/ServicesGrid'
import JsonLd from '@/components/shared/JsonLd'

export const metadata: Metadata = {
  title: 'Services',
  description: 'Explore our seven core services: UI/UX Design, Web & Mobile Development, Web3 & Blockchain, Game Development, Graphics & Printing, Social Media Management, and Video Production.',
  alternates: {
    canonical: '/services',
  },
}

export default function ServicesPage() {
  const jsonLdData = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Services | REZ Technologies',
    url: 'https://reztechnologies.com/services',
    description: 'Explore our seven core services.',
  }

  return (
    <>
      <JsonLd data={jsonLdData} />
      <ServicesHero />
      <MarqueeStrip />
      <ServicesGrid />
    </>
  )
}
