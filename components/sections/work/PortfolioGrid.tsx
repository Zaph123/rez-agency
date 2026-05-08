'use client'

import { motion } from 'framer-motion'
import { portfolio } from '@/data/portfolio'
import { useState } from 'react'

const categories = ['All', 'web-mobile-development', 'graphics-printing', 'web3-blockchain', 'game-development', 'video-production']

const categoryLabels: Record<string, string> = {
  'All': 'All',
  'web-mobile-development': 'Web & App',
  'ui-ux-design': 'Design',
  'graphics-printing': 'Branding',
  'web3-blockchain': 'Web3',
  'game-development': 'Games',
  'video-production': 'Motion',
  'social-media-management': 'Social',
}

export default function PortfolioGrid() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered = activeCategory === 'All'
    ? portfolio
    : portfolio.filter((item) => item.category === activeCategory)

  // Generate SVG shapes based on category
  const getShapeForCategory = (category: string) => {
    switch (category) {
      case 'web3-blockchain':
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full">
            <path
              d="M100 20 L170 60 L170 140 L100 180 L30 140 L30 60 Z"
              fill="rgba(232, 56, 42, 0.1)"
              stroke="rgba(232, 56, 42, 0.3)"
              strokeWidth="2"
            />
            <circle cx="100" cy="100" r="30" fill="rgba(232, 56, 42, 0.2)" />
          </svg>
        )
      case 'game-development':
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full">
            <rect x="30" y="40" width="70" height="70" rx="10" fill="rgba(232, 56, 42, 0.1)" stroke="rgba(232, 56, 42, 0.3)" strokeWidth="2" />
            <rect x="100" y="40" width="70" height="70" rx="10" fill="rgba(232, 56, 42, 0.1)" stroke="rgba(232, 56, 42, 0.3)" strokeWidth="2" />
            <rect x="30" y="110" width="70" height="70" rx="10" fill="rgba(232, 56, 42, 0.1)" stroke="rgba(232, 56, 42, 0.3)" strokeWidth="2" />
            <rect x="100" y="110" width="70" height="70" rx="10" fill="rgba(232, 56, 42, 0.1)" stroke="rgba(232, 56, 42, 0.3)" strokeWidth="2" />
          </svg>
        )
      case 'video-production':
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full">
            <path
              d="M50 60 L150 100 L50 140 Z"
              fill="rgba(232, 56, 42, 0.2)"
              stroke="rgba(232, 56, 42, 0.3)"
              strokeWidth="2"
            />
            <circle cx="100" cy="100" r="60" fill="none" stroke="rgba(232, 56, 42, 0.2)" strokeWidth="2" />
          </svg>
        )
      default:
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full">
            <defs>
              <pattern id="dots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                <circle cx="10" cy="10" r="2" fill="rgba(232, 56, 42, 0.2)" />
              </pattern>
            </defs>
            <rect width="200" height="200" fill="url(#dots)" />
            <circle cx="100" cy="100" r="50" fill="none" stroke="rgba(232, 56, 42, 0.3)" strokeWidth="2" />
          </svg>
        )
    }
  }

  return (
    <section className="w-full bg-rez-navy py-32">
      <div className="max-w-7xl mx-auto px-6">
        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap gap-4 mb-16 justify-start"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 font-syne font-semibold text-sm transition-all duration-200 ${
                activeCategory === cat
                  ? 'text-rez-red border-b-2 border-rez-red'
                  : 'text-rez-muted hover:text-rez-white'
              }`}
            >
              {categoryLabels[cat] || cat}
            </button>
          ))}
        </motion.div>

        {/* Bento Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]"
        >
          {filtered.map((project, i) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className={`relative overflow-hidden rounded-xl bg-rez-surface border border-rez-border group cursor-pointer ${
                i === 0 ? 'md:col-span-2 md:row-span-2' : ''
              }`}
            >
              {/* Background Shape */}
              <div className="absolute inset-0">
                {getShapeForCategory(project.category)}
              </div>

              {/* Overlay - appears on hover */}
              <motion.div
                initial={{ y: '100%' }}
                whileHover={{ y: '0%' }}
                transition={{ duration: 0.35 }}
                className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent flex flex-col justify-end p-6"
              >
                <h3 className="text-rez-white font-syne font-bold text-2xl mb-2">
                  {project.title}
                </h3>
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-block px-3 py-1 bg-rez-red text-white font-inter text-xs font-medium rounded-full">
                    {categoryLabels[project.category] || project.category}
                  </span>
                  <span className="text-rez-red text-sm font-syne font-semibold">
                    View →
                  </span>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
