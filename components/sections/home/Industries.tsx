'use client'

import { motion } from 'framer-motion'
import SectionHeading from '@/components/ui/SectionHeading'
import FadeUp from '@/components/ui/FadeUp'
import MagneticButton from '@/components/ui/MagneticButton'

const industries = [
  'Startups',
  'Fintech',
  'E-Commerce',
  'Education',
  'Gaming',
  'Entertainment',
  'Real Estate',
  'SMEs',
]

export default function Industries() {
  return (
    <section className="w-full bg-rez-navy py-32">
      <div className="max-w-7xl mx-auto px-6">
        <FadeUp>
          <SectionHeading bgNumber='04' className="mb-16">
            Industries We Serve
          </SectionHeading>
        </FadeUp>

        {/* Pills Cloud */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="flex flex-wrap justify-center gap-4 mb-16"
        >
          {industries.map((industry, i) => (
            <motion.div
              key={industry}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
            >
              <MagneticButton variant='ghost' className='rounded-full!'>
                {industry}
              </MagneticButton>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
