'use client'

import { motion } from 'framer-motion'
import { Service } from '@/data/services'
import SectionHeading from '@/components/ui/SectionHeading'
import FadeUp from '@/components/ui/FadeUp'
import { CheckCircle2 } from 'lucide-react'

interface ServiceFeaturesProps {
  service: Service
}

export default function ServiceFeatures({ service }: ServiceFeaturesProps) {
  return (
    <section className="w-full bg-rez-navy py-32">
      <div className="max-w-7xl mx-auto px-6">
        <FadeUp>
          <SectionHeading className="text-5xl font-syne font-bold text-rez-white mb-16">
            What&apos;s Included
          </SectionHeading>
        </FadeUp>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {service.features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
              className="flex gap-4"
            >
              <div className="flex-shrink-0">
                <CheckCircle2 className="w-6 h-6 text-rez-red mt-1" />
              </div>
              <div>
                <h3 className="text-rez-white font-syne font-bold text-lg mb-2">
                  {feature}
                </h3>
                <p className="text-rez-muted font-inter text-sm leading-relaxed">
                  Professional implementation of this feature tailored to your project needs.
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
