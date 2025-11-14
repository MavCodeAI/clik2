'use client'

import { motion } from 'framer-motion'
import { Target, Eye, Heart, Compass, Zap, Shield } from 'lucide-react'
import { fadeInUp, staggerContainer } from '@/lib/utils'

const principles = [
  {
    icon: Target,
    title: 'Precision Over Noise',
    description: 'Every element serves a purpose. We eliminate distractions to focus on what truly matters to your audience and business goals.'
  },
  {
    icon: Heart,
    title: 'Craft Not Just Build',
    description: 'We don\'t just create websites and designs—we craft digital experiences that reflect your brand\'s unique personality and values.'
  },
  {
    icon: Eye,
    title: 'Long-term Vision',
    description: 'Our solutions are built to last, designed to grow with your business and adapt to changing digital landscapes.'
  },
  {
    icon: Compass,
    title: 'User-Centric Approach',
    description: 'Every decision starts with the user. We create intuitive, accessible experiences that guide visitors naturally toward your goals.'
  },
  {
    icon: Zap,
    title: 'Performance First',
    description: 'Speed and efficiency are non-negotiable. We optimize every aspect of your digital presence for peak performance.'
  },
  {
    icon: Shield,
    title: 'Quality Assurance',
    description: 'Rigorous testing and attention to detail ensure that every project meets the highest standards before it reaches your audience.'
  }
]

const stats = [
  { value: '50+', label: 'Projects Completed', description: 'Across various industries and platforms' },
  { value: '98%', label: 'Client Satisfaction', description: 'Based on post-project surveys' },
  { value: '5+', label: 'Years Experience', description: 'Combined expertise in design & development' },
  { value: '24/7', label: 'Support Available', description: 'Ongoing maintenance and optimization' }
]

export default function PhilosophySection() {
  return (
    <section id="philosophy" className="section-padding bg-neutral-900">
      <div className="container-clikxo">
        {/* Section Header */}
        <motion.div
          className="text-center space-y-md mb-xxl"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeInUp}
        >
          <h2 className="text-h1 text-neutral-200">
            Why <span className="text-primary-500">ClikXo</span>
          </h2>
          <p className="text-body max-w-3xl mx-auto">
            Our philosophy drives everything we do. These principles guide our decisions, 
            shape our creative process, and ensure we deliver work that exceeds expectations.
          </p>
        </motion.div>

        {/* Core Principles */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-lg mb-xxl"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
        >
          {principles.map((principle, index) => (
            <motion.div
              key={principle.title}
              className="card group hover:shadow-glow-primary transition-all duration-500"
              variants={fadeInUp}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -4 }}
            >
              <div className="p-lg space-y-md">
                {/* Icon */}
                <div className="w-12 h-12 bg-primary-500/10 rounded-md flex items-center justify-center group-hover:bg-primary-500/20 transition-colors duration-300">
                  <principle.icon className="w-6 h-6 text-primary-500" />
                </div>

                {/* Content */}
                <div className="space-y-sm">
                  <h3 className="text-h3 text-neutral-200 group-hover:text-primary-500 transition-colors duration-300">
                    {principle.title}
                  </h3>
                  <p className="text-body">
                    {principle.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats Section */}
        <motion.div
          className="bg-neutral-800 rounded-md p-xl"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeInUp}
        >
          <div className="text-center space-y-lg mb-xl">
            <h3 className="text-h2 text-neutral-200">By the Numbers</h3>
            <p className="text-body max-w-2xl mx-auto">
              These metrics reflect our commitment to delivering exceptional results 
              and building lasting partnerships with our clients.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-lg">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                className="text-center space-y-sm"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="text-4xl font-serif text-primary-500 font-semibold">
                  {stat.value}
                </div>
                <h4 className="text-lg font-medium text-neutral-200">{stat.label}</h4>
                <p className="text-sm text-neutral-400">{stat.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Testimonial/Quote Section */}
        <motion.div
          className="text-center space-y-lg mt-xxl"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeInUp}
        >
          <div className="max-w-4xl mx-auto space-y-lg">
            <blockquote className="text-2xl md:text-3xl font-serif text-neutral-200 leading-relaxed">
              "We don't just build websites—we craft digital experiences that tell your story 
              and drive meaningful connections with your audience."
            </blockquote>
            
            <div className="flex items-center justify-center space-x-4">
              <div className="w-16 h-px bg-primary-500" />
              <p className="text-primary-500 font-medium">
                The ClikXo Philosophy
              </p>
              <div className="w-16 h-px bg-primary-500" />
            </div>
          </div>

          {/* CTA */}
          <motion.div
            className="pt-lg"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
          >
            <p className="text-body mb-lg">
              Ready to experience the ClikXo difference?
            </p>
            <button className="btn-primary">
              Let's Create Together
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}