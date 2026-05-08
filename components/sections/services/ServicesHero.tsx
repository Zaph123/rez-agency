'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import FadeUp from '@/components/ui/FadeUp'
import { useRef } from 'react'

export default function ServicesHero() {
  const containerRef = useRef(null)
  const { scrollY } = useScroll()
  const rotate = useTransform(scrollY, [0, 500], [0, 360])

  return (
    <section className="relative min-h-screen bg-rez-navy pt-28 md:pt-52 flex sm:block items-center overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 h-full">
        <div className="grid grid-cols-1 lg:grid-cols-[50%_50%] gap-12 items-center h-full">
          {/* Left Column */}
          <FadeUp>
            <div>
              <motion.div
                className="text-rez-red font-inter font-medium text-xs uppercase tracking-widest mb-6"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                Our Expertise
              </motion.div>
              <h1 className="text-5xl md:text-7xl font-syne font-black leading-tight text-rez-white mb-6">
                <span className="block">What We</span>
                <span className="block text-rez-red">Build</span>
              </h1>
              <p className="text-rez-muted font-inter text-lg max-w-md leading-relaxed">
                Seven core services that cover every aspect of digital product creation. Pick one or combine many.
              </p>
            </div>
          </FadeUp>

          {/* Right Column - Rotating SVG */}
          <motion.div
            ref={containerRef}
            className="hidden lg:flex items-center justify-center h-full"
            style={{ rotate }}
          >
            <svg
              viewBox="0 0 300 300"
              className="w-full h-auto max-w-sm"
            >
              {/* Hexagonal Grid Pattern */}
              <defs>
                <pattern id="hexPattern" x="0" y="0" width="50" height="50" patternUnits="userSpaceOnUse">
                  <path
                    d="M 25 0 L 50 15 L 50 35 L 25 50 L 0 35 L 0 15 Z"
                    fill="none"
                    stroke="rgba(232, 56, 42, 0.2)"
                    strokeWidth="0.5"
                  />
                </pattern>
              </defs>
              <rect width="300" height="300" fill="url(#hexPattern)" />

              {/* Central Circle */}
              <motion.circle
                cx="150"
                cy="150"
                r="80"
                fill="rgba(232,56,42,0.1)"
              />
              <circle
                cx="150"
                cy="150"
                r="80"
                fill="none"
                stroke="rgba(232,56,42,0.3)"
                strokeWidth="2"
              />

              {/* Smaller orbiting circles */}
              <motion.circle
                cx="150"
                cy="60"
                r="15"
                fill="#E8382A"
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              />
            </svg>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
