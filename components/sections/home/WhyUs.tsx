'use client'

import { motion } from 'framer-motion'
import CountUp from '@/components/ui/CountUp'
import FadeUp from '@/components/ui/FadeUp'
import SectionHeading from '@/components/ui/SectionHeading'

export default function WhyUs() {
  const stats = [
    { number: 50, label: 'Projects' },
    { number: 7, label: 'Services' },
    { number: 5, suffix: '+', label: 'Industries' },
  ]

  const points = [
    {
      title: 'Full-Cycle Delivery',
      description:
        'From concept to launch, we handle design, development, testing, and deployment.',
    },
    {
      title: 'Future-Ready Tech',
      description:
        'We build with cutting-edge technologies and scalable architectures.',
    },
    {
      title: 'Results-Driven Design',
      description:
        'Every decision backed by data, user research, and strategic thinking.',
    },
  ]

  return (
    <section className="w-full bg-rez-surface py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[45%_55%] gap-16 items-center">
          {/* Left Column - Stats */}
          <FadeUp>
            <div className="space-y-12">
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ delay: i * 0.1, duration: 0.6 }}
                >
                  <div className="text-rez-red font-syne font-black text-6xl mb-2">
                    <CountUp target={stat.number} suffix={stat.suffix} />
                  </div>
                  <p className="text-rez-muted font-inter text-base">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </FadeUp>

          {/* Right Column - Content */}
          <FadeUp delay={0.1}>
            <div>
              <SectionHeading bgNumber='03' className="mb-8">
                Why Clients Choose REZ
              </SectionHeading>

              <div className="space-y-6">
                {points.map((point, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ delay: i * 0.1, duration: 0.6 }}
                    className="flex gap-4"
                  >
                    <div className="w-1 bg-rez-red rounded-full shrink-0" />
                    <div className="pl-4">
                      <h3 className="text-rez-white font-syne font-bold text-lg mb-2">
                        {point.title}
                      </h3>
                      <p className="text-rez-muted font-inter text-sm leading-relaxed">
                        {point.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}
