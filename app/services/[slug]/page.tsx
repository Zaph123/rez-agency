import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { services } from '@/data/services'
import ServiceDetailHero from '@/components/sections/serviceDetail/ServiceDetailHero'
import ServiceFeatures from '@/components/sections/serviceDetail/ServiceFeatures'
import RelatedServices from '@/components/sections/serviceDetail/RelatedServices'
import ServiceCTA from '@/components/sections/serviceDetail/ServiceCTA'
import JsonLd from '@/components/shared/JsonLd'

interface ServiceDetailPageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }))
}

export async function generateMetadata({
  params,
}: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params
  const service = services.find((s) => s.slug === slug)

  if (!service) {
    return {
      title: 'Service Not Found',
    }
  }

  const url = `https://reztechnologies.com/services/${service.slug}`

  return {
    title: service.name,
    description: service.shortDescription,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${service.name} | REZ Technologies`,
      description: service.shortDescription,
      url,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${service.name} | REZ Technologies`,
      description: service.shortDescription,
    },
  }
}

export default async function ServiceDetailPage({
  params,
}: ServiceDetailPageProps) {
  const { slug } = await params
  const service = services.find((s) => s.slug === slug)

  if (!service) {
    notFound()
  }

  const jsonLdData = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    description: service.longDescription,
    provider: {
      '@type': 'Organization',
      name: 'REZ Technologies',
      url: 'https://reztechnologies.com',
    },
    url: `https://reztechnologies.com/services/${service.slug}`,
  }

  return (
    <>
      <JsonLd data={jsonLdData} />
      <ServiceDetailHero service={service} />
      <ServiceFeatures service={service} />
      <RelatedServices service={service} />
      <ServiceCTA />
    </>
  )
}
