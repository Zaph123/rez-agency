import { Metadata } from 'next'
import AboutHero from '@/components/sections/about/AboutHero'
import WhoWeAre from '@/components/sections/about/WhoWeAre'
import Values from '@/components/sections/about/Values'
import Team from '@/components/sections/about/Team'
import Timeline from '@/components/sections/about/Timeline'
import BottomCTA from '@/components/sections/home/BottomCTA'
import JsonLd from '@/components/shared/JsonLd'

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about REZ Technologies, our mission, values, and the team behind our success.',
  alternates: {
    canonical: '/about',
  },
}

export default function AboutPage() {
  const jsonLdData = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'About REZ Technologies',
    url: 'https://reztechnologies.com/about',
    description: 'Learn about REZ Technologies, our mission, values, and the team behind our success.',
    publisher: {
      '@type': 'Organization',
      name: 'REZ Technologies',
      logo: 'https://reztechnologies.com/icon.svg',
    },
  }

  return (
    <>
      <JsonLd data={jsonLdData} />
      <AboutHero />
      <WhoWeAre />
      <Values />
      <Team />
      <Timeline />
      <BottomCTA />
    </>
  )
}
