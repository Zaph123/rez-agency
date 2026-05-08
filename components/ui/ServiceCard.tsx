'use client'

import { motion } from 'framer-motion'
import { icons } from 'lucide-react'
import Link from 'next/link'
import { Service } from '@/data/services'

interface ServiceCardProps {
  service: Service
  delay?: number
}

export default function ServiceCard({ service, delay = 0 }: ServiceCardProps) {
  const IconComponent = icons[service.icon as keyof typeof icons]

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className="group h-full"
    >
      <Link href={`/services/${service.slug}`}>
        <div className="h-full p-7 bg-rez-surface border border-rez-border rounded-xl transition-all duration-300 hover:border-red-500/40 hover:bg-rez-surface2 hover:shadow-[0_0_24px_rgba(232,56,42,0.08)] cursor-pointer">
          {/* Icon Container */}
          <div className="w-12 h-12 bg-rez-red-dim rounded-lg flex items-center justify-center mb-4">
            {IconComponent && <IconComponent className="w-7 h-7 text-rez-red" strokeWidth={1.5} />}
          </div>

          {/* Content */}
          <h3 className="text-rez-white font-syne font-semibold text-xl mt-4 mb-2">
            {service.name}
          </h3>
          <p className="text-rez-muted font-inter text-sm leading-relaxed line-clamp-2">
            {service.shortDescription}
          </p>

          {/* Learn More Button */}
          <motion.div
            className="mt-4 inline-flex items-center gap-1 text-rez-red font-inter text-sm font-medium hover:gap-2 transition-all duration-200 opacity-0 translate-x-[-10px] group-hover:translate-x-0 group-hover:opacity-100"
          >
            <span>Learn more</span>
            <span>→</span>
          </motion.div>
        </div>
      </Link>
    </motion.div>
  )
}
