import React from 'react'
import { useTranslation, Trans } from 'react-i18next'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

function useScrollReveal(threshold = 0.2) {
  const ref = useRef(null)
  const isInView = useInView(ref, { threshold, triggerOnce: true })
  return [ref, isInView]
}

const VAPSteps = [
  {
    number: '01',
    titleKey: 'howItWorks.vap.steps.0.title',
    descKey: 'howItWorks.vap.steps.0.description',
    icon: (
      <svg viewBox="0 0 24 24" className="w-full h-full" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.186c.55 0 1.02.398 1.11.94l.149.894c.07.424.384.764.78.93.398.164.855.142 1.205-.108l.737-.527a1.125 1.125 0 011.45.12l.773.774c.39.389.44 1.002.12 1.45l-.527.737c-.25.35-.272.806-.107 1.204.165.397.505.71.93.78l.893.15c.543.09.94.56.94 1.109v1.094c0 .55-.397 1.02-.94 1.11l-.893.149c-.425.07-.765.383-.93.78-.165.398-.143.854.107 1.204l.527.738c.32.447.269 1.06-.12 1.45l-.773.773a1.125 1.125 0 01-1.449.12l-.738-.527c-.35-.25-.806-.272-1.203-.107-.397.165-.71.505-.781.929l-.149.894c-.09.542-.56.94-1.11.94h-1.094c-.55 0-1.019-.398-1.11-.94l-.148-.894c-.071-.424-.384-.764-.781-.93-.398-.164-.854-.142-1.204.108l-.738.527c-.447.32-1.06.269-1.45-.12l-.773-.773a1.125 1.125 0 01-.12-1.45l.527-.737c.25-.35.273-.806.108-1.204-.165-.397-.505-.71-.93-.78l-.894-.15c-.542-.09-.94-.56-.94-1.109v-1.094c0-.55.398-1.02.94-1.11l.894-.149c.424-.07.765-.383.93-.78.165-.398.143-.854-.108-1.204l-.526-.738a1.125 1.125 0 011.12-1.45z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    )
  },
  {
    number: '02',
    titleKey: 'howItWorks.vap.steps.1.title',
    descKey: 'howItWorks.vap.steps.1.description',
    icon: (
      <svg viewBox="0 0 24 24" className="w-full h-full" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
      </svg>
    )
  },
  {
    number: '03',
    titleKey: 'howItWorks.vap.steps.2.title',
    descKey: 'howItWorks.vap.steps.2.description',
    icon: (
      <svg viewBox="0 0 24 24" className="w-full h-full" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
      </svg>
    )
  },
  {
    number: '04',
    titleKey: 'howItWorks.vap.steps.3.title',
    descKey: 'howItWorks.vap.steps.3.description',
    icon: (
      <svg viewBox="0 0 24 24" className="w-full h-full" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
      </svg>
    )
  }
]

const ECAPSteps = [
  {
    number: '01',
    titleKey: 'howItWorks.ecap.steps.0.title',
    descKey: 'howItWorks.ecap.steps.0.description',
    icon: (
      <svg viewBox="0 0 24 24" className="w-full h-full" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
      </svg>
    )
  },
  {
    number: '02',
    titleKey: 'howItWorks.ecap.steps.1.title',
    descKey: 'howItWorks.ecap.steps.1.description',
    icon: (
      <svg viewBox="0 0 24 24" className="w-full h-full" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5M9 11.25v1.5M12 9v3.75m3-6v6" />
      </svg>
    )
  },
  {
    number: '03',
    titleKey: 'howItWorks.ecap.steps.2.title',
    descKey: 'howItWorks.ecap.steps.2.description',
    icon: (
      <svg viewBox="0 0 24 24" className="w-full h-full" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m6.75 12l-3-3m0 0l-3 3m3-3v6m-1.5-15H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
      </svg>
    )
  },
  {
    number: '04',
    titleKey: 'howItWorks.ecap.steps.3.title',
    descKey: 'howItWorks.ecap.steps.3.description',
    icon: (
      <svg viewBox="0 0 24 24" className="w-full h-full" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M7.217 10.907a2.25 2.25 0 100 2.186m0-2.186c.18.324.283.696.283 1.093s-.103.77-.283 1.093m0-2.186l9.566-5.314m-9.566 7.5l9.566 5.314m0 0a2.25 2.25 0 103.935 2.186 2.25 2.25 0 00-3.935-2.186zm0-12.814a2.25 2.25 0 103.933-2.185 2.25 2.25 0 00-3.933 2.185z" />
      </svg>
    )
  }
]

// Step with enhanced scroll animations
function ProcessStep({ step, index, isInView, totalSteps = 4 }) {
  const isEven = index % 2 === 0
  const { t } = useTranslation();
  return (
    <motion.div
      initial={{ opacity: 0, x: isEven ? -60 : 60, y: 20 }}
      animate={isInView ? { opacity: 1, x: 0, y: 0 } : {}}
      transition={{
        delay: index * 0.15,
        duration: 0.7,
        ease: [0.25, 0.46, 0.45, 0.94]
      }}
      className="relative flex items-start gap-5"
    >
      {/* Animated connector line */}
      {index < totalSteps - 1 && (
        <motion.div
          initial={{ scaleY: 0 }}
          animate={isInView ? { scaleY: 1 } : {}}
          transition={{ delay: index * 0.15 + 0.3, duration: 0.5, ease: 'easeOut' }}
          className="absolute left-6 top-14 w-0.5 h-full origin-top"
          style={{
            background: 'linear-gradient(to bottom, rgba(200,134,10,0.5), rgba(200,134,10,0.05))',
          }}
        />
      )}

      {/* Glowing number circle */}
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={isInView ? { scale: 1, rotate: 0 } : {}}
        transition={{ delay: index * 0.1, duration: 0.5, type: 'spring', stiffness: 200 }}
        whileHover={{ scale: 1.1, boxShadow: '0 0 25px rgba(200,134,10,0.6)' }}
        className="relative flex-shrink-0 w-12 h-12 rounded-2xl bg-gradient-to-br from-gold-500 to-amber-600 flex items-center justify-center shadow-[0_0_20px_rgba(200,134,10,0.3)]"
      >
        <span className="text-black font-black text-sm">{step.number}</span>
        {/* Ring pulse on hover */}
        <div className="absolute inset-0 rounded-2xl border-2 border-gold-400/0 hover:border-gold-400/40 transition-all duration-300" />
      </motion.div>

      {/* Content */}
      <motion.div
        className="flex-grow pt-1 pb-8"
        whileHover={{ x: 4 }}
        transition={{ duration: 0.2 }}
      >
        <div className="flex items-center gap-3 mb-2">
          <div className="w-8 h-8 text-gold-400">{step.icon}</div>
          <h4 className="text-xl font-bold text-cream">{t(step.titleKey)}</h4>
        </div>
        <p className="text-cream/50 text-base md:text-lg leading-relaxed">{t(step.descKey)}</p>
      </motion.div>
    </motion.div>
  )
}

function ProductProcess({ titleKey, subtitleKey, steps, productIndex }) {
  const [ref, inView] = useScrollReveal(0.1)
  const isEven = productIndex % 2 === 0
  const { t } = useTranslation();
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: productIndex * 0.15 }}
      className="glass-card p-8 gold-border h-full flex flex-col"
    >
      <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gold-500/20">
        <motion.div
          initial={{ scale: 0 }}
          animate={inView ? { scale: 1 } : {}}
          transition={{ delay: productIndex * 0.15 + 0.2, type: 'spring', stiffness: 200 }}
          className="w-10 h-10 rounded-xl bg-gold-500/10 flex items-center justify-center"
        >
          {productIndex === 0 ? (
            <svg viewBox="0 0 24 24" className="w-5 h-5 text-gold-400" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" className="w-5 h-5 text-gold-400" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5M9 11.25v1.5M12 9v3.75m3-6v6" />
            </svg>
          )}
        </motion.div>
        <div>
          <motion.h3
            initial={{ opacity: 0, x: -10 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: productIndex * 0.15 + 0.3 }}
            className="text-xl font-bold text-cream"
          >
            {t(titleKey)}
          </motion.h3>
          <p className="text-gold-400 text-xs">{t(subtitleKey)}</p>
        </div>
      </div>

      <div className="space-y-0 flex-1">
        {steps.map((step, i) => (
          <ProcessStep
            key={step.number}
            step={step}
            index={i}
            isInView={inView}
            totalSteps={steps.length}
          />
        ))}
      </div>
    </motion.div>
  )
}

export default function HowItWorks() {
  const { t } = useTranslation();
  const [ref, inView] = useScrollReveal(0.2)

  return (
    <section id="how-it-works" className="relative py-24 overflow-hidden">
      {/* Background with animated gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(180deg, var(--color-bg) 0%, transparent 50%, var(--color-bg) 100%)',
        }}
      />

      {/* Animated background lines */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-px bg-gradient-to-r from-transparent via-gold-500/10 to-transparent"
            style={{ top: `${20 + i * 15}%`, left: 0, right: 0 }}
            initial={{ x: '-100%' }}
            animate={inView ? { x: '100%' } : {}}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              delay: i * 0.3,
              ease: 'linear'
            }}
          />
        ))}
      </div>

      <div ref={ref} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.1 }}
            className="text-gold-400 text-sm tracking-widest uppercase font-medium"
          >
            {t('howItWorks.sectionLabel')}
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-4xl md:text-5xl font-black text-cream mt-3 mb-4"
          >
            <Trans
              i18nKey="howItWorks.headline"
              values={{ highlight: t('howItWorks.highlight') }}
              components={{ gold: <span className="gold-gradient-text" /> }}
            />
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-cream/50 max-w-2xl mx-auto text-lg"
          >
            {t('howItWorks.description')}
          </motion.p>
        </motion.div>

        {/* Products Grid */}
        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="h-full"
          >
            <ProductProcess
              titleKey='howItWorks.vap.title'
              subtitleKey="howItWorks.vap.subtitle"
              steps={VAPSteps}
              productIndex={0}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.35, duration: 0.7 }}
            className="h-full"
          >
            <ProductProcess
              titleKey='howItWorks.ecap.title'
              subtitleKey="howItWorks.ecap.subtitle"
              steps={ECAPSteps}
              productIndex={1}
            />
          </motion.div>
        </div>
      </div>

      <div className="section-divider mt-20" />
    </section>
  )
}
