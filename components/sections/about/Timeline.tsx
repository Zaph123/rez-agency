'use client'

import { motion } from 'framer-motion'
import SectionHeading from '@/components/ui/SectionHeading'
import FadeUp from '@/components/ui/FadeUp'

const milestones = [
  {
    year: '2018',
    event: 'REZ Technologies founded with a vision to revolutionize digital product creation.',
  },
  {
    year: '2019',
    event: 'Completed first 10 projects. Started working with Series A startups.',
  },
  {
    year: '2021',
    event: 'Expanded to 20+ team members. Launched Web3 and game development divisions.',
  },
  {
    year: '2023',
    event: 'Reached 50+ projects milestone. Established offices in two countries.',
  },
  {
    year: '2024',
    event: 'Launching innovative AI-powered design tools. Expanding to North America.',
  },
]

export default function Timeline() {
  return (
    <section className="w-full bg-rez-navy py-32">
      <div className="max-w-7xl mx-auto px-6">
        <FadeUp>
          <SectionHeading className="text-5xl font-syne font-bold text-rez-white mb-16 block text-center">
            Our Journey
          </SectionHeading>
        </FadeUp>

        {/* Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          {milestones.map((milestone, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.05, duration: 0.6 }}
              className="relative"
            >
              {/* Connecting Line */}
              {i < milestones.length - 1 && (
                <div className="hidden md:block absolute top-8 left-[60%] right-0 h-px bg-rez-border" />
              )}

              {/* Milestone */}
              <div className="flex flex-col">
                <div className="w-16 h-16 rounded-full bg-rez-red flex items-center justify-center text-rez-white font-syne font-bold text-xl mb-4">
                  {milestone.year.slice(2)}
                </div>
                <div className="p-4 bg-rez-surface border border-rez-border rounded-lg">
                  <h3 className="text-rez-white font-syne font-bold text-sm mb-2">
                    {milestone.year}
                  </h3>
                  <p className="text-rez-muted font-inter text-xs leading-relaxed">
                    {milestone.event}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
