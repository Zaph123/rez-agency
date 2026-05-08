import { Metadata } from 'next'
import HeroSection from '@/components/sections/home/HeroSection'
import ServicesTeaser from '@/components/sections/home/ServicesTeaser'
import ProcessTeaser from '@/components/sections/home/ProcessTeaser'
import WhyUs from '@/components/sections/home/WhyUs'
import Industries from '@/components/sections/home/Industries'
import BottomCTA from '@/components/sections/home/BottomCTA'
import JsonLd from '@/components/shared/JsonLd'

export const metadata: Metadata = {
  title: 'REZ Technologies | Full-Service Tech Agency',
  description: 'Design. Develop. Deliver. — Building Digital Experiences for Tomorrow',
  alternates: {
    canonical: '/',
  },
}

export default function Home() {
  const jsonLdData = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'REZ Technologies',
    url: 'https://reztechnologies.com',
    logo: 'https://reztechnologies.com/icon.svg',
    sameAs: ['https://twitter.com/reztech'],
  }

  const websiteJsonLdData = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    url: 'https://reztechnologies.com',
    name: 'REZ Technologies',
    potentialAction: {
      '@type': 'SearchAction',
      target: 'https://reztechnologies.com/services/{search_term_string}',
      'query-input': 'required name=search_term_string',
    },
  }

  return (
    <>
      <JsonLd data={jsonLdData} />
      <JsonLd data={websiteJsonLdData} />
      <HeroSection />
      <ServicesTeaser />
      <ProcessTeaser />
      <WhyUs />
      <Industries />
      <BottomCTA />
    </>
  )
}
