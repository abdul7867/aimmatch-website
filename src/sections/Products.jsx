import { useRef } from 'react';
import { useTranslation, Trans } from 'react-i18next';
import { motion, useInView, useAnimation, useMotionValue, useTransform, animate } from 'framer-motion';
import { useEffect, useState } from 'react';

function Counter({ target, suffix = '', prefix = '' }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const count = useMotionValue(0);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, target, { duration: 2, ease: 'easeOut' });
      const unsubscribe = count.on('change', (v) => setDisplay(Math.round(v)));
      return () => { controls.stop(); unsubscribe(); };
    }
  }, [isInView, target, count]);

  return <span ref={ref}>{prefix}{display.toLocaleString()}{suffix}</span>;
}

function VideoPlayer({ src }) {
  return (
    <div className="relative w-full rounded-2xl overflow-hidden shadow-2xl" style={{ background: 'linear-gradient(135deg, #1a1a1a 0%, #0d0d0d 100%)' }}>
      {/* Browser frame */}
      <div className="flex items-center gap-2 px-4 py-3 bg-zinc-800 border-b border-zinc-700">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500"/>
          <div className="w-3 h-3 rounded-full bg-yellow-500"/>
          <div className="w-3 h-3 rounded-full bg-green-500"/>
        </div>
        <div className="flex-1 mx-4">
          <div className="bg-zinc-700 rounded-md px-3 py-1 text-xs text-zinc-400 text-center">{src}</div>
        </div>
      </div>
      <video
        src={src}
        controls
        className="w-full aspect-video" style={{ backgroundColor: 'var(--color-bg)' }}
        poster="/aimmatch-video-thumbnail.png"
      />
    </div>
  );
}

function ProductShowcase({
  headingKey,
  titleKey,
  subtitle,
  description,
  features,
  stats,
  videoSrc,
  websiteUrl,
  websiteText,
  reverse = false,
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const { t } = useTranslation();

  return (
    <div ref={ref} className={`flex flex-col lg:flex-row gap-12 lg:gap-20 items-center ${reverse ? 'lg:flex-row-reverse' : ''}`}>
      {/* Content */}
      <motion.div
        initial={{ opacity: 0, x: reverse ? 50 : -50 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.7 }}
        className="flex-1"
      >
        <span className="font-semibold tracking-wide text-sm inline-flex flex-wrap items-baseline gap-x-1 gap-y-1" style={{ color: 'var(--color-text-muted)' }}>{subtitle}</span>
        <h3 className="text-3xl md:text-4xl font-bold text-cream mt-2 mb-4">
          <Trans
            i18nKey={headingKey}
            values={{ title: t(titleKey) }}
            components={{ gold: <span className="gold-gradient-text" /> }}
          />
        </h3>
        <p className="text-cream/70 leading-relaxed mb-8 text-base md:text-lg">{description}</p>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.1 }}
              className="text-center"
            >
              <div className="text-2xl md:text-3xl gold-gradient-text font-bold">
                <Counter target={stat.value} suffix={stat.suffix || ''} prefix={stat.prefix || ''} />
              </div>
              <div className="text-xs sm:text-sm md:text-base text-cream/60 mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Feature list */}
        <ul className="space-y-3">
          {features.map((f, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.5 + i * 0.08 }}
              className="flex items-center gap-3 text-cream/80"
            >
              <span className="w-2 h-2 rounded-full bg-gold flex-shrink-0"/>
              <span>{f}</span>
            </motion.li>
          ))}
        </ul>

        {websiteUrl ? (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.9 }}
            className="mt-6"
          >
            <a
              href={websiteUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-gold hover:text-gold-300 transition-colors"
            >
              {websiteText}
              <span aria-hidden className="text-base leading-none">↗</span>
            </a>
          </motion.div>
        ) : null}
      </motion.div>

      {/* Video */}
      <motion.div
        initial={{ opacity: 0, x: reverse ? -50 : 50 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="flex-1 w-full"
      >
        <VideoPlayer src={videoSrc} />
      </motion.div>
    </div>
  );
}

export default function Products() {
  const { t } = useTranslation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="products" className="py-24 px-4" style={{ backgroundColor: 'var(--color-bg)' }}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="text-gold-400 font-semibold tracking-widest uppercase text-sm">{t("products.sectionLabel")}</span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold text-cream mt-4"
          >
            <Trans
              i18nKey="products.headline"
              values={{ highlight: t('products.highlight') }}
              components={{ gold: <span className="gold-gradient-text" /> }}
            />
          </motion.h2>
     
          <p className="text-cream/60 mt-4 max-w-2xl mx-auto text-base md:text-lg">
            {t('products.description')}
          </p>
        </motion.div>

        <div className="space-y-32">
          {/* VAP */}
          <ProductShowcase
            headingKey="products.vap.heading"
            titleKey="products.vap.title"
            subtitle={
              <>
                <Trans i18nKey="products.vap.subtitleLead" components={{ gold: <span className="gold-gradient-text" /> }} />
                <span aria-hidden>—</span>
                <span className="gold-gradient-text uppercase tracking-widest">{t('products.vap.highlight')}</span>
              </>
            }
            description={t("products.vap.description")}
            features={[
              // t(`products.vap.features.0`),
              t(`products.vap.features.2`),
              t(`products.vap.features.1`),
              t(`products.vap.features.3`), 
              // t(`products.vap.features.4`),
              // t(`products.vap.features.5`),
              t(`products.vap.features.6`),
            ]}
            stats={[
              { value: 50, suffix: '+', label: t('products.vap.stats.companies') },
              { value: 2, suffix: 'K+', label: t('products.vap.stats.assessments') },
              { value: 94, suffix: '%', label: t('products.vap.stats.accuracy') },
            ]}
            videoSrc="/VAP-demo.mp4"
            websiteUrl="https://vap.aimmatch.com"
            websiteText="Visit VAP"
          />

          {/* ECAP */}
          <ProductShowcase
            headingKey="products.ecap.heading"
            titleKey="products.ecap.title"
            subtitle={
              <>
                <Trans i18nKey="products.ecap.subtitleLead" components={{ gold: <span className="gold-gradient-text" /> }} />
                <span aria-hidden>—</span>
                <span className="gold-gradient-text uppercase tracking-widest">{t('products.ecap.highlight')}</span>
              </>
            }
            description={t("products.ecap.description")}
            features={[
              t(`products.ecap.features.0`),
              t(`products.ecap.features.1`),
              // t(`products.ecap.features.2`),
              t(`products.ecap.features.3`),
              // t(`products.ecap.features.4`),
              // t(`products.ecap.features.5`),
              t(`products.ecap.features.6`),
            ]}
            stats={[
              { value: 100, suffix: '+', label: t('products.ecap.stats.projects') },
              { value: 15, suffix: '+', label: t('products.ecap.stats.reportTypes') },
              { value: 85, suffix: '%', label: t('products.ecap.stats.timeSaved') },
            ]}
            videoSrc="/ECAP-demo.mp4"
            websiteUrl="https://ecap.aimmatch.com"
            websiteText="Visit ECAP"
            reverse={true}
          />
        </div>
      </div>
    </section>
  );
}
