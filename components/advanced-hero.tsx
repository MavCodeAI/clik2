'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ChevronDown, Sparkles, ArrowRight, Play, Pause } from 'lucide-react'
import { fadeInUp } from '@/lib/utils'

const roles = [
  'Digital Agency',
  'Creative Studio',
  'Web Developers',
  'Brand Experts',
  'Motion Designers'
]

const stats = [
  { number: '50+', label: 'Projects Completed' },
  { number: '98%', label: 'Client Satisfaction' },
  { number: '5+', label: 'Years Experience' },
  { number: '24/7', label: 'Support Available' }
]

export default function AdvancedHeroSection() {
  const [currentRole, setCurrentRole] = useState(0)
  const [displayText, setDisplayText] = useState('')
  const [isTyping, setIsTyping] = useState(true)
  const [isVideoPlaying, setIsVideoPlaying] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  const heroRef = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  })

  const y = useTransform(scrollYProgress, [0, 1], [0, -200])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.3], [1, 0.95])

  // Typing animation effect
  useEffect(() => {
    const currentRoleText = roles[currentRole]
    let timeout: NodeJS.Timeout

    if (isTyping) {
      if (displayText.length < currentRoleText.length) {
        timeout = setTimeout(() => {
          setDisplayText(currentRoleText.slice(0, displayText.length + 1))
        }, 100)
      } else {
        timeout = setTimeout(() => {
          setIsTyping(false)
        }, 2000)
      }
    } else {
      if (displayText.length > 0) {
        timeout = setTimeout(() => {
          setDisplayText(displayText.slice(0, -1))
        }, 50)
      } else {
        setCurrentRole((prev) => (prev + 1) % roles.length)
        setIsTyping(true)
      }
    }

    return () => clearTimeout(timeout)
  }, [displayText, currentRole, isTyping])

  const scrollToNext = () => {
    const aboutSection = document.getElementById('about')
    aboutSection?.scrollIntoView({ behavior: 'smooth' })
  }

  const toggleVideo = () => {
    if (videoRef.current) {
      if (isVideoPlaying) {
        videoRef.current.pause()
      } else {
        videoRef.current.play()
      }
      setIsVideoPlaying(!isVideoPlaying)
    }
  }

  return (
    <motion.section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ y, opacity }}
    >
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          ref={videoRef}
          className="w-full h-full object-cover opacity-20"
          loop
          muted
          playsInline
          poster="https://images.unsplash.com/photo-1557804506-669a67965ba0?w=1920&h=1080&fit=crop"
        >
          <source src="https://player.vimeo.com/external/370734391.sd.mp4?s=1bccd2e6f5e1e5a5c6a8e3e3e3e3e3e3e3e3e3e3&profile_id=165" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-br from-neutral-950 via-neutral-950/80 to-neutral-900" />
      </div>

      {/* Animated Particles */}
      <div className="absolute inset-0 z-10">
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-primary-500/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -100, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <motion.div
        className="container-clikxo relative z-20"
        style={{ scale }}
      >
        <div className="text-center space-y-lg">
          {/* Video Toggle Button */}
          <motion.button
            onClick={toggleVideo}
            className="absolute top-20 right-6 md:right-20 flex items-center space-x-2 px-4 py-2 bg-neutral-900/80 backdrop-blur-sm rounded-full border border-neutral-700 text-neutral-300 hover:text-white transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label={isVideoPlaying ? "Pause background video" : "Play background video"}
          >
            {isVideoPlaying ? (
              <Pause className="w-4 h-4" />
            ) : (
              <Play className="w-4 h-4" />
            )}
            <span className="text-sm">Background</span>
          </motion.button>

          {/* Main Headline */}
          <motion.div
            className="space-y-md"
            initial="initial"
            animate="animate"
            variants={fadeInUp}
          >
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Sparkles className="w-6 h-6 text-primary-500 animate-pulse" />
              <span className="text-primary-400 text-sm font-medium uppercase tracking-wider">
                Welcome to the Future of Digital
              </span>
              <Sparkles className="w-6 h-6 text-primary-500 animate-pulse" />
            </div>

            <h1 className="text-display text-neutral-200 leading-tight">
              Crafting Digital
              <br />
              <span className="text-primary-500 relative">
                Excellence
                <motion.div
                  className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-primary-500 to-primary-400 rounded-full"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 1, delay: 0.5 }}
                />
              </span>
            </h1>

            <div className="flex items-center justify-center space-x-2 text-body text-neutral-400">
              <span>Where design meets precision. We create</span>
              <motion.span
                className="text-primary-500 font-semibold min-w-[200px] text-left"
                key={currentRole}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                {displayText}
                <motion.span
                  animate={{ opacity: [1, 0] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                  className="text-primary-500"
                >
                  |
                </motion.span>
              </motion.span>
            </div>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                className="text-center space-y-2"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.9 + index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <motion.div
                  className="text-2xl md:text-3xl font-bold text-primary-500"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", delay: 1 + index * 0.1 }}
                >
                  {stat.number}
                </motion.div>
                <div className="text-sm text-neutral-400">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>

          {/* Enhanced CTAs */}
          <motion.div
            className="pt-lg space-y-6"
            initial="initial"
            animate="animate"
            variants={fadeInUp}
            transition={{ delay: 1.2 }}
          >
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <motion.button
                onClick={scrollToNext}
                className="group btn-primary flex items-center space-x-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span>Explore Our Work</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
              </motion.button>

              <motion.button
                onClick={() => scrollToSection('#contact')}
                className="group px-8 py-4 border border-neutral-600 rounded-sm text-neutral-300 hover:text-white hover:border-primary-500 transition-all duration-300 flex items-center space-x-2"
                whileHover={{ scale: 1.05, borderColor: '#C19D60' }}
                whileTap={{ scale: 0.95 }}
              >
                <span>Get In Touch</span>
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                >
                  <Sparkles className="w-4 h-4" />
                </motion.div>
              </motion.button>
            </div>

            <motion.p
              className="text-sm text-neutral-500 max-w-md mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
            >
              🚀 Ready to transform your digital presence? Let's build something extraordinary together.
            </motion.p>
          </motion.div>
        </div>

        {/* Enhanced Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center space-y-4 cursor-pointer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.8 }}
          onClick={scrollToNext}
        >
          <div className="flex flex-col items-center space-y-2">
            <motion.div
              className="flex items-center space-x-3 text-neutral-400 hover:text-neutral-200 transition-colors duration-300"
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-px h-12 bg-neutral-100 relative">
                <motion.div
                  className="absolute bottom-0 w-2 h-2 bg-primary-500 rounded-full"
                  animate={{ y: [0, 36, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                />
              </div>
              <div className="text-left">
                <div className="text-small uppercase tracking-wider">Scroll to Discover</div>
                <div className="text-xs text-neutral-500">Our Story</div>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ChevronDown className="w-5 h-5 text-neutral-400" />
            </motion.div>
          </div>
        </motion.div>
      </motion.div>

      {/* Floating Elements */}
      <motion.div
        className="absolute top-20 left-10 w-20 h-20 border border-primary-500/20 rounded-full"
        animate={{
          rotate: 360,
          scale: [1, 1.1, 1],
        }}
        transition={{
          rotate: { duration: 20, repeat: Infinity, ease: "linear" },
          scale: { duration: 4, repeat: Infinity, ease: "easeInOut" }
        }}
      />

      <motion.div
        className="absolute bottom-32 right-16 w-16 h-16 border border-primary-400/20 rounded-full"
        animate={{
          rotate: -360,
          scale: [1, 1.2, 1],
        }}
        transition={{
          rotate: { duration: 15, repeat: Infinity, ease: "linear" },
          scale: { duration: 3, repeat: Infinity, ease: "easeInOut" }
        }}
      />
    </motion.section>
  )
}

// Helper function for scrollToSection
function scrollToSection(href: string) {
  const element = document.querySelector(href)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' })
  }
}
