'use client'

import { motion } from 'framer-motion'
import SectionHeading from '@/components/ui/SectionHeading'
import FadeUp from '@/components/ui/FadeUp'
import { team } from '@/data/team'
import { Linkedin, Twitter } from 'lucide-react'

export default function Team() {
  return (
    <section className="w-full bg-rez-surface py-32">
      <div className="max-w-7xl mx-auto px-6">
        <FadeUp>
          <SectionHeading className="text-5xl font-syne font-bold text-rez-white mb-16 block text-center">
            The People Behind REZ
          </SectionHeading>
        </FadeUp>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, i) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.05, duration: 0.6 }}
              className="text-center"
            >
              {/* Avatar */}
              <motion.div
                className="w-32 h-32 mx-auto mb-6 rounded-full bg-rez-red-dim flex items-center justify-center"
                whileHover={{ scale: 1.05 }}
              >
                <span className="text-rez-red font-syne font-black text-4xl">
                  {member.initials}
                </span>
              </motion.div>

              {/* Info */}
              <h3 className="text-rez-white font-syne font-bold text-lg mb-1">
                {member.name}
              </h3>
              <p className="text-rez-muted font-inter text-sm mb-4">{member.role}</p>

              {/* Social Links */}
              <div className="flex justify-center gap-3">
                {member.social.linkedin && (
                  <a
                    href={member.social.linkedin}
                    className="text-rez-muted hover:text-rez-red transition-colors duration-200"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                )}
                {member.social.twitter && (
                  <a
                    href={member.social.twitter}
                    className="text-rez-muted hover:text-rez-red transition-colors duration-200"
                  >
                    <Twitter className="w-5 h-5" />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
