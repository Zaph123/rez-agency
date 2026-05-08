'use client'

import { motion } from 'framer-motion'
import FadeUp from '@/components/ui/FadeUp'

export default function ProcessHero() {
  return (
    <section className="w-full h-screen bg-rez-navy pt-32 flex items-center overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="max-w-4xl">
          <FadeUp>
            <motion.div
              className="text-rez-red font-inter font-medium text-xs uppercase tracking-widest mb-6"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              Methodology
            </motion.div>
          </FadeUp>

          <FadeUp delay={0.1}>
            <h1 className="text-5xl lg:text-8xl font-syne font-black text-rez-white mb-6">
              <span className="block">Our</span>
              <span className="block text-rez-red">Process</span>
            </h1>
          </FadeUp>

          <FadeUp delay={0.2}>
            <p className="text-rez-muted font-inter text-xl max-w-2xl leading-relaxed">
              Every great product starts with a great process. We follow a proven, five-stage methodology that ensures quality at every step.
            </p>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}
