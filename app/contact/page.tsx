import { Metadata } from 'next'
import ContactHero from '@/components/sections/contact/ContactHero'
import ContactSplit from '@/components/sections/contact/ContactSplit'
import JsonLd from '@/components/shared/JsonLd'

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with REZ Technologies. We\'re ready to discuss your next project.',
  alternates: {
    canonical: '/contact',
  },
}

export default function ContactPage() {
  const jsonLdData = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Contact REZ Technologies',
    url: 'https://reztechnologies.com/contact',
    description: 'Get in touch with REZ Technologies. We\'re ready to discuss your next project.',
    mainEntity: {
      '@type': 'Organization',
      name: 'REZ Technologies',
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+1-xxx-xxx-xxxx',
        contactType: 'customer service',
      },
    },
  }

  return (
    <>
      <JsonLd data={jsonLdData} />
      <ContactHero />
      <ContactSplit />
    </>
  )
}
