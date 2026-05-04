import React from 'react'
import { useTranslation, Trans } from 'react-i18next'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const useScrollReveal = (threshold = 0.1) => {
  const [ref, inView] = useInView({ threshold, triggerOnce: true })
  return [ref, inView]
}

// ASSET: Generated unique gold SVG icons per feature - VAP features (grid order: AI/ML, Preliminary, Behavioral, Technical, Advanced Filters, Integrity)
const VAPFeatures = [
  {
    titleKey: 'features.vap.3.title',
    descKey: 'features.vap.3.description',
    icon: (
      <svg viewBox="0 0 48 48" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="20" cy="20" r="6" stroke="currentColor" strokeWidth="2"/>
        <circle cx="32" cy="28" r="5" stroke="currentColor" strokeWidth="2"/>
        <circle cx="36" cy="16" r="4" stroke="currentColor" strokeWidth="2"/>
        <path d="M24 18l4 4M26 25l4-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M16 24l-4 4M28 32l4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="20" cy="20" r="2" fill="currentColor" opacity="0.5"/>
      </svg>
    )
  },
  {
    titleKey: 'features.vap.0.title',
    descKey: 'features.vap.0.description',
    icon: (
      <svg viewBox="0 0 48 48" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="8" width="36" height="32" rx="4" stroke="currentColor" strokeWidth="2"/>
        <path d="M14 18h20M14 24h14M14 30h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="38" cy="32" r="6" fill="currentColor"/>
        <path d="M36 32l2 2 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    )
  },
  {
    titleKey: 'features.vap.1.title',
    descKey: 'features.vap.1.description',
    icon: (
      <svg viewBox="0 0 48 48" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="24" cy="18" r="8" stroke="currentColor" strokeWidth="2"/>
        <path d="M12 40c0-6.627 5.373-12 12-12s12 5.373 12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M30 12l4-4v8l-4-4z" fill="currentColor" opacity="0.3"/>
        <circle cx="30" cy="8" r="3" stroke="currentColor" strokeWidth="1.5"/>
      </svg>
    )
  },
  {
    titleKey: 'features.vap.2.title',
    descKey: 'features.vap.2.description',
    icon: (
      <svg viewBox="0 0 48 48" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="8" y="6" width="32" height="20" rx="3" stroke="currentColor" strokeWidth="2"/>
        <path d="M8 30h32M16 36h16M20 40h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="36" cy="16" r="2" fill="currentColor"/>
        <path d="M14 12l4 4-4 4M26 12l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    )
  },
  {
    titleKey: 'features.vap.4.title',
    descKey: 'features.vap.4.description',
    icon: (
      <svg viewBox="0 0 48 48" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M8 12h32l-12 14v14l-8-6V26L8 12z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
        <circle cx="18" cy="22" r="3" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M8 12l8-4v8l-8-4z" fill="currentColor" opacity="0.3"/>
        <circle cx="32" cy="18" r="2" fill="currentColor"/>
        <circle cx="26" cy="32" r="2" fill="currentColor"/>
      </svg>
    )
  },
  {
    titleKey: 'features.vap.5.title',
    descKey: 'features.vap.5.description',
    icon: (
      <svg viewBox="0 0 48 48" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M24 6L10 12v12c0 10 6 16 14 18 8-2 14-8 14-18V12L24 6z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
        <path d="M16 24l6 6 10-12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="36" cy="12" r="6" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M36 9v3M36 14.5v.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    )
  }
]

// ASSET: Generated unique gold SVG icons per feature - ECAP features
const ECAPFeatures = [
  {
    titleKey: 'features.ecap.0.title',
    descKey: 'features.ecap.0.description',
    icon: (
      <svg viewBox="0 0 48 48" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="10" width="36" height="28" rx="3" stroke="currentColor" strokeWidth="2"/>
        <path d="M12 32l8-8 6 6 10-12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12 38h24" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="20" cy="24" r="2" fill="currentColor"/>
        <circle cx="30" cy="26" r="2" fill="currentColor"/>
      </svg>
    )
  },
  {
    titleKey: 'features.ecap.1.title',
    descKey: 'features.ecap.1.description',
    icon: (
      <svg viewBox="0 0 48 48" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="8" y="6" width="32" height="36" rx="3" stroke="currentColor" strokeWidth="2"/>
        <path d="M14 14h20M14 20h16M14 26h12M14 32h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <rect x="28" y="26" width="8" height="12" rx="1" fill="currentColor" opacity="0.2"/>
        <path d="M30 30h4M30 34h2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    )
  },
  {
    titleKey: 'features.ecap.2.title',
    descKey: 'features.ecap.2.description',
    icon: (
      <svg viewBox="0 0 48 48" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M8 36l8-12 6 8 8-16 10 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="16" cy="24" r="3" stroke="currentColor" strokeWidth="1.5"/>
        <circle cx="36" cy="24" r="3" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M8 40h32" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M8 36v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    )
  },
  {
    titleKey: 'features.ecap.3.title',
    descKey: 'features.ecap.3.description',
    icon: (
      <svg viewBox="0 0 48 48" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M36 28a8 8 0 01-16 0 8 8 0 0116 0z" stroke="currentColor" strokeWidth="2"/>
        <path d="M38 24a6 6 0 00-12 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M28 36l-4 4m4-4l4 4m-4-12v12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    )
  },
  {
    titleKey: 'features.ecap.4.title',
    descKey: 'features.ecap.4.description',
    icon: (
      <svg viewBox="0 0 48 48" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="10" y="6" width="28" height="36" rx="3" stroke="currentColor" strokeWidth="2"/>
        <path d="M18 18l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M24 24v14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M10 38h28" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="38" cy="38" r="8" stroke="currentColor" strokeWidth="2"/>
        <path d="M35 38h6M38 35v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    )
  },
  {
    titleKey: 'features.ecap.5.title',
    descKey: 'features.ecap.5.description',
    icon: (
      <svg viewBox="0 0 48 48" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2"/>
        <circle cx="36" cy="12" r="4" stroke="currentColor" strokeWidth="2"/>
        <circle cx="12" cy="36" r="4" stroke="currentColor" strokeWidth="2"/>
        <circle cx="36" cy="36" r="4" stroke="currentColor" strokeWidth="2"/>
        <path d="M16 12h16M12 16v16M36 16v16M16 36h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="24" cy="24" r="6" stroke="currentColor" strokeWidth="2"/>
        <path d="M22 24l2 2 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    )
  }
]

function FeatureCard({ feature, index, inView }) {
  const { t } = useTranslation()
  const description =
    feature.descKey != null ? t(feature.descKey) : feature.description ?? ''

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: (index % 3) * 0.1, duration: 0.5, ease: 'easeOut' }}
      className="group glass-card p-6 gold-border hover:border-gold-400/60 transition-all duration-300 hover:scale-[1.02] hover:shadow-gold-glow"
    >
      <div className="w-12 h-12 text-gold-400 mb-4 group-hover:scale-110 transition-transform duration-300">
        {feature.icon}
      </div>
      <h4 className="text-xl font-bold text-cream mb-2 group-hover:text-gold-400 transition-colors duration-300">
        {t(feature.titleKey)}
      </h4>
      <p className="text-cream/50 text-base md:text-lg leading-relaxed">
        {description}
      </p>
    </motion.div>
  )
}

export default function Features() {
  const { t } = useTranslation();
  const [ref, inView] = useScrollReveal(0.1)

  return (
    <section id="features" className="relative py-24 overflow-hidden" style={{ backgroundColor: 'var(--color-bg)' }}>
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-transparent" />

      <div ref={ref} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-gold-400 text-sm tracking-widest uppercase font-medium">{t("features.sectionLabel")}</span>
          <h2 className="text-4xl md:text-5xl font-black text-cream mt-3 mb-4">
            <Trans
              i18nKey="features.headline"
              values={{ highlight: t('features.highlight') }}
              components={{ gold: <span className="gold-gradient-text" /> }}
            />
          </h2>
          <p className="text-cream/50 max-w-2xl mx-auto text-lg">
            {t('features.description')}
          </p>
        </motion.div>

        {/* VAP Features */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-8 h-8 rounded-lg bg-gold-500/10 flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-4 h-4 text-gold-400" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
              </svg>
            </div>
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7 }}
              className="text-2xl font-bold text-cream"
            >
              <Trans
                i18nKey="features.vapTitle"
                values={{ highlight: t('features.vapHighlight') }}
                components={{ gold: <span className="gold-gradient-text" /> }}
              />
            </motion.h3>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {VAPFeatures.map((feature, i) => (
              <FeatureCard key={t(feature.titleKey)} feature={feature} index={i} inView={inView} />
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-4 mb-16">
          <div className="flex-grow section-divider" />
          <span className="text-gold-500/40 text-sm">✦</span>
          <div className="flex-grow section-divider" />
        </div>

        {/* ECAP Features */}
        <div>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-8 h-8 rounded-lg bg-gold-500/10 flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-4 h-4 text-gold-400" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5M9 11.25v1.5M12 9v3.75m3-6v6" />
              </svg>
            </div>
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7 }}
              className="text-2xl font-bold text-cream"
            >
              <Trans
                i18nKey="features.ecapTitle"
                values={{ highlight: t('features.ecapHighlight') }}
                components={{ gold: <span className="gold-gradient-text" /> }}
              />
            </motion.h3>
       
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {ECAPFeatures.map((feature, i) => (
              <FeatureCard key={t(feature.titleKey)} feature={feature} index={i} inView={inView} />
            ))}
          </div>
        </div>
      </div>

      <div className="section-divider mt-20" />
    </section>
  )
}
