'use client'

import { motion } from 'framer-motion'
import { Code, Palette, Zap } from 'lucide-react'
import { services } from '@/data/sampleData'
import { fadeInUp, staggerContainer, scaleIn } from '@/lib/utils'

const iconMap = {
  Code,
  Palette,
  Zap,
}

export default function ServicesSection() {
  return (
    <section id="services" className="section-padding bg-neutral-900">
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
            Our <span className="text-primary-500">Services</span>
          </h2>
          <p className="text-body max-w-3xl mx-auto">
            Three specialized departments working in perfect harmony to deliver 
            comprehensive digital solutions that exceed expectations.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          className="grid lg:grid-cols-3 gap-xl"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
        >
          {services.map((service, index) => {
            const IconComponent = iconMap[service.icon as keyof typeof iconMap]
            
            return (
              <motion.div
                key={service.id}
                className="card group hover:shadow-glow-primary transition-all duration-500 cursor-pointer"
                variants={scaleIn}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
              >
                <div className="p-xl space-y-lg">
                  {/* Icon */}
                  <div className="w-16 h-16 bg-primary-500/10 rounded-md flex items-center justify-center group-hover:bg-primary-500/20 transition-colors duration-300">
                    <IconComponent className="w-8 h-8 text-primary-500" />
                  </div>

                  {/* Content */}
                  <div className="space-y-md">
                    <h3 className="text-h2 text-neutral-200 group-hover:text-primary-500 transition-colors duration-300">
                      {service.title}
                    </h3>
                    
                    <p className="text-body">
                      {service.description}
                    </p>

                    {/* Features List */}
                    <ul className="space-y-2">
                      {service.features.map((feature, featureIndex) => (
                        <motion.li
                          key={featureIndex}
                          className="flex items-center space-x-3 text-sm text-neutral-400"
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: (index * 0.1) + (featureIndex * 0.05) }}
                          viewport={{ once: true }}
                        >
                          <div className="w-1.5 h-1.5 bg-primary-500 rounded-full flex-shrink-0" />
                          <span>{feature}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA */}
                  <div className="pt-md">
                    <button className="text-primary-500 text-sm font-medium hover:text-primary-100 transition-colors duration-300 group-hover:translate-x-1 transform">
                      Learn More →
                    </button>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Process Overview */}
        <motion.div
          className="mt-xxl text-center space-y-lg"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeInUp}
        >
          <h3 className="text-h2 text-neutral-200">Our Process</h3>
          
          <div className="grid md:grid-cols-4 gap-lg max-w-4xl mx-auto">
            {[
              { step: '01', title: 'Discovery', desc: 'Understanding your vision and requirements' },
              { step: '02', title: 'Strategy', desc: 'Defining the approach and scope' },
              { step: '03', title: 'Creation', desc: 'Designing and developing your solution' },
              { step: '04', title: 'Delivery', desc: 'Testing, launching, and ongoing support' }
            ].map((process, index) => (
              <motion.div
                key={process.step}
                className="text-center space-y-sm"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="text-4xl font-serif text-primary-500 font-semibold">
                  {process.step}
                </div>
                <h4 className="text-lg font-medium text-neutral-200">{process.title}</h4>
                <p className="text-sm text-neutral-400">{process.desc}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="pt-lg"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            viewport={{ once: true }}
          >
            <button className="btn-primary">
              Start Your Project
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}