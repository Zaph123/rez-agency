'use client'

import { motion } from 'framer-motion'
import SectionHeading from '@/components/ui/SectionHeading'
import FadeUp from '@/components/ui/FadeUp'
import { Lightbulb, Zap, Target, Eye } from 'lucide-react'

const values = [
  {
    icon: Lightbulb,
    title: 'Innovation',
    description: 'We push what&apos;s possible, constantly exploring emerging technologies and design methodologies.',
  },
  {
    icon: Eye,
    title: 'Quality',
    description: 'Every pixel, every line of code is crafted with precision and attention to detail.',
  },
  {
    icon: Zap,
    title: 'Speed',
    description: 'Ideas to reality, fast. We move with agility without compromising on excellence.',
  },
  {
    icon: Target,
    title: 'Transparency',
    description: 'No surprises, just results. We communicate clearly and deliver exactly what we promise.',
  },
]

export default function Values() {
  return (
    <section className="w-full bg-rez-navy py-32">
      <div className="max-w-7xl mx-auto px-6">
        <FadeUp>
          <SectionHeading className="text-5xl font-syne font-bold text-rez-white mb-16 block text-center">
            What Drives Us
          </SectionHeading>
        </FadeUp>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, i) => {
            const Icon = value.icon
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: i * 0.05, duration: 0.6 }}
                className="p-6 bg-rez-surface border border-rez-border rounded-xl hover:border-rez-red/40 hover:bg-rez-surface2 transition-all duration-300"
              >
                <Icon className="w-8 h-8 text-rez-red mb-4" />
                <h3 className="text-rez-white font-syne font-bold text-lg mb-3">
                  {value.title}
                </h3>
                <p className="text-rez-muted font-inter text-sm leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
