'use client'

import { motion } from 'framer-motion'
import FadeUp from '@/components/ui/FadeUp'

export default function ContactHero() {
  return (
    <section className="w-full h-screen bg-rez-navy pt-24 md:pt-32 flex items-center overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="max-w-4xl">
          <FadeUp>
            <motion.div
              className="text-rez-red font-inter font-medium text-xs uppercase tracking-widest mb-6"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              Let&apos;s Connect
            </motion.div>
          </FadeUp>

          <FadeUp delay={0.1}>
            <h1 className="text-5xl lg:text-8xl font-syne font-black text-rez-white mb-6">
              <span className="block">Let&apos;s Build</span>
              <span className="block text-rez-red">Together</span>
            </h1>
          </FadeUp>

          <FadeUp delay={0.2}>
            <p className="text-rez-muted font-inter text-xl max-w-2xl leading-relaxed">
              Ready to start your next project? Get in touch with us and let&apos;s discuss how we can help bring your ideas to life.
            </p>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}
