import React, { useState, useEffect, useRef } from 'react'
import { useTranslation, Trans } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const useScrollReveal = (threshold = 0.3) => {
  const [ref, inView] = useInView({ threshold, triggerOnce: true })
  return [ref, inView]
}

const testimonials = [
  {
    quote: "VAP transformed our entire hiring pipeline. We went from spending weeks screening candidates to making offers in days. The AI-driven matching is remarkably accurate.",
    name: "Rajesh Kumar",
    title: "Head of Talent Acquisition, TechCorp India",
    initials: "RK"
  },
  {
    quote: "The behavioral assessment feature alone saved us from three bad hires last quarter. Candidates appreciate the flexibility of taking assessments on their own schedule.",
    name: "Priya Sharma",
    title: "HR Director, NovaStar Ventures",
    initials: "PS"
  },
  {
    quote: "ECAP gave our startup the kind of financial modeling capability that used to require a dedicated analyst team. We closed our Series A round 40% faster.",
    name: "Arjun Mehta",
    title: "Founder & CEO, GreenMesh",
    initials: "AM"
  },
  {
    quote: "We've standardized all new project feasibility checks on ECAP. The break-even and sensitivity analyses are incredibly thorough and investor-ready.",
    name: "Sunita Rao",
    title: "CFO, Apex Infrastructure Group",
    initials: "SR"
  },
  {
    quote: "As a recruiter, VAP's AI matching is a game-changer. I can now focus on relationship-building instead of resume screening. My placements have doubled.",
    name: "Vikram Singh",
    title: "Senior Recruiter, TalentFirst",
    initials: "VS"
  }
]

function Avatar({ initials }) {
  return (
    <svg viewBox="0 0 48 48" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* ASSET: Generated gold avatar SVG with initials */}
      <circle cx="24" cy="24" r="22" fill="url(#avatarGrad)" />
      <circle cx="24" cy="24" r="20" stroke="#FFD700" strokeWidth="1" opacity="0.3" />
      <text x="24" y="29" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="14" fontWeight="700" fill="#0A0A0A">{initials}</text>
      <defs>
        <linearGradient id="avatarGrad" x1="0" y1="0" x2="48" y2="48">
          <stop offset="0%" stopColor="#F0C040" />
          <stop offset="100%" stopColor="#C8860A" />
        </linearGradient>
      </defs>
    </svg>
  )
}

function TestimonialCard({ testimonial, isActive }) {
  return (
    <motion.div
      className="glass-card p-8 gold-border"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4 }}
    >
      {/* Quote icon */}
      <svg viewBox="0 0 32 32" className="w-10 h-10 text-gold-500/30 mb-4" fill="currentColor">
        <path d="M10 8c-3.3 0-6 2.7-6 6v10h10V14H8c0-1.1.9-2 2-2V8zm14 0c-3.3 0-6 2.7-6 6v10h10V14h-6c0-1.1.9-2 2-2V8z"/>
      </svg>

      {/* Quote text */}
      <p className="text-cream/80 text-lg leading-relaxed mb-6 italic">
        "{testimonial.quote}"
      </p>

      {/* Author */}
      <div className="flex items-center gap-4 pt-4 border-t border-gold-500/20">
        <div className="w-12 h-12 flex-shrink-0">
          <Avatar initials={testimonial.initials} />
        </div>
        <div>
          <p className="text-cream font-semibold">{testimonial.name}</p>
          <p className="text-gold-400/70 text-sm">{testimonial.title}</p>
        </div>
      </div>
    </motion.div>
  )
}

export default function Testimonials() {
  const { t } = useTranslation();
  const [ref, inView] = useScrollReveal(0.2)
  const [activeIndex, setActiveIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const intervalRef = useRef(null)

  useEffect(() => {
    if (!inView) return
    intervalRef.current = setInterval(() => {
      setDirection(1)
      setActiveIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(intervalRef.current)
  }, [inView])

  const handlePrev = () => {
    clearInterval(intervalRef.current)
    setDirection(-1)
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const handleNext = () => {
    clearInterval(intervalRef.current)
    setDirection(1)
    setActiveIndex((prev) => (prev + 1) % testimonials.length)
  }

  return (
    <section className="relative py-24 overflow-hidden" style={{ backgroundColor: 'var(--color-bg)' }}>
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, #FFD700 1px, transparent 0)',
          backgroundSize: '60px 60px'
        }} />
      </div>

      <div ref={ref} className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-gold-400 text-sm tracking-widest uppercase font-medium">{t("testimonials.sectionLabel")}</span>
          <h2 className="text-4xl md:text-5xl font-black text-cream mt-3 mb-4">
            <Trans
              i18nKey="testimonials.headline"
              values={{ highlight: t('testimonials.highlight') }}
              components={{ gold: <span className="gold-gradient-text" /> }}
            />
          </h2>
        </motion.div>

        {/* Carousel */}
        <div className="relative">
          <AnimatePresence mode="wait" custom={direction}>
            <TestimonialCard
              key={activeIndex}
              testimonial={testimonials[activeIndex]}
              isActive={true}
            />
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center justify-between mt-8">
            <button
              onClick={handlePrev}
              className="w-12 h-12 rounded-full border border-gold-500/30 flex items-center justify-center text-gold-400 hover:bg-gold-500/10 hover:border-gold-400/50 transition-all duration-300"
              aria-label="Previous testimonial"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
              </svg>
            </button>

            {/* Dots */}
            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    clearInterval(intervalRef.current)
                    setDirection(i > activeIndex ? 1 : -1)
                    setActiveIndex(i)
                  }}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === activeIndex
                      ? 'w-8 bg-gold-400'
                      : 'w-2 bg-gold-500/30 hover:bg-gold-500/50'
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="w-12 h-12 rounded-full border border-gold-500/30 flex items-center justify-center text-gold-400 hover:bg-gold-500/10 hover:border-gold-400/50 transition-all duration-300"
              aria-label="Next testimonial"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div className="section-divider mt-20" />
    </section>
  )
}
