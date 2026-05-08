'use client'

import { useMotionValue, useSpring, useInView } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

interface CountUpProps {
  target: number
  suffix?: string
  prefix?: string
  className?: string
}

export default function CountUp({ 
  target, 
  suffix = '', 
  prefix = '',
  className = 'text-rez-red font-syne font-bold'
}: CountUpProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-40px' })
  const motionValue = useMotionValue(0)
  const springValue = useSpring(motionValue, { stiffness: 80, damping: 20 })
  const [displayValue, setDisplayValue] = useState<string>(`${prefix}0${suffix}`)

  useEffect(() => {
    if (isInView) {
      motionValue.set(target)
    }
  }, [isInView, motionValue, target])

  useEffect(() => {
    const unsubscribe = springValue.on('change', (latest) => {
     setDisplayValue(`${prefix}${Math.round(latest)}${suffix}`)
    })
    return () => unsubscribe()
  }, [prefix, suffix, springValue])

  return (
    <span ref={ref} className={className}>
      {displayValue}
    </span>
  )
}
