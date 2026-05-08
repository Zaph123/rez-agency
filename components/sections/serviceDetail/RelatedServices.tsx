'use client'

import { Service, services } from '@/data/services'
import SectionHeading from '@/components/ui/SectionHeading'
import ServiceCard from '@/components/ui/ServiceCard'
import FadeUp from '@/components/ui/FadeUp'

interface RelatedServicesProps {
  service: Service
}

export default function RelatedServices({ service }: RelatedServicesProps) {
  const related = services.filter((s) =>
    service.relatedServices.includes(s.slug)
  )

  return (
    <section className="w-full bg-rez-surface py-32">
      <div className="max-w-7xl mx-auto px-6">
        <FadeUp>
          <SectionHeading className="text-5xl font-syne font-bold text-rez-white mb-16">
            You Might Also Need
          </SectionHeading>
        </FadeUp>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {related.map((relatedService, i) => (
            <ServiceCard
              key={relatedService.id}
              service={relatedService}
              delay={i * 0.05}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
