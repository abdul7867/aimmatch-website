import React from 'react'
import { useTranslation, Trans } from 'react-i18next'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const useScrollReveal = (threshold = 0.2) => {
  const [ref, inView] = useInView({ threshold, triggerOnce: true })
  return [ref, inView]
}

const AbstractTechSVG = () => (
  <svg viewBox="0 0 400 300" className="w-full h-auto max-w-md" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* ASSET: Generated abstract tech SVG illustration for About section */}
    {/* Gold geometric network nodes */}
    <circle cx="80" cy="80" r="8" fill="#C8860A" opacity="0.8" />
    <circle cx="200" cy="40" r="6" fill="#D4920E" opacity="0.6" />
    <circle cx="320" cy="80" r="10" fill="#F0C040" opacity="0.9" />
    <circle cx="140" cy="160" r="7" fill="#C8860A" opacity="0.7" />
    <circle cx="260" cy="140" r="9" fill="#FFD700" opacity="0.8" />
    <circle cx="80" cy="220" r="6" fill="#D4920E" opacity="0.5" />
    <circle cx="200" cy="200" r="11" fill="#F0C040" opacity="0.9" />
    <circle cx="320" cy="220" r="7" fill="#C8860A" opacity="0.6" />
    <circle cx="140" cy="280" r="5" fill="#FFD700" opacity="0.5" />
    <circle cx="260" cy="260" r="8" fill="#D4920E" opacity="0.7" />
    {/* Connecting lines */}
    <line x1="80" y1="80" x2="200" y2="40" stroke="#C8860A" strokeWidth="1" opacity="0.45" />
    <line x1="200" y1="40" x2="320" y2="80" stroke="#D4920E" strokeWidth="1" opacity="0.45" />
    <line x1="80" y1="80" x2="140" y2="160" stroke="#F0C040" strokeWidth="1" opacity="0.45" />
    <line x1="320" y1="80" x2="260" y2="140" stroke="#C8860A" strokeWidth="1" opacity="0.45" />
    <line x1="140" y1="160" x2="200" y2="200" stroke="#FFD700" strokeWidth="1" opacity="0.45" />
    <line x1="260" y1="140" x2="200" y2="200" stroke="#D4920E" strokeWidth="1" opacity="0.45" />
    <line x1="140" y1="160" x2="80" y2="220" stroke="#C8860A" strokeWidth="1" opacity="0.45" />
    <line x1="260" y1="140" x2="320" y2="220" stroke="#F0C040" strokeWidth="1" opacity="0.45" />
    <line x1="80" y1="220" x2="200" y2="200" stroke="#D4920E" strokeWidth="1" opacity="0.45" />
    <line x1="200" y1="200" x2="320" y2="220" stroke="#FFD700" strokeWidth="1" opacity="0.45" />
    <line x1="200" y1="200" x2="140" y2="280" stroke="#C8860A" strokeWidth="1" opacity="0.45" />
    <line x1="200" y1="200" x2="260" y2="260" stroke="#D4920E" strokeWidth="1" opacity="0.45" />
    {/* Central hexagon */}
    <polygon points="200,110 230,140 230,180 200,210 170,180 170,140" stroke="#F0C040" strokeWidth="2" fill="none" opacity="0.6" />
    <polygon points="200,125 220,145 220,175 200,195 180,175 180,145" stroke="#FFD700" strokeWidth="1.5" fill="rgba(200,134,10,0.1)" opacity="0.8" />
    {/* Corner decorations */}
    <rect x="20" y="20" width="40" height="40" stroke="#C8860A" strokeWidth="1" fill="none" opacity="0.2" />
    <rect x="340" y="20" width="40" height="40" stroke="#F0C040" strokeWidth="1" fill="none" opacity="0.2" />
    <rect x="20" y="240" width="40" height="40" stroke="#D4920E" strokeWidth="1" fill="none" opacity="0.2" />
    <rect x="340" y="240" width="40" height="40" stroke="#C8860A" strokeWidth="1" fill="none" opacity="0.2" />
  </svg>
)

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: 'easeOut' }
  })
}

const values = [
  {
    titleKey: 'about.values.innovation.title',
    descKey: 'about.values.innovation.description',
    icon: (
      <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
      </svg>
    )
  },
  {
    titleKey: 'about.values.excellence.title',
    descKey: 'about.values.excellence.description',
    icon: (
      <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
      </svg>
    )
  },
  {
    titleKey: 'about.values.impact.title',
    descKey: 'about.values.impact.description',
    icon: (
      <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
      </svg>
    )
  }
]

export default function About() {
  const { t } = useTranslation();
  const [titleRef, titleInView] = useScrollReveal(0.3)
  const [cardsRef, cardsInView] = useScrollReveal(0.1)
  const [illusRef, illusInView] = useScrollReveal(0.3)

  return (
    <section id="about" className="relative py-24 overflow-hidden" style={{ backgroundColor: 'var(--color-bg)' }}>
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, #C8860A 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div ref={titleRef} className="text-center mb-16">
          <motion.span
            className="text-gold-400 text-sm tracking-widest uppercase font-medium"
            initial={{ opacity: 0 }}
            animate={titleInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5 }}
          >
            {t('about.sectionLabel')}
          </motion.span>
          <motion.h2
            className="text-4xl md:text-5xl font-black text-cream mt-3 mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            <Trans
              i18nKey="about.headline"
              values={{ highlight: t('about.highlight') }}
              components={{ gold: <span className="gold-gradient-text" /> }}
            />
          </motion.h2>
          <motion.p
            className="text-cream/50 max-w-2xl mx-auto text-lg"
            initial={{ opacity: 0 }}
            animate={titleInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            {t('about.description')}
          </motion.p>
        </div>

        {/* Main content grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Illustration */}
          <motion.div
            ref={illusRef}
            initial={{ opacity: 0, x: -40 }}
            animate={illusInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="flex justify-center lg:justify-center order-2 lg:order-1"
          >
            <div className="relative">
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-gold-500/10 to-transparent rounded-3xl blur-2xl"
                aria-hidden
                animate={{ opacity: [0.55, 0.95, 0.55] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.div
                className="relative flex justify-center lg:justify-center"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <motion.div
                  className="inline-block will-change-transform"
                  style={{ transformOrigin: '50% 50%' }}
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
                >
                  <AbstractTechSVG />
                </motion.div>
              </motion.div>
            </div>
          </motion.div>

          {/* Mission & Vision */}
          <div ref={cardsRef} className="space-y-6 order-1 lg:order-2">
            {[
              {
                labelKey: 'about.mission.label',
                titleKey: 'about.mission.title',
                textKey: 'about.mission.text',
              },
              {
                labelKey: 'about.vision.label',
                titleKey: 'about.vision.title',
                textKey: 'about.vision.text',
              }
            ].map((item, i) => (
              <motion.div
                key={t(item.labelKey)}
                custom={i}
                variants={cardVariants}
                initial="hidden"
                animate={cardsInView ? 'visible' : 'hidden'}
                className="glass-card p-6 gold-border hover:border-gold-400/50 transition-all duration-300"
              >
                <span className="text-gold-400 text-xs tracking-widest uppercase font-semibold">{t(item.labelKey)}</span>
                <h3 className="text-xl font-bold text-cream mt-1 mb-3">{t(item.titleKey)}</h3>
                <p className="text-cream/50 leading-relaxed">{t(item.textKey)}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Values Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {values.map((value, i) => (
            <motion.div
              key={t(value.titleKey)}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              animate={cardsInView ? 'visible' : 'hidden'}
              className="glass-card p-6 text-center gold-border hover:border-gold-400/50 transition-all duration-300 group"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gold-500/10 text-gold-400 mb-4 group-hover:bg-gold-500/20 group-hover:scale-110 transition-all duration-300">
                {value.icon}
              </div>
              <h3 className="text-lg font-bold text-cream mb-2">{t(value.titleKey)}</h3>
              <p className="text-cream/50 text-base md:text-lg leading-relaxed">{t(value.descKey)}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="section-divider mt-20" />
    </section>
  )
}
