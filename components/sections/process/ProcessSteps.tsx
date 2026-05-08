'use client'

import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import { process } from '@/data/process'
import { useRef } from 'react'

export default function ProcessSteps() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  })
  const pathLength = useSpring(scrollYProgress, { stiffness: 100, damping: 30 })

  return (
    <section ref={containerRef} className="w-full bg-rez-navy py-20 lg:py-32 relative">
      {/* Animated Vertical Line */}
      <div className="absolute left-[30px] lg:left-1/2 top-0 bottom-0 w-[2px] pointer-events-none -translate-x-1/2 z-0">
        <div className="absolute inset-0 bg-rez-border/30" />
        <motion.div
          className="absolute top-0 left-0 w-full bg-rez-red origin-top"
          style={{ height: '100%', scaleY: pathLength }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative">
        <div className="flex flex-col">
          {process.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="relative py-12 lg:py-24"
            >
              {/* Decorative Large Number - Background */}
              <div className="absolute inset-0 flex items-center justify-start lg:justify-center overflow-hidden pointer-events-none opacity-[0.03]">
                <span className="text-[150px] lg:text-[250px] font-syne font-black text-rez-red ml-4 lg:ml-0">
                  {step.number}
                </span>
              </div>

              {/* Circle Connector */}
              <motion.div
                className="absolute left-[6px] lg:left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-rez-red rounded-full ring-4 ring-rez-navy z-20"
                whileInView={{ scale: [0.5, 1.2, 1] }}
                viewport={{ once: true, margin: '-100px' }}
              />

              {/* Content Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-24 w-full items-center relative z-10">
                {/* Left Column (Title) */}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ delay: 0.1, duration: 0.6 }}
                  className="pl-16 lg:pl-0 lg:pr-16 lg:text-right"
                >
                  <div className="text-rez-red font-syne font-bold text-sm uppercase tracking-widest mb-3">
                    Step {step.number}
                  </div>
                  <h3 className="text-2xl lg:text-5xl font-syne font-black text-rez-white">
                    {step.title}
                  </h3>
                </motion.div>

                {/* Right Column (Description) */}
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ delay: 0.2, duration: 0.6 }}
                  className="pl-16 lg:pl-16"
                >
                  <p className="text-rez-muted font-inter text-base lg:text-lg leading-relaxed mb-8">
                    {step.description}
                  </p>

                  {/* Deliverables */}
                  <div>
                    <h4 className="text-rez-white font-syne font-bold text-sm uppercase tracking-widest mb-4">
                      Deliverables
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {step.deliverables.map((item, idx) => (
                        <motion.span
                          key={idx}
                          initial={{ opacity: 0, scale: 0.9 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true, margin: '-50px' }}
                          transition={{ delay: 0.2 + idx * 0.05, duration: 0.4 }}
                          className="px-3 py-1.5 border border-rez-border rounded-full text-rez-muted font-inter text-xs"
                        >
                          {item}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
