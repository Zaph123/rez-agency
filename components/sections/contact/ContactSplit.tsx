'use client'

import { motion } from 'framer-motion'
import { services } from '@/data/services'
import FadeUp from '@/components/ui/FadeUp'
import { Mail, Phone, MapPin, Instagram, Linkedin, Twitter, CheckCircle2 } from 'lucide-react'
import { useState } from 'react'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().optional(),
  services: z.array(z.string()).min(1, "Select at least one service"),
  budget: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters"),
})

export default function ContactSplit() {
  const [submitted, setSubmitted] = useState(false)

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      services: [],
      budget: '',
      message: '',
    },
  })

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    // Log form data instead of sending
    console.log('Form submitted:', values)
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      form.reset()
    }, 5000)
  }

  return (
    <section className="w-full bg-rez-navy py-10 sm:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[60%_40%] gap-16">
          {/* Left Column - Form */}
          <FadeUp>
            <div>
              <h2 className="text-4xl font-syne font-bold text-rez-white mb-8">
                Tell Us About Your Project
              </h2>

              {!submitted ? (
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    {/* Name */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.05 }}
                    >
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-rez-white font-inter text-sm font-medium">
                              Name *
                            </FormLabel>
                            <FormControl>
                              <Input
                                placeholder="Your name"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage className="text-rez-red text-xs" />
                          </FormItem>
                        )}
                      />
                    </motion.div>

                    {/* Email */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1 }}
                    >
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-rez-white font-inter text-sm font-medium">
                              Email *
                            </FormLabel>
                            <FormControl>
                              <Input
                                type="email"
                                placeholder="your@email.com"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage className="text-rez-red text-xs" />
                          </FormItem>
                        )}
                      />
                    </motion.div>

                    {/* Phone */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.15 }}
                    >
                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-rez-white font-inter text-sm font-medium">
                              Phone
                            </FormLabel>
                            <FormControl>
                              <Input
                                type="tel"
                                placeholder="+234 000 000 0000"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage className="text-rez-red text-xs" />
                          </FormItem>
                        )}
                      />
                    </motion.div>

                    {/* Services */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 }}
                    >
                      <FormField
                        control={form.control}
                        name="services"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-rez-white font-inter text-sm font-medium">
                              Which service do you need?
                            </FormLabel>
                            <FormControl>
                              <div className="flex flex-wrap gap-2 mt-2">
                                {services.map((service) => (
                                  <motion.button
                                    key={service.slug}
                                    type="button"
                                    whileTap={{ scale: 0.95 }}
                                    whileHover={{ scale: 1.05 }}
                                    onClick={() => {
                                      // Toggle service selection
                                      // Remove from array if selected
                                      // Add to array if not selected
                                      const updated = field.value.includes(service.slug)
                                        ? field.value.filter((s) => s !== service.slug)
                                        : [...field.value, service.slug]
                                      field.onChange(updated)
                                    }}
                                    className={`px-4 py-2 cursor-pointer rounded-full font-inter text-xs font-medium transition-all duration-200 ${
                                      field.value.includes(service.slug)
                                        ? 'bg-rez-red-dim border-rez-red text-rez-red'
                                        : 'border border-rez-border text-rez-muted hover:border-rez-red hover:text-rez-red'
                                    }`}
                                  >
                                    {service.name}
                                  </motion.button>
                                ))}
                              </div>
                            </FormControl>
                            <FormMessage className="text-rez-red text-xs" />
                          </FormItem>
                        )}
                      />
                    </motion.div>

                    {/* Budget */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.25 }}
                    >
                      <FormField
                        control={form.control}
                        name="budget"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-rez-white font-inter text-sm font-medium">
                              Budget
                            </FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger className="w-full px-4 py-3 h-auto bg-rez-surface border border-rez-border rounded-lg text-rez-white focus:border-rez-red focus:outline-none transition-colors duration-200">
                                  <SelectValue placeholder="Select budget range" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="under-1k">Under $1,000</SelectItem>
                                <SelectItem value="1k-5k">$1,000 - $5,000</SelectItem>
                                <SelectItem value="5k-20k">$5,000 - $20,000</SelectItem>
                                <SelectItem value="20k-plus">$20,000+</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage className="text-rez-red text-xs" />
                          </FormItem>
                        )}
                      />
                    </motion.div>

                    {/* Message */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 }}
                    >
                      <FormField
                        control={form.control}
                        name="message"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-rez-white font-inter text-sm font-medium">
                              Message *
                            </FormLabel>
                            <FormControl>
                              <Textarea
                                rows={5}
                                placeholder="Tell us more about your project..."
                                {...field}
                              />
                            </FormControl>
                            <FormMessage className="text-rez-red text-xs" />
                          </FormItem>
                        )}
                      />
                    </motion.div>

                    {/* Submit Button */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.35 }}
                    >
                      <button
                        type="submit"
                        className="w-full px-7 py-3.5 bg-rez-red text-white rounded-lg font-syne font-medium text-base hover:brightness-110 transition-all duration-200"
                      >
                        Send Message →
                      </button>
                    </motion.div>
                  </form>
                </Form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-6 bg-rez-surface border border-rez-red/40 rounded-lg flex items-center gap-4"
                >
                  <CheckCircle2 className="w-6 h-6 text-rez-red shrink-0" />
                  <div>
                    <p className="text-rez-red font-syne font-bold">Message received!</p>
                    <p className="text-rez-muted font-inter text-sm">
                      We&apos;ll respond within 24 hours.
                    </p>
                  </div>
                </motion.div>
              )}
            </div>
          </FadeUp>

          {/* Right Column - Info */}
          <FadeUp delay={0.1}>
            <div className="space-y-8">
              {/* Get In Touch */}
              <div>
                <h3 className="text-2xl font-syne font-bold text-rez-white mb-6">
                  Get In Touch
                </h3>
                <div className="space-y-4">
                  <a
                    href="mailto:hello@reztechnologies.com"
                    className="flex items-center gap-3 text-rez-muted hover:text-rez-red transition-colors duration-200 group"
                  >
                    <Mail className="w-5 h-5 group-hover:text-rez-red" />
                    <span className="font-inter text-sm">hello@reztechnologies.com</span>
                  </a>
                  <a
                    href="tel:+234000000000"
                    className="flex items-center gap-3 text-rez-muted hover:text-rez-red transition-colors duration-200 group"
                  >
                    <Phone className="w-5 h-5 group-hover:text-rez-red" />
                    <span className="font-inter text-sm">+234 000 000 0000</span>
                  </a>
                  <div className="flex items-center gap-3 text-rez-muted">
                    <MapPin className="w-5 h-5" />
                    <span className="font-inter text-sm">Lagos, Nigeria (Remote-Friendly)</span>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div>
                <h3 className="text-2xl font-syne font-bold text-rez-white mb-4">
                  Follow Our Work
                </h3>
                <div className="flex gap-3">
                  {[
                    { icon: Instagram, href: '#' },
                    { icon: Linkedin, href: '#' },
                    { icon: Twitter, href: '#' },
                  ].map((link, i) => {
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

              {/* Trust Badge */}
              <div className="p-4 w-fit flex items-center border border-rez-border rounded-xl gap-3">
                <CheckCircle2 className="w-5 h-5 text-rez-red shrink-0 mt-0.5" />
                <p className="text-rez-muted font-inter text-xs">
                  We typically respond within 24 business hours
                </p>
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}
