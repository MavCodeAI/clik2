'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react'
import { fadeInUp, staggerContainer } from '@/lib/utils'
import { cn } from '@/lib/utils'

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100, 'Name must be less than 100 characters'),
  email: z.string().email('Please enter a valid email address'),
  company: z.string().optional(),
  projectType: z.enum(['web', 'design', 'branding', 'motion', 'other']),
  budget: z.enum(['under-10k', '10k-25k', '25k-50k', '50k-100k', 'over-100k', 'discuss']),
  timeline: z.enum(['asap', '1-3-months', '3-6-months', '6-12-months', 'flexible']),
  message: z.string().min(10, 'Message must be at least 10 characters').max(2000, 'Message must be less than 2000 characters'),
  newsletter: z.boolean(),
})

type ContactFormData = z.infer<typeof contactSchema>

const projectTypes = [
  { value: 'web', label: 'Web Development' },
  { value: 'design', label: 'UI/UX Design' },
  { value: 'branding', label: 'Branding & Identity' },
  { value: 'motion', label: 'Motion Graphics' },
  { value: 'other', label: 'Other' },
]

const budgets = [
  { value: 'under-10k', label: 'Under $10,000' },
  { value: '10k-25k', label: '$10,000 - $25,000' },
  { value: '25k-50k', label: '$25,000 - $50,000' },
  { value: '50k-100k', label: '$50,000 - $100,000' },
  { value: 'over-100k', label: 'Over $100,000' },
  { value: 'discuss', label: 'Let\'s discuss' },
]

const timelines = [
  { value: 'asap', label: 'ASAP' },
  { value: '1-3-months', label: '1-3 months' },
  { value: '3-6-months', label: '3-6 months' },
  { value: '6-12-months', label: '6-12 months' },
  { value: 'flexible', label: 'Flexible' },
]

export default function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    mode: 'onChange',
    defaultValues: {
      newsletter: false,
    },
  })

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true)
    setSubmitStatus('idle')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })

      if (response.ok) {
        setSubmitStatus('success')
        reset()
      } else {
        setSubmitStatus('error')
      }
    } catch (error) {
      console.error('Error submitting form:', error)
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="section-padding bg-neutral-950" aria-labelledby="contact-heading">
      <div className="container-clikxo">
        {/* Section Header */}
        <motion.div
          className="text-center space-y-md mb-xxl"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeInUp}
        >
          <h2 id="contact-heading" className="text-h1 text-neutral-200">
            Let's <span className="text-primary-500">Create</span> Together
          </h2>
          <p className="text-body max-w-2xl mx-auto">
            Ready to bring your vision to life? We'd love to hear about your project and explore how we can help you achieve your goals.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-xxl max-w-6xl mx-auto">
          {/* Contact Form */}
          <motion.div
            className="space-y-lg"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.3 }}
            variants={staggerContainer}
          >
            <div>
              <h3 className="text-h2 text-neutral-200 mb-md">Start Your Project</h3>
              <p className="text-body">
                Fill out the form below and we'll get back to you within 24 hours
                to discuss your project in detail.
              </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-lg" noValidate>
              {/* Name and Email Row */}
              <div className="grid md:grid-cols-2 gap-lg">
                <div className="space-y-2">
                  <label htmlFor="name" className="block text-sm font-medium text-neutral-200">
                    Name *
                  </label>
                  <input
                    {...register('name')}
                    type="text"
                    id="name"
                    className={cn(
                      "input-field",
                      errors.name && "border-red-500 focus:border-red-500 focus:shadow-glow-error"
                    )}
                    placeholder="Your full name"
                    aria-describedby={errors.name ? "name-error" : undefined}
                    aria-invalid={!!errors.name}
                  />
                  {errors.name && (
                    <p id="name-error" className="text-sm text-red-400 flex items-center space-x-1" role="alert">
                      <AlertCircle className="w-4 h-4" />
                      <span>{errors.name.message}</span>
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <label htmlFor="email" className="block text-sm font-medium text-neutral-200">
                    Email *
                  </label>
                  <input
                    {...register('email')}
                    type="email"
                    id="email"
                    className={cn(
                      "input-field",
                      errors.email && "border-red-500 focus:border-red-500 focus:shadow-glow-error"
                    )}
                    placeholder="your@email.com"
                    aria-describedby={errors.email ? "email-error" : undefined}
                    aria-invalid={!!errors.email}
                  />
                  {errors.email && (
                    <p id="email-error" className="text-sm text-red-400 flex items-center space-x-1" role="alert">
                      <AlertCircle className="w-4 h-4" />
                      <span>{errors.email.message}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Company */}
              <div className="space-y-2">
                <label htmlFor="company" className="block text-sm font-medium text-neutral-200">
                  Company (Optional)
                </label>
                <input
                  {...register('company')}
                  type="text"
                  id="company"
                  className="input-field"
                  placeholder="Your company name"
                />
              </div>

              {/* Project Type and Budget Row */}
              <div className="grid md:grid-cols-2 gap-lg">
                <div className="space-y-2">
                  <label htmlFor="projectType" className="block text-sm font-medium text-neutral-200">
                    Project Type *
                  </label>
                  <select
                    {...register('projectType')}
                    id="projectType"
                    className={cn(
                      "input-field",
                      errors.projectType && "border-red-500 focus:border-red-500 focus:shadow-glow-error"
                    )}
                    aria-describedby={errors.projectType ? "projectType-error" : undefined}
                    aria-invalid={!!errors.projectType}
                  >
                    <option value="">Select project type</option>
                    {projectTypes.map((type) => (
                      <option key={type.value} value={type.value}>
                        {type.label}
                      </option>
                    ))}
                  </select>
                  {errors.projectType && (
                    <p id="projectType-error" className="text-sm text-red-400 flex items-center space-x-1" role="alert">
                      <AlertCircle className="w-4 h-4" />
                      <span>Please select a project type</span>
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <label htmlFor="budget" className="block text-sm font-medium text-neutral-200">
                    Budget Range *
                  </label>
                  <select
                    {...register('budget')}
                    id="budget"
                    className={cn(
                      "input-field",
                      errors.budget && "border-red-500 focus:border-red-500 focus:shadow-glow-error"
                    )}
                    aria-describedby={errors.budget ? "budget-error" : undefined}
                    aria-invalid={!!errors.budget}
                  >
                    <option value="">Select budget range</option>
                    {budgets.map((budget) => (
                      <option key={budget.value} value={budget.value}>
                        {budget.label}
                      </option>
                    ))}
                  </select>
                  {errors.budget && (
                    <p id="budget-error" className="text-sm text-red-400 flex items-center space-x-1" role="alert">
                      <AlertCircle className="w-4 h-4" />
                      <span>Please select a budget range</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Timeline */}
              <div className="space-y-2">
                <label htmlFor="timeline" className="block text-sm font-medium text-neutral-200">
                  Timeline *
                </label>
                <select
                  {...register('timeline')}
                  id="timeline"
                  className={cn(
                    "input-field",
                    errors.timeline && "border-red-500 focus:border-red-500 focus:shadow-glow-error"
                  )}
                  aria-describedby={errors.timeline ? "timeline-error" : undefined}
                  aria-invalid={!!errors.timeline}
                >
                  <option value="">Select timeline</option>
                  {timelines.map((timeline) => (
                    <option key={timeline.value} value={timeline.value}>
                      {timeline.label}
                    </option>
                  ))}
                </select>
                {errors.timeline && (
                  <p id="timeline-error" className="text-sm text-red-400 flex items-center space-x-1" role="alert">
                    <AlertCircle className="w-4 h-4" />
                    <span>Please select a timeline</span>
                  </p>
                )}
              </div>

              {/* Message */}
              <div className="space-y-2">
                <label htmlFor="message" className="block text-sm font-medium text-neutral-200">
                  Project Details *
                </label>
                <textarea
                  {...register('message')}
                  id="message"
                  rows={6}
                  className={cn(
                    "input-field resize-none",
                    errors.message && "border-red-500 focus:border-red-500 focus:shadow-glow-error"
                  )}
                  placeholder="Tell us about your project, goals, and any specific requirements..."
                  aria-describedby={errors.message ? "message-error" : undefined}
                  aria-invalid={!!errors.message}
                />
                {errors.message && (
                  <p id="message-error" className="text-sm text-red-400 flex items-center space-x-1" role="alert">
                    <AlertCircle className="w-4 h-4" />
                    <span>{errors.message.message}</span>
                  </p>
                )}
              </div>

              {/* Newsletter Signup */}
              <div className="flex items-center space-x-3">
                <input
                  {...register('newsletter')}
                  type="checkbox"
                  id="newsletter"
                  className="w-4 h-4 text-primary-500 bg-neutral-800 border-neutral-100 rounded focus:ring-primary-500 focus:ring-2"
                />
                <label htmlFor="newsletter" className="text-sm text-neutral-400">
                  Subscribe to our newsletter for design insights and project updates
                </label>
              </div>

              {/* Submit Button */}
              <div className="pt-md">
                <button
                  type="submit"
                  disabled={isSubmitting || !isValid}
                  className={cn(
                    "btn-primary w-full flex items-center justify-center space-x-2",
                    (isSubmitting || !isValid) && "opacity-50 cursor-not-allowed"
                  )}
                  aria-describedby={submitStatus === 'success' ? "success-message" : submitStatus === 'error' ? "error-message" : undefined}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : submitStatus === 'success' ? (
                    <>
                      <CheckCircle className="w-4 h-4" />
                      <span>Message Sent!</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </div>

              {/* Status Messages */}
              {submitStatus === 'success' && (
                <div id="success-message" className="p-4 bg-green-900/20 border border-green-500/20 rounded-sm" role="alert">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <p className="text-green-400">
                      Thank you for your message! We'll get back to you within 24 hours.
                    </p>
                  </div>
                </div>
              )}

              {submitStatus === 'error' && (
                <div id="error-message" className="p-4 bg-red-900/20 border border-red-500/20 rounded-sm" role="alert">
                <div className="flex items-center space-x-2">
                  <AlertCircle className="w-5 h-5 text-red-400" />
                  <p className="text-red-400">
                    Sorry, there was an error sending your message. Please try again or contact us directly.
                  </p>
                </div>
              </div>
              )}
            </form>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            className="space-y-lg"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.3 }}
            variants={staggerContainer}
          >
            <div>
              <h3 className="text-h2 text-neutral-200 mb-md">Get in Touch</h3>
              <p className="text-body">
                Prefer to chat directly? We're always available to discuss your project
                and answer any questions you might have.
              </p>
            </div>

            {/* Contact Methods */}
            <div className="space-y-lg">
              <motion.div
                className="flex items-center space-x-4 p-md bg-neutral-800 rounded-md"
                variants={fadeInUp}
              >
                <div className="w-12 h-12 bg-primary-500/10 rounded-md flex items-center justify-center">
                  <Mail className="w-6 h-6 text-primary-500" aria-hidden="true" />
                </div>
                <div>
                  <h4 className="text-lg font-medium text-neutral-200">Email Us</h4>
                  <p className="text-body">hello@clikxo.com</p>
                  <p className="text-sm text-neutral-400">We typically respond within 24 hours</p>
                </div>
              </motion.div>

              <motion.div
                className="flex items-center space-x-4 p-md bg-neutral-800 rounded-md"
                variants={fadeInUp}
              >
                <div className="w-12 h-12 bg-primary-500/10 rounded-md flex items-center justify-center">
                  <Phone className="w-6 h-6 text-primary-500" aria-hidden="true" />
                </div>
                <div>
                  <h4 className="text-lg font-medium text-neutral-200">Call Us</h4>
                  <p className="text-body">+1 (555) 123-4567</p>
                  <p className="text-sm text-neutral-400">Mon-Fri, 9AM-6PM EST</p>
                </div>
              </motion.div>

              <motion.div
                className="flex items-center space-x-4 p-md bg-neutral-800 rounded-md"
                variants={fadeInUp}
              >
                <div className="w-12 h-12 bg-primary-500/10 rounded-md flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-primary-500" aria-hidden="true" />
                </div>
                <div>
                  <h4 className="text-lg font-medium text-neutral-200">Visit Us</h4>
                  <p className="text-body">Remote-First Team</p>
                  <p className="text-sm text-neutral-400">Working globally, based in NYC</p>
                </div>
              </motion.div>
            </div>

            {/* Social Links */}
            <motion.div className="space-y-sm" variants={fadeInUp}>
              <h4 className="text-lg font-medium text-neutral-200">Follow Our Work</h4>
              <div className="flex space-x-4">
                {[
                  { name: 'LinkedIn', url: '#' },
                  { name: 'Dribbble', url: '#' },
                  { name: 'Behance', url: '#' },
                  { name: 'GitHub', url: '#' }
                ].map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    className="w-10 h-10 bg-neutral-800 hover:bg-primary-500 hover:text-neutral-950 rounded-md flex items-center justify-center transition-all duration-300 text-sm font-medium"
                    aria-label={`Follow us on ${social.name}`}
                  >
                    {social.name.charAt(0)}
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}