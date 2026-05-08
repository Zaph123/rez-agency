'use client'

import { motion } from 'framer-motion'
import { useMotionValue, useSpring } from 'framer-motion'
import { useRef } from 'react'

type Variant = 'primary' | 'outline' | 'ghost' | 'white'

interface MagneticButtonProps {
  children: React.ReactNode
  onClick?: () => void
  href?: string
  variant?: Variant
  className?: string
}

const baseStyles =
  "relative inline-flex cursor-pointer items-center gap-2 px-7 py-3.5 rounded-lg font-syne font-medium text-base transition-[background,color,border] duration-200"

const variants: Record<Variant, string> = {
  primary:
    "bg-rez-red text-white hover:brightness-110 active:scale-[0.98] shadow-[0_0_24px_rgba(232,56,42,0.0)] hover:shadow-[0_0_32px_rgba(232,56,42,0.35)]",
  ghost:
    "text-rez-white hover:text-rez-red",
  outline:
  'border border-rez-border text-rez-white hover:border-rez-red hover:text-rez-red',
  white:
    "bg-white text-rez-red hover:bg-rez-white",
}

export default function MagneticButton({
  children,
  onClick,
  href,
  variant = 'primary',
  className = '',
}: MagneticButtonProps) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const xSpring = useSpring(x, { stiffness: 200, damping: 20 })
  const ySpring = useSpring(y, { stiffness: 200, damping: 20 })

  const ref = useRef<HTMLButtonElement>(null)

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return

    const rect = ref.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2

    const offsetX = (e.clientX - centerX) * 0.25
    const offsetY = (e.clientY - centerY) * 0.25

    x.set(Math.max(-8, Math.min(8, offsetX)))
    y.set(Math.max(-8, Math.min(8, offsetY)))
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  const content = (
    <motion.button
      ref={ref}
      style={{ x: xSpring, y: ySpring }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.2 }}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      onClick={onClick}
    >
      {children}
    </motion.button>
  )

  if (href) {
    return (
      <a href={href} className="inline-block">
        {content}
      </a>
    )
  }

  return content
}

