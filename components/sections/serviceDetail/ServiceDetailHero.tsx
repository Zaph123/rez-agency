'use client'

import { motion } from 'framer-motion'
import { Service } from '@/data/services'
import { icons } from 'lucide-react'
import MagneticButton from '@/components/ui/MagneticButton'
import FadeUp from '@/components/ui/FadeUp'

interface ServiceDetailHeroProps {
  service: Service
}

export default function ServiceDetailHero({ service }: ServiceDetailHeroProps) {
  const IconComponent = icons[service.icon as keyof typeof icons]

  return (
    <section className="w-full h-screen bg-rez-surface pt-36 sm:pt-52 pb-36 flex items-center justify-center overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <FadeUp>
          <motion.div
            className="w-24 h-24 bg-rez-red-dim rounded-2xl flex items-center justify-center mx-auto mb-8"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            {IconComponent && (
              <IconComponent className="w-12 h-12 text-rez-red" strokeWidth={1.5} />
            )}
          </motion.div>
        </FadeUp>

        <FadeUp delay={0.1}>
          <h1 className="text-3xl sm:text-6xl lg:text-8xl font-syne text-center font-black text-rez-white mb-6">
            {service.name}
          </h1>
        </FadeUp>

        <FadeUp delay={0.2}>
          <p className="text-rez-muted font-inter text-xl max-w-2xl mx-auto mb-8 leading-relaxed">
            {service.longDescription}
          </p>
        </FadeUp>

        <FadeUp delay={0.3}>
          <MagneticButton href="/contact">
            Start This Service →
          </MagneticButton>
        </FadeUp>
      </div>
    </section>
  )
}
