'use client'

import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion'
import Link from 'next/link'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import MagneticButton from '../ui/MagneticButton'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Work', href: '/work' },
  { label: 'About', href: '/about' },
  { label: 'Process', href: '/process' },
  { label: 'Contact', href: '/contact' },
]

const mobileMenuVariants = {
  hidden: { height: 0, opacity: 0 },
  visible: {
    height: '100vh',
    opacity: 1,
    transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] as const }
  },
  exit: {
    height: 0,
    opacity: 0,
    transition: { duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] as const }
  }
}

const menuContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.15 }
  },
  exit: {
    opacity: 0,
    transition: { staggerChildren: 0.05, staggerDirection: -1 }
  }
}

const menuItemVariants = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { type: 'spring' as const, stiffness: 300, damping: 20 }
  },
  exit: {
    opacity: 0,
    x: -40,
    transition: { duration: 0.2 }
  }
}

const ctaVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { delay: navLinks.length * 0.08, duration: 0.4 }
  },
  exit: {
    opacity: 0,
    y: 10,
    transition: { duration: 0.2 }
  }
}

const desktopNavVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 }
  }
}

const desktopLinkVariants = {
  hidden: { opacity: 0, y: -12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring' as const, stiffness: 300, damping: 20 }
  }
}

export default function Navbar() {
  const pathname = usePathname()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { scrollY } = useScroll()

  console.log(pathname)
  useMotionValueEvent(scrollY, 'change', (latest) => {
    setIsScrolled(latest > 60)
  })

  return (
    <motion.nav
       className={`fixed top-0 left-0 right-0 z-50 ${isScrolled
        ? 'bg-rez-navy/92 backdrop-blur-[20px] border-b border-rez-border'
        : 'bg-transparent'
        }`}
    >
      <div className="max-w-7xl h-20 mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        >
          <Link href="/" className="flex items-center gap-2">
            <div className="font-syne font-bold text-2xl">
              <span className="text-rez-white">RE</span>
              <span className="text-rez-red">Z</span>
            </div>
          </Link>
        </motion.div>

        {/* Desktop Nav */}
        <motion.div
          className="hidden md:flex items-center gap-8"
          variants={desktopNavVariants}
          initial="hidden"
          animate="visible"
        >
          {navLinks.map((link) => {
            const isActive = pathname === link.href
            return (
            <motion.div
              key={link.href}
              variants={desktopLinkVariants}
              whileHover={{ y: -2 }}
              transition={{ type: 'spring', stiffness: 400, damping: 15 }}
            >
              <Link
                href={link.href}
                className={cn("relative group font-inter text-sm text-rez-muted hover:text-rez-white transition-colors duration-200",
                  isActive && "text-rez-red"
                )}
              >
                {link.label}
                <span className="absolute -bottom-0.5 left-0 h-[1.5px] w-0 bg-rez-red group-hover:w-full transition-all duration-300 ease-out" />
              </Link>
            </motion.div>
          )})}
        </motion.div>

        {/* Desktop CTA */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20, delay: 0.3 }}
          className="hidden md:block"
        >
          <Link
            href="/contact"
            className="px-6 py-2.5 bg-rez-red text-white rounded-lg font-inter font-medium text-sm hover:brightness-110 transition-all duration-200"
          >
            Get In Touch
          </Link>
        </motion.div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-rez-white cursor-pointer"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={isMobileMenuOpen ? 'close' : 'open'}
              initial={{ opacity: 0, rotate: -90 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: 90 }}
              transition={{ duration: 0.2 }}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </motion.div>
          </AnimatePresence>
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            variants={mobileMenuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="md:hidden bg-rez-navy border-b border-rez-border pt-4"
          >
            <motion.div
              variants={menuContainerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="px-6 py-4 space-y-4 flex flex-col items-center h-screen overflow-auto"
            >
              {navLinks.map((link) => (
                <motion.div key={link.href} variants={menuItemVariants}>
                  <MagneticButton variant='ghost' className='rounded-full!'>
                    <Link
                      href={link.href}
                      className="text-center text-rez-muted hover:text-rez-white font-inter text-3xl transition-colors duration-200"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {link.label}
                    </Link>
                  </MagneticButton>
                </motion.div>
              ))}

              <motion.div variants={ctaVariants}>
                <MagneticButton onClick={() => setIsMobileMenuOpen(false)} className='rounded-full! mt-4 text-lg!'>
                  Get In Touch
                </MagneticButton>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}