'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { teamMembers } from '@/data/sampleData'
import { fadeInUp, staggerContainer } from '@/lib/utils'

export default function AboutSection() {
  return (
    <section id="about" className="section-padding bg-neutral-950">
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
            About <span className="text-primary-500">ClikXo</span>
          </h2>
          <p className="text-body max-w-3xl mx-auto">
            We believe in the power of thoughtful collaboration between design and development. 
            Our approach combines meticulous attention to detail with cutting-edge technology 
            to create digital experiences that resonate and endure.
          </p>
        </motion.div>

        {/* Mission & Vision */}
        <motion.div
          className="grid md:grid-cols-2 gap-xl mb-xxl"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
        >
          <motion.div
            className="space-y-md"
            variants={fadeInUp}
          >
            <h3 className="text-h2 text-primary-500">Our Mission</h3>
            <p className="text-body">
              To craft exceptional digital experiences through the perfect harmony of design 
              aesthetics and technical excellence. Every project is an opportunity to tell 
              a compelling story that drives real business results.
            </p>
          </motion.div>

          <motion.div
            className="space-y-md"
            variants={fadeInUp}
          >
            <h3 className="text-h2 text-primary-500">Our Vision</h3>
            <p className="text-body">
              To be the bridge between creative vision and technological possibility, 
              empowering brands to connect with their audiences through meaningful, 
              memorable digital touchpoints.
            </p>
          </motion.div>
        </motion.div>

        {/* Core Values */}
        <motion.div
          className="space-y-lg mb-xxl"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeInUp}
        >
          <h3 className="text-h2 text-center text-neutral-200">Our Approach</h3>
          <div className="grid md:grid-cols-3 gap-lg">
            <div className="text-center space-y-sm">
              <h4 className="text-h3 text-primary-500">Story-Sharing</h4>
              <p className="text-body">
                Every design decision serves the narrative, ensuring your brand story 
                comes through clearly and compellingly.
              </p>
            </div>
            <div className="text-center space-y-sm">
              <h4 className="text-h3 text-primary-500">Design + Tech Craft</h4>
              <p className="text-body">
                The seamless integration of beautiful design with robust, 
                performant technology built to scale.
              </p>
            </div>
            <div className="text-center space-y-sm">
              <h4 className="text-h3 text-primary-500">Meaningful Touchpoints</h4>
              <p className="text-body">
                Creating intentional interactions that guide users through 
                experiences that feel natural and purposeful.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Team Members */}
        <motion.div
          className="space-y-lg"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
        >
          <h3 className="text-h2 text-center text-neutral-200">Meet the Team</h3>
          
          <div className="grid md:grid-cols-2 gap-xl max-w-4xl mx-auto">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.name}
                className="card group hover:shadow-glow-primary transition-all duration-500"
                variants={fadeInUp}
                transition={{ delay: index * 0.2 }}
              >
                <div className="aspect-square relative overflow-hidden">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-800/80 via-transparent to-transparent" />
                </div>
                
                <div className="p-lg space-y-md">
                  <div>
                    <h4 className="text-h3 text-neutral-200">{member.name}</h4>
                    <p className="text-primary-500 font-medium">{member.role}</p>
                  </div>
                  
                  <p className="text-body">{member.bio}</p>
                  
                  <div className="flex flex-wrap gap-2">
                    {member.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 bg-neutral-700 text-primary-100 text-xs rounded-sm"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}