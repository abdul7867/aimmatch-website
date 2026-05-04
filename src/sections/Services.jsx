import React from 'react'
import { useTranslation, Trans } from 'react-i18next'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

function useScrollReveal(threshold = 0.1) {
  const { t } = useTranslation();
  const ref = useRef(null)
  const isInView = useInView(ref, { threshold, triggerOnce: true })
  return [ref, isInView]
}

const SERVICES_DATA = [
  {
    nameKey: 'services.items.migrations.name',
    taglineKey: 'services.items.migrations.tagline',
    descKey: 'services.items.migrations.description',
    highlightKeys: [
      'services.items.migrations.highlights.0',
      'services.items.migrations.highlights.1',
      'services.items.migrations.highlights.2',
    ],
    icon: (
      <svg viewBox="0 0 48 48" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M8 40L16 8h16l8 32" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round"/>
        <path d="M16 28h16M24 28V20" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="38" cy="12" r="6" stroke="currentColor" strokeWidth="2"/>
        <path d="M36 12l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M8 40l4-8M40 40l-4-8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    gradient: 'from-amber-900/30 to-amber-600/10'
  },
  {
    nameKey: 'services.items.appDev.name',
    taglineKey: 'services.items.appDev.tagline',
    descKey: 'services.items.appDev.description',
    highlightKeys: [
      'services.items.appDev.highlights.0',
      'services.items.appDev.highlights.1',
      'services.items.appDev.highlights.2',
    ],
    icon: (
      <svg viewBox="0 0 48 48" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="8" width="36" height="28" rx="4" stroke="currentColor" strokeWidth="2.5"/>
        <path d="M6 16h36" stroke="currentColor" strokeWidth="2"/>
        <circle cx="11" cy="12" r="1.5" fill="currentColor"/>
        <circle cx="16" cy="12" r="1.5" fill="currentColor"/>
        <circle cx="21" cy="12" r="1.5" fill="currentColor"/>
        <path d="M16 24l4 4 8-8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M14 36h20M18 40h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    gradient: 'from-gold-900/30 to-gold-600/10'
  },
  {
    nameKey: 'services.items.dataEngineering.name',
    taglineKey: 'services.items.dataEngineering.tagline',
    descKey: 'services.items.dataEngineering.description',
    highlightKeys: [
      'services.items.dataEngineering.highlights.0',
      'services.items.dataEngineering.highlights.1',
      'services.items.dataEngineering.highlights.2',
    ],
    icon: (
      <svg viewBox="0 0 48 48" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="24" cy="12" rx="16" ry="6" stroke="currentColor" strokeWidth="2"/>
        <path d="M8 12v8c0 3.314 7.163 6 16 6s16-2.686 16-6v-8" stroke="currentColor" strokeWidth="2"/>
        <path d="M8 20v8c0 3.314 7.163 6 16 6s16-2.686 16-6v-8" stroke="currentColor" strokeWidth="2"/>
        <path d="M8 28v8c0 3.314 7.163 6 16 6s16-2.686 16-6v-8" stroke="currentColor" strokeWidth="2"/>
        <circle cx="24" cy="24" r="3" stroke="currentColor" strokeWidth="2"/>
      </svg>
    ),
    gradient: 'from-yellow-900/30 to-yellow-600/10'
  }
]

function ServiceCard({ service, index, isInView }) {
  const isEven = index % 2 === 0
  const { t } = useTranslation();
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.15, duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      className="group relative"
    >
      {/* Card */}
      <div className={`relative glass-card p-8 gold-border h-full overflow-hidden bg-gradient-to-br ${service.gradient} transition-all duration-300 hover:border-gold-400/60 hover:shadow-[0_0_30px_rgba(200,134,10,0.2)]`}>

        {/* Decorative corner */}
        <div className="absolute top-0 right-0 w-24 h-24 opacity-5 group-hover:opacity-10 transition-opacity">
          <svg viewBox="0 0 100 100" fill="none">
            <circle cx="100" cy="0" r="80" stroke="#C8860A" strokeWidth="1"/>
            <circle cx="100" cy="0" r="50" stroke="#FFD700" strokeWidth="0.5"/>
          </svg>
        </div>

        {/* Icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={isInView ? { scale: 1 } : {}}
          transition={{ delay: index * 0.15 + 0.2, type: 'spring', stiffness: 200 }}
          className="w-14 h-14 text-gold-400 mb-6 group-hover:scale-110 transition-transform duration-300"
        >
          {service.icon}
        </motion.div>

        {/* Tag */}
        <span className="text-gold-400/60 text-xs tracking-widest uppercase font-medium">
          {t(service.taglineKey)}
        </span>

        {/* Name */}
        <h3 className="text-2xl font-black text-cream mt-1 mb-4 group-hover:text-gold-400 transition-colors duration-300">
          {t(service.nameKey)}
        </h3>

        {/* Description */}
        <p className="text-cream/60 text-base md:text-lg leading-relaxed mb-6">
          {t(service.descKey)}
        </p>

        {/* Highlights */}
        <ul className="space-y-2">
          {service.highlightKeys.map((hk, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: index * 0.15 + 0.4 + i * 0.08 }}
              className="flex items-center gap-2 text-cream/50 text-xs md:text-base"
            >
              <span className="w-1.5 h-1.5 rounded-full text-xs md:text-base bg-gold-500/60 flex-shrink-0" />
              {t(hk)}
            </motion.li>
          ))}
        </ul>

        {/* Bottom accent line */}
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-gold-500/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>
    </motion.div>
  )
}

export default function Services() {
  const { t } = useTranslation();
  const [ref, inView] = useScrollReveal(0.1)
  const [headerRef, headerInView] = useScrollReveal(0.3)

  return (
    <section id="services" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(180deg, var(--color-bg) 0%, transparent 50%, var(--color-bg) 100%)',
        }}
      />

      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: 'linear-gradient(rgba(200,134,10,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(200,134,10,0.3) 1px, transparent 1px)',
            backgroundSize: '60px 60px'
          }}
        />
      </div>

      <div ref={ref} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            animate={headerInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="text-gold-400 text-sm tracking-widest uppercase font-medium"
          >
            {t('services.sectionLabel')}
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-4xl md:text-5xl font-black text-cream mt-3 mb-4"
          >
            <Trans
              i18nKey="services.headline"
              values={{ highlight: t('services.highlight') }}
              components={{ gold: <span className="gold-gradient-text" /> }}
            />
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={headerInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-cream/50 max-w-2xl mx-auto text-lg"
          >
            {t('services.description')}
          </motion.p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {SERVICES_DATA.map((service, i) => (
            <ServiceCard
              key={service.nameKey}
              service={service}
              index={i}
              isInView={inView}
            />
          ))}
        </div>
      </div>

      <div className="section-divider mt-20" />
    </section>
  )
}
