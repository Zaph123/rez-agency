'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

interface SectionHeadingProps {
  children: React.ReactNode;
  bgNumber?: string;
  align?: 'left' | 'center' | 'right';
  className?: string;
  withUnderline?: boolean;
}

export default function SectionHeading({
  children,
  className = '',
  align = 'left',
  bgNumber,
  withUnderline = true
}: SectionHeadingProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  // Split heading into words for reveal animation
  const words = typeof children === 'string' ? children.split(' ') : [children]

  return (
    <motion.div
      ref={ref}
      className={`relative inline-block ${align === "center" ? "text-center" : align === "right" ? "text-right" : ""} ${className}`}
    >
      {bgNumber && (
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.06 }}
          viewport={{ once: true }}
          className="absolute text-9xl md:text-[12rem] font-syne font-black leading-px text-rez-white pointer-events-none z-10 top-10 -left-5 opacity-[0.06]"
        >
          {bgNumber}
        </motion.div>)}
      <h2 className="flex flex-wrap gap-x-2 gap-y-2 text-5xl font-syne font-bold text-rez-white">
        {words.map((word, i) => (
          <motion.span
            key={i}
            initial={{ y: '100%' }}
            animate={isInView ? { y: '0%' } : { y: '100%' }}
            transition={{
              duration: 0.7,
              delay: i * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="inline-block overflow-hidden"
          >
            {word}
          </motion.span>
        ))}
      </h2>

      {/* Red underline */}
      {withUnderline && (
        <motion.div
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{
            duration: 0.8,
            delay: 0.3,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{ transformOrigin: 'left' }}
          className="h-1 bg-rez-red w-16 mt-12"
        />
      )}
    </motion.div>
  )
}
