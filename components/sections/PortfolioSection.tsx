'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { X, ExternalLink, Calendar, Tag, ChevronLeft, ChevronRight } from 'lucide-react'
import { portfolioItems } from '@/data/sampleData'
import { fadeInUp } from '@/lib/utils'
import type { PortfolioItem } from '@/types'

const categories = [
  { id: 'all', label: 'All Work' },
  { id: 'web', label: 'Web' },
  { id: 'design', label: 'Design' },
  { id: 'branding', label: 'Branding' },
  { id: 'motion', label: 'Motion' }
]

export default function PortfolioSection() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null)
  const [lightboxIndex, setLightboxIndex] = useState(0)

  const filteredItems = activeFilter === 'all'
    ? portfolioItems
    : portfolioItems.filter(item => item.category === activeFilter)

  const openLightbox = (item: PortfolioItem) => {
    const index = filteredItems.findIndex(i => i.id === item.id)
    setLightboxIndex(index)
    setSelectedItem(item)
  }

  const navigateLightbox = (direction: 'prev' | 'next') => {
    const newIndex = direction === 'next'
      ? (lightboxIndex + 1) % filteredItems.length
      : (lightboxIndex - 1 + filteredItems.length) % filteredItems.length
    setLightboxIndex(newIndex)
    setSelectedItem(filteredItems[newIndex])
  }

  return (
    <section id="portfolio" className="section-padding bg-neutral-950" aria-labelledby="portfolio-heading">
      <div className="container-clikxo">
        {/* Section Header */}
        <motion.div
          className="text-center space-y-md mb-xxl"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeInUp}
        >
          <h2 id="portfolio-heading" className="text-h1 text-neutral-200">
            Selected <span className="text-primary-500">Work</span>
          </h2>
          <p className="text-body max-w-3xl mx-auto">
            A curated selection of projects that showcase our commitment to excellence
            across web development, design, branding, and motion graphics.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          className="flex justify-center mb-xl"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeInUp}
        >
          <div className="inline-flex bg-neutral-800 rounded-sm p-1" role="tablist" aria-label="Portfolio categories">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveFilter(category.id)}
                className={`px-6 py-3 text-sm font-medium rounded-sm transition-all duration-300 ${
                  activeFilter === category.id
                    ? 'bg-primary-500 text-neutral-950'
                    : 'text-neutral-400 hover:text-neutral-200'
                }`}
                role="tab"
                aria-selected={activeFilter === category.id}
                aria-controls={`portfolio-grid-${category.id}`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Portfolio Grid */}
        <motion.div
          id={`portfolio-grid-${activeFilter}`}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-lg"
          layout
          role="tabpanel"
          aria-labelledby={`tab-${activeFilter}`}
        >
          <AnimatePresence>
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                className="card group cursor-pointer"
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                onClick={() => openLightbox(item)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    openLightbox(item)
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`View details for ${item.title}`}
                whileHover={{ y: -8 }}
              >
                <div className="aspect-square relative overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    placeholder="blur"
                    blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R+IRjWjBqO6O2mhP//Z"
                    priority={index < 3}
                  />

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-neutral-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Content Overlay */}
                  <div className="absolute inset-0 flex items-end p-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <span className="px-2 py-1 bg-primary-500 text-neutral-950 text-xs font-medium rounded-sm">
                          {categories.find(cat => cat.id === item.category)?.label}
                        </span>
                        <span className="text-xs text-neutral-400">{item.year}</span>
                      </div>
                      <h3 className="text-h3 text-neutral-200">{item.title}</h3>
                      <p className="text-sm text-neutral-400 line-clamp-2">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* External Link Icon */}
                  <div className="absolute top-4 right-4 w-8 h-8 bg-neutral-900/80 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ExternalLink className="w-4 h-4 text-primary-500" aria-hidden="true" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* CTA */}
        <motion.div
          className="text-center pt-xl"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeInUp}
        >
          <p className="text-body mb-lg">
            Ready to create something exceptional together?
          </p>
          <button className="btn-primary">
            Start Your Project
          </button>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedItem(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="lightbox-title"
          >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-neutral-950/95 backdrop-blur-sm" />

            {/* Modal Content */}
            <motion.div
              className="relative bg-neutral-800 rounded-md max-w-6xl w-full max-h-[90vh] overflow-auto"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Navigation Arrows */}
              {filteredItems.length > 1 && (
                <>
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      navigateLightbox('prev')
                    }}
                    className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-neutral-900/80 hover:bg-neutral-700 rounded-full flex items-center justify-center transition-colors duration-200"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="w-6 h-6 text-neutral-200" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      navigateLightbox('next')
                    }}
                    className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-neutral-900/80 hover:bg-neutral-700 rounded-full flex items-center justify-center transition-colors duration-200"
                    aria-label="Next image"
                  >
                    <ChevronRight className="w-6 h-6 text-neutral-200" />
                  </button>
                </>
              )}

              {/* Close Button */}
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 bg-neutral-900/80 hover:bg-neutral-700 rounded-full flex items-center justify-center transition-colors duration-200"
                aria-label="Close lightbox"
              >
                <X className="w-5 h-5 text-neutral-200" />
              </button>

              {/* Image */}
              <div className="aspect-video relative">
                <Image
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1536px) 100vw, 1536px"
                  priority
                />
              </div>

              {/* Content */}
              <div className="p-xl space-y-lg">
                <div className="space-y-sm">
                  <div className="flex items-center space-x-4">
                    <span className="px-3 py-1 bg-primary-500 text-neutral-950 text-sm font-medium rounded-sm">
                      {categories.find(cat => cat.id === selectedItem.category)?.label}
                    </span>
                    <div className="flex items-center space-x-1 text-sm text-neutral-400">
                      <Calendar className="w-4 h-4" aria-hidden="true" />
                      <span>{selectedItem.year}</span>
                    </div>
                    {selectedItem.client && (
                      <div className="text-sm text-neutral-400">
                        Client: {selectedItem.client}
                      </div>
                    )}
                  </div>

                  <h3 id="lightbox-title" className="text-h2 text-neutral-200">{selectedItem.title}</h3>
                  <p className="text-body">{selectedItem.description}</p>
                </div>

                {/* Tags */}
                <div className="space-y-2">
                  <h4 className="text-sm font-medium text-primary-500 flex items-center space-x-1">
                    <Tag className="w-4 h-4" aria-hidden="true" />
                    <span>Technologies</span>
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedItem.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-neutral-700 text-neutral-200 text-sm rounded-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <div className="pt-md">
                  <button className="btn-primary">
                    Discuss Similar Project
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}