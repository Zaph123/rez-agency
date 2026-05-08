'use client'

import { motion } from 'framer-motion'
import MagneticButton from '@/components/ui/MagneticButton'
import FadeUp from '@/components/ui/FadeUp'

export default function BottomCTA() {
  return (
    <section className="w-full bg-rez-red py-32">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <FadeUp>
          <motion.h2
            className="text-3xl md:text-5xl lg:text-7xl font-syne font-black text-white mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Ready to Build Something
          </motion.h2>
        </FadeUp>

        <FadeUp delay={0.1}>
          <motion.p
            className="text-2xl md:text-5xl lg:text-7xl font-syne font-black text-white/75 italic mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Extraordinary?
          </motion.p>
        </FadeUp>

        <FadeUp delay={0.2}>
          <motion.p
            className="text-white/75 font-inter text-lg mb-8 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Let&apos;s turn your vision into reality. We&apos;re ready to collaborate on your next big project.
          </motion.p>
        </FadeUp>

        <FadeUp delay={0.3}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <a
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-rez-red rounded-lg font-syne font-bold text-lg hover:brightness-110 transition-all duration-200 hover:scale-105"
            >
              Start a Project →
            </a>
          </motion.div>
        </FadeUp>
      </div>
    </section>
  )
}
