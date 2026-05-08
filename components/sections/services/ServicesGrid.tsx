'use client'

import { motion } from 'framer-motion'
import { services } from '@/data/services'
import { icons } from 'lucide-react'
import Link from 'next/link'

export default function ServicesGrid() {
  return (
    <section className="w-full bg-rez-navy py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {services.map((service, i) => {
            const IconComponent = icons[service.icon as keyof typeof icons]

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: i * 0.05 }}
                className="perspective-distant group h-96"
              >
                {/* Flip Container */}
                <motion.div
                  className="relative h-full w-full group-hover:rotate-y-180 transition-transform duration-600 ease-in-out"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  {/* FRONT */}
                  <div
                    className="absolute flex h-full w-full flex-col justify-between rounded-xl border border-rez-border bg-rez-surface p-8"
                    style={{ backfaceVisibility: 'hidden' }}
                  >
                    <div>
                      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-lg bg-rez-red-dim">
                        {IconComponent && (
                          <IconComponent
                            className="h-8 w-8 text-rez-red"
                            strokeWidth={1.5}
                          />
                        )}
                      </div>

                      <h3 className="mb-3 font-syne text-2xl font-bold text-rez-white">
                        {service.name}
                      </h3>

                      <p className="font-inter text-sm leading-relaxed text-rez-muted">
                        {service.shortDescription}
                      </p>
                    </div>

                    <p className="font-inter text-xs font-medium text-rez-red">
                      Hover to explore →
                    </p>
                  </div>

                  {/* BACK */}
                  <div
                    className="absolute flex h-full w-full flex-col justify-between rounded-xl border border-rez-red/40 bg-rez-surface2 p-8"
                    style={{
                      backfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg)',
                    }}
                  >
                    <div>
                      <h3 className="mb-4 font-syne text-xl font-bold text-rez-white">
                        What&apos;s Included
                      </h3>

                      <ul className="space-y-2">
                        {service.features.slice(0, 4).map((feature, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 font-inter text-sm text-rez-muted"
                          >
                            <span className="mt-1 text-rez-red">•</span>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-2 font-syne font-semibold text-rez-red transition-[gap] duration-200 hover:gap-3"
                    >
                      <span>Get Started</span>
                      <span>→</span>
                    </Link>
                  </div>
                </motion.div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}