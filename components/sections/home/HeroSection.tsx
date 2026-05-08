'use client'

import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import { useEffect, useState, useRef } from 'react'
import MagneticButton from '@/components/ui/MagneticButton'
import CountUp from '@/components/ui/CountUp'

const cyclingWords = ['Faster.', 'Smarter.', 'Better.', 'Bolder.']

export default function HeroSection() {
  const [currentWordIndex, setCurrentWordIndex] = useState(0)
  const containerRef = useRef(null)
  // const { scrollY } = useScroll()
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end start"] });
  const meshY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  // const meshY = useTransform(scrollY, [0, 500], [0, -150])

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWordIndex((prev) => (prev + 1) % cyclingWords.length)
    }, 2500)
    return () => clearInterval(interval)
  }, [])

  return (
    <section ref={containerRef} className="relative min-h-screen bg-rez-navy pt-28 md:pt-36 overflow-hidden">
      {/* Main Content Grid */}
      <div className="max-w-7xl mx-auto px-6 h-full">
        <div className="grid grid-cols-1 lg:grid-cols-[60%_40%] gap-12 items-center min-h-[calc(100vh-96px)]">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-rez-red font-inter font-medium text-xs uppercase tracking-widest mb-6"
            >
              Full-Service Tech Agency
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              className="font-syne font-black text-3xl md:text-7xl leading-tight mb-8 text-balance"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
            >
              <motion.span
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="block text-rez-white"
              >
                We Build Digital
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="block text-rez-white"
              >
                Experiences
              </motion.span>
              
              {/* Animated Word */}
              <div className="inline-block">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={currentWordIndex}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -40 }}
                    transition={{ duration: 0.4 }}
                    className="block text-rez-red"
                  >
                    {cyclingWords[currentWordIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.h1>

            {/* Subtext */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-rez-muted font-inter text-lg leading-relaxed mb-8 max-w-xl"
            >
              REZ Technologies is a full-service creative and technology agency helping startups, brands, and enterprises turn ideas into scalable digital products.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <MagneticButton href="/work">
                See Our Work →
              </MagneticButton>
              <MagneticButton variant="ghost" href="/contact">
                Let&apos;s Talk
              </MagneticButton>
            </motion.div>
          </motion.div>

          {/* Right Column - Abstract SVG */}
          <motion.div
            
            className="hidden lg:flex items-center justify-center relative h-full min-h-[600px]"
            style={{ y: meshY }}
          >
            <svg
              viewBox="0 0 400 400"
              className="w-full h-auto max-w-md"
            >
              {/* Animated Grid Background */}
              <defs>
                <pattern id="dots" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                  <circle cx="20" cy="20" r="1.5" fill="rgba(255,255,255,0.08)" />
                </pattern>
              </defs>
              <rect width="400" height="400" fill="url(#dots)" />

              {/* Animated Glowing Circles */}
              <motion.circle
                cx="100"
                cy="100"
                r="60"
                fill="rgba(232,56,42,0.1)"
                animate={{ y: [0, 12, -12, 0] }}
                transition={{ duration: 4, ease: 'easeInOut', repeat: Infinity }}
              />
              <motion.circle
                cx="300"
                cy="150"
                r="80"
                fill="rgba(232,56,42,0.08)"
                animate={{ y: [-12, 0, 12, 0] }}
                transition={{ duration: 4, ease: 'easeInOut', repeat: Infinity, delay: 0.5 }}
              />
              <motion.circle
                cx="200"
                cy="300"
                r="50"
                fill="rgba(232,56,42,0.06)"
                animate={{ y: [12, -12, 0, 12] }}
                transition={{ duration: 4, ease: 'easeInOut', repeat: Infinity, delay: 1 }}
              />

              {/* REZ Logo Mark */}
              <g transform="translate(200, 200)">
                <text
                  x="0"
                  y="0"
                  textAnchor="middle"
                  dominantBaseline="middle"
                  className="font-syne font-black text-3xl"
                  fill="#F0F0F0"
                  fontSize="80"
                >
                  RE
                </text>
                <text
                  x="50"
                  y="0"
                  textAnchor="middle"
                  dominantBaseline="middle"
                  className="font-syne font-black text-3xl"
                  fill="#E8382A"
                  fontSize="80"
                >
                  Z
                </text>
              </g>
            </svg>
          </motion.div>
        </div>
      </div>

      {/* Bottom Stat Bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="border-t border-rez-border mt-16"
      >
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
            <div className="flex flex-col">
              <div className="font-syne font-bold text-4xl md:text-5xl text-rez-white mb-2">
                <CountUp target={50} suffix="+" />
              </div>
              <p className="text-rez-muted font-inter text-sm">Projects Delivered</p>
            </div>
            <div className="flex flex-col md:border-l border-rez-border md:pl-4">
              <div className="font-syne font-bold text-4xl md:text-5xl text-rez-white mb-2">
                <CountUp target={7} />
              </div>
              <p className="text-rez-muted font-inter text-sm">Services</p>
            </div>
            <div className="flex flex-col col-span-2 md:col-span-1 md:border-l border-rez-border md:pl-4">
              <div className="font-syne font-bold text-4xl md:text-5xl text-rez-white mb-2">
                <CountUp target={100} suffix="%" />
              </div>
              <p className="text-rez-muted font-inter text-sm">Client Satisfaction</p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
