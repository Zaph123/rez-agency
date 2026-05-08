'use client'

import { motion } from 'framer-motion'
import FadeUp from '@/components/ui/FadeUp'

export default function AboutHero() {
  return (
    <section className="w-full h-screen bg-rez-navy pt-28 sm:pt-32 flex items-center overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="max-w-4xl">
          <FadeUp>
            <motion.div
              className="text-rez-red font-inter font-medium text-xs uppercase tracking-widest mb-6"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              Our Story
            </motion.div>
          </FadeUp>

          <FadeUp delay={0.1}>
            <h1 className="text-6xl lg:text-8xl font-syne font-black text-rez-white mb-6">
              <span className="block">We Are</span>
              <span className="block text-rez-red">REZ</span>
            </h1>
          </FadeUp>

          <FadeUp delay={0.2}>
            <p className="text-rez-muted font-inter text-xl max-w-2xl leading-relaxed">
              A full-service creative and technology agency dedicated to transforming bold ideas into exceptional digital experiences.
            </p>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}
