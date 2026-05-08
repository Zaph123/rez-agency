'use client'

import { motion } from 'framer-motion'
import SectionHeading from '@/components/ui/SectionHeading'
import ServiceCard from '@/components/ui/ServiceCard'
import { services } from '@/data/services'
import Link from 'next/link'
import MagneticButton from '@/components/ui/MagneticButton'

export default function ServicesTeaser() {
  return (
    <section className="w-full relative bg-rez-surface py-32">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Heading with Decorative Number */}

        <div className="flex flex-wrap justify-between gap-6 mb-12">
          <SectionHeading bgNumber='01' className="text-5xl font-syne font-bold text-rez-white">
            What We Build
          </SectionHeading>
          <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.3 }} className="text-rez-muted font-inter text-lg leading-relaxed mb-8 max-w-md">
            Seven services. One team. End-to-end delivery from research to launch and beyond.
          </motion.p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {services.map((service, i) => (
            <ServiceCard key={service.id} service={service} delay={i * 0.05} />
          ))}
        </div>

        {/* Explore All Services Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex justify-center"
        >
          <MagneticButton
            variant='ghost'
            href="/services"
           >
            <span>Explore All Services</span>
            <span>→</span>
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  )
}
