'use client'

import { motion } from 'framer-motion'
import CountUp from '@/components/ui/CountUp'
import FadeUp from '@/components/ui/FadeUp'

export default function PortfolioHero() {
  return (
    <section className="hero-container flex items-center">
      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="max-w-4xl">
          <FadeUp>
            <motion.div
              className="text-rez-red font-inter font-medium text-xs uppercase tracking-widest mb-6"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              Showcase
            </motion.div>
          </FadeUp>

          <FadeUp delay={0.1}>
            <h1 className="text-6xl lg:text-8xl font-syne font-black text-rez-white mb-6">
              <span className="block">Our</span>
              <span className="block text-rez-red">Work</span>
            </h1>
          </FadeUp>

          <FadeUp delay={0.2}>
            <p className="text-rez-muted font-inter text-xl mb-8 max-w-2xl leading-relaxed">
              Explore our portfolio of successful projects across all service categories.
            </p>
          </FadeUp>

          <FadeUp delay={0.3}>
            <div className="flex items-center gap-8">
              <div>
                <div className="text-rez-red font-syne font-bold text-5xl">
                  <CountUp target={9} />
                </div>
                <p className="text-rez-muted font-inter text-sm mt-2">Featured Projects</p>
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}
