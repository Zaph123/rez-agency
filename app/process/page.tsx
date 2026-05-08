import { Metadata } from 'next'
import ProcessHero from '@/components/sections/process/ProcessHero'
import ProcessSteps from '@/components/sections/process/ProcessSteps'
import BottomCTA from '@/components/sections/home/BottomCTA'
import JsonLd from '@/components/shared/JsonLd'

export const metadata: Metadata = {
  title: 'Our Process',
  description: 'Discover our five-stage development methodology: Discovery, Design & Prototyping, Development, Testing & Launch, and Support & Growth.',
  alternates: {
    canonical: '/process',
  },
}

export default function ProcessPage() {
  const jsonLdData = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Our Process | REZ Technologies',
    url: 'https://reztechnologies.com/process',
    description: 'Discover our five-stage development methodology.',
  }

  return (
    <>
      <JsonLd data={jsonLdData} />
      <ProcessHero />
      <ProcessSteps />
      <BottomCTA />
    </>
  )
}
