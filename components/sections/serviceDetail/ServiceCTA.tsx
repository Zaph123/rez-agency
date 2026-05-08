'use client'

import { motion } from 'framer-motion'
import MagneticButton from '@/components/ui/MagneticButton'
import FadeUp from '@/components/ui/FadeUp'

export default function ServiceCTA() {
  return (
    <section className="w-full bg-rez-red py-24">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <FadeUp>
          <h2 className="text-5xl lg:text-6xl font-syne font-black text-white mb-6">
            Ready to Get Started?
          </h2>
        </FadeUp>

        <FadeUp delay={0.1}>
          <p className="text-white/75 font-inter text-lg mb-8 max-w-xl mx-auto">
            Let&apos;s discuss how we can bring your vision to life with this service.
          </p>
        </FadeUp>

        <FadeUp delay={0.2}>
          <MagneticButton
            href="/contact"
            className="px-8 py-4 bg-white text-rez-red! font-bold!"
          >
            Get In Touch →
          </MagneticButton>
        </FadeUp>
      </div>
    </section>
  )
}
