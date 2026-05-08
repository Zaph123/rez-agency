'use client'

import { motion } from 'framer-motion'
import FadeUp from '@/components/ui/FadeUp'

export default function WhoWeAre() {
  return (
    <section className="w-full bg-rez-surface py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[55%_45%] gap-16 items-center">
          {/* Left Column - Content */}
          <FadeUp>
            <div>
              <h2 className="text-5xl font-syne font-bold text-rez-white mb-6">
                Who We Are
              </h2>
              <div className="space-y-6">
                <p className="text-rez-muted font-inter text-lg leading-relaxed">
                  Founded with a vision to bridge the gap between strategy and execution, REZ Technologies brings together world-class designers, engineers, and strategists to create digital products that matter.
                </p>
                <p className="text-rez-muted font-inter text-lg leading-relaxed">
                  We believe in the power of collaboration. Every project is a partnership where we deeply understand your business goals, your audience, and the market landscape. We don&apos;t just build; we architect solutions that scale.
                </p>
                <p className="text-rez-muted font-inter text-lg leading-relaxed">
                  Our approach combines cutting-edge technology, design thinking, and strategic foresight. From early-stage startups to established enterprises, we&apos;ve delivered 50+ projects across 7 service categories, always pushing boundaries.
                </p>
              </div>
            </div>
          </FadeUp>

          {/* Right Column - Abstract SVG */}
          <motion.div
            className="hidden lg:flex items-center justify-center h-96"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
          >
            <svg viewBox="0 0 300 300" className="w-full h-full">
              {/* R Shape */}
              <motion.g animate={{ rotate: [-5, 5, -5] }} transition={{ duration: 4, repeat: Infinity }}>
                <text x="10" y="150" fontSize="120" fontWeight="900" fill="#F0F0F0" fontFamily="serif">
                  R
                </text>
              </motion.g>

              {/* E Shape */}
              <motion.g animate={{ rotate: [5, -5, 5] }} transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}>
                <text x="100" y="150" fontSize="120" fontWeight="900" fill="#F0F0F0" fontFamily="serif">
                  E
                </text>
              </motion.g>

              {/* Z Shape */}
              <motion.g animate={{ rotate: [-5, 5, -5] }} transition={{ duration: 4, repeat: Infinity, delay: 1 }}>
                <text x="190" y="150" fontSize="120" fontWeight="900" fill="#E8382A" fontFamily="serif">
                  Z
                </text>
              </motion.g>
            </svg>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
