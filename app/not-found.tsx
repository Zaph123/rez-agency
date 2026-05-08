'use client'

import { motion } from 'framer-motion'
import MagneticButton from '@/components/ui/MagneticButton'
import { ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <main className="min-h-[80vh] bg-rez-navy flex flex-col items-center justify-center relative overflow-hidden px-6 pt-20">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-rez-red/10 rounded-full blur-[120px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex flex-col items-center text-center max-w-2xl"
      >
        <motion.h1
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="text-[120px] md:text-[200px] font-syne font-bold leading-none text-transparent bg-clip-text bg-gradient-to-b from-rez-white to-rez-white/20 mb-4"
        >
          404
        </motion.h1>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <h2 className="text-2xl md:text-4xl font-syne font-semibold text-rez-white mb-6">
            Page Not Found
          </h2>
          <p className="text-rez-muted text-lg mb-10 max-w-md mx-auto">
            The page you are looking for doesn't exist or has been moved. Let's get you back to building the future.
          </p>

          <MagneticButton href="/" variant="primary" className="mx-auto group inline-flex items-center">
            <ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1 mr-2" />
            Back to Home
          </MagneticButton>
        </motion.div>
      </motion.div>
    </main>
  )
}
