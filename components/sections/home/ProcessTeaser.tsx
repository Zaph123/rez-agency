'use client'

import { useInView, motion } from 'framer-motion'
import { process } from '@/data/process'
import { useRef } from 'react'
import SectionHeading from '@/components/ui/SectionHeading'
import MagneticButton from '@/components/ui/MagneticButton'

export default function ProcessTeaser() {
  const containerRef = useRef(null)
  const inView = useInView(containerRef, { once: true, margin: "-100px" })

  return (
    <section ref={containerRef} className="relative w-full bg-rez-navy py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Title */}
        <SectionHeading bgNumber='02'>
          Our Process
        </SectionHeading>

        {/* Process Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mt-10 relative">
          {process.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="flex flex-col"
            >
              {/* Step Number */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="text-rez-red font-syne font-bold text-8xl mb-3"
              >
                {step.number}
              </motion.div>

              {/* Step Title */}
              <h3 className="text-rez-white font-syne font-bold text-xl mb-3">
                {step.title}
              </h3>

              {/* Description */}
              <p className="text-rez-muted font-inter text-sm leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        {/* Connecting Line SVG */}
        <svg className="absolute left-0 right-0 -bottom-8 hidden md:block w-full h-[2px] overflow-visible" preserveAspectRatio="none">
          <motion.line
            x1="0" y1="1" x2="100%" y2="1"
            stroke="#E8382A"
            strokeWidth="2"
            strokeDasharray="6 6"
            initial={{ pathLength: 0 }}
            animate={inView ? { pathLength: 1 } : {}}
            transition={{ duration: 1.6, ease: "easeInOut" }}
          />
        </svg>
        </div>


        {/* CTA Link */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex justify-center mt-16"
        >
          <MagneticButton href='/process' variant='ghost'>
            <span>See Our Full Process</span>
            <span>→</span>
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  )
}