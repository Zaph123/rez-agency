import Link from 'next/link'
import { Mail, Phone, MapPin, Instagram, Linkedin, Twitter } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = [
    { label: 'Services', href: '/services' },
    { label: 'Work', href: '/work' },
    { label: 'About', href: '/about' },
    { label: 'Process', href: '/process' },
    { label: 'Contact', href: '/contact' },
  ]

  const socialLinks = [
    { icon: Instagram, href: '#' },
    { icon: Linkedin, href: '#' },
    { icon: Twitter, href: '#' },
  ]

  return (
    <footer className="border-t border-rez-border bg-rez-navy">
      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="font-syne font-bold text-2xl mb-4">
              <span className="text-rez-white">RE</span>
              <span className="text-rez-red">Z</span>
            </div>
            <p className="text-rez-muted font-inter text-sm leading-relaxed">
              Building digital experiences that inspire and deliver.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-syne font-semibold text-rez-white mb-4">Navigate</h3>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-rez-muted font-inter text-sm hover:text-rez-white transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-syne font-semibold text-rez-white mb-4">Contact</h3>
            <div className="space-y-3">
              <a
                href="mailto:graphicglitchfx@gmail.com"
                className="flex items-center gap-2 text-rez-muted font-inter text-sm hover:text-rez-red transition-colors duration-200"
              >
                <Mail className="w-4 h-4" />
               graphicglitchfx@gmail.com
              </a>
              <a
                href="tel:+234000000000"
                className="flex items-center gap-2 text-rez-muted font-inter text-sm hover:text-rez-red transition-colors duration-200"
              >
                <Phone className="w-4 h-4" />
                +234 813 691 3601
              </a>
              <div className="flex items-center gap-2 text-rez-muted font-inter text-sm">
                <MapPin className="w-4 h-4" />
                Abuja, Nigeria
              </div>
            </div>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-syne font-semibold text-rez-white mb-4">Follow</h3>
            <div className="flex gap-3">
              {socialLinks.map((link, i) => {
                const Icon = link.icon
                return (
                  <a
                    key={i}
                    href={link.href}
                    className="w-10 h-10 rounded-lg bg-rez-surface flex items-center justify-center text-rez-muted hover:text-rez-red hover:bg-rez-red-dim transition-all duration-200"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                )
              })}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-rez-border mb-8" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between text-rez-muted font-inter text-sm">
          <p>&copy; {currentYear} REZ Technologies. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-rez-white transition-colors duration-200">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-rez-white transition-colors duration-200">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
