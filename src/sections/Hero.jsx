import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3)
}

function useParticleCanvas() {
  const [canvasRef, setCanvasRef] = useState(null)

  useEffect(() => {
    if (!canvasRef) return
    let animationId
    const ctx = canvasRef.getContext('2d')
    const particles = []
    const expandDuration = 3600
    const expandStart = performance.now()
    const numParticles = 170
    const colors = ['#C8860A', '#D4920E', '#F0C040', '#FFD700']

    function buildParticles(w, h) {
      particles.length = 0
      for (let i = 0; i < numParticles; i++) {
        const u0 = 0.02 + Math.random() * 0.18
        const v0 = 0.02 + Math.random() * 0.2
        const u1 = Math.random()
        const v1 = Math.random()
        particles.push({
          u0, v0, u1, v1,
          x: u0 * w, y: v0 * h,
          vx: (Math.random() - 0.5) * 0.8,
          vy: (Math.random() - 0.5) * 0.8,
          radius: Math.random() * 2.5 + 0.8,
          color: colors[Math.floor(Math.random() * colors.length)],
          alpha: Math.random() * 0.6 + 0.15,
          staggerMs: Math.random() * 750,
          expanded: false,
        })
      }
    }

    let time = 0, prevW = 0, prevH = 0

    function animate() {
      const w = canvasRef.width, h = canvasRef.height
      ctx.clearRect(0, 0, w, h)
      time += 0.005
      const now = performance.now()
      particles.forEach((p) => {
        if (!p.expanded) {
          const rawT = (now - expandStart - p.staggerMs) / expandDuration
          const t = easeOutCubic(Math.min(1, Math.max(0, rawT)))
          p.x = (p.u0 + (p.u1 - p.u0) * t) * w
          p.y = (p.v0 + (p.v1 - p.v0) * t) * h
          if (t >= 1) p.expanded = true
        } else {
          p.x += p.vx; p.y += p.vy
          if (p.x < 0) { p.x = 0; p.vx *= -0.8 }
          if (p.x > w) { p.x = w; p.vx *= -0.8 }
          if (p.y < 0) { p.y = 0; p.vy *= -0.8 }
          if (p.y > h) { p.y = h; p.vy *= -0.8 }
        }
        const pulseAlpha = p.alpha * (0.8 + 0.2 * Math.sin(time * 3 + p.x * 0.01))
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius + 1, 0, Math.PI * 2)
        ctx.fillStyle = p.color + Math.floor(pulseAlpha * 0.3 * 255).toString(16).padStart(2, '0')
        ctx.fill()
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fillStyle = p.color + Math.floor(pulseAlpha * 255).toString(16).padStart(2, '0')
        ctx.fill()
        particles.forEach((p2) => {
          if (p === p2) return
          const dx = p.x - p2.x, dy = p.y - p2.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 135) {
            ctx.beginPath()
            ctx.moveTo(p.x, p.y); ctx.lineTo(p2.x, p2.y)
            ctx.strokeStyle = `rgba(200, 134, 10, ${0.12 * (1 - dist / 135)})`
            ctx.lineWidth = 0.6; ctx.stroke()
          }
        })
      })
      animationId = requestAnimationFrame(animate)
    }

    const resize = () => {
      const nw = canvasRef.offsetWidth, nh = canvasRef.offsetHeight
      if (nw <= 0 || nh <= 0) return
      if (prevW > 0 && prevH > 0 && particles.length) {
        const sx = nw / prevW, sy = nh / prevH
        particles.forEach((p) => { if (p.expanded) { p.x *= sx; p.y *= sy } })
      }
      canvasRef.width = nw; canvasRef.height = nh; prevW = nw; prevH = nh
      if (particles.length === 0) buildParticles(nw, nh)
    }

    resize()
    window.addEventListener('resize', resize)
    animate()
    return () => { cancelAnimationFrame(animationId); window.removeEventListener('resize', resize) }
  }, [canvasRef])

  return setCanvasRef
}

export default function Hero() {
  const { t } = useTranslation()
  const canvasRef = useParticleCanvas()

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden" style={{ backgroundColor: 'var(--color-bg)' }}>
      <div className="absolute inset-0 w-full h-full pointer-events-none">
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" style={{ background: 'transparent' }} />
      </div>

      <motion.div className="absolute inset-0 pointer-events-none"
        initial={{ opacity: 1 }} animate={{ opacity: 0 }} transition={{ duration: 3.4, ease: [0.22, 1, 0.36, 1] }}
        style={{ background: 'radial-gradient(ellipse 55% 45% at 12% 18%, rgba(200,134,10,0.2) 0%, rgba(200,134,10,0.06) 42%, transparent 68%)' }} />
      <motion.div className="absolute inset-0 pointer-events-none"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 3.2, ease: 'easeOut', delay: 0.15 }}
        style={{ background: 'radial-gradient(ellipse 140% 90% at 50% 45%, rgba(200,134,10,0.09) 0%, rgba(200,134,10,0.03) 45%, transparent 70%)' }} />

      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-15"
        style={{ background: 'radial-gradient(circle, #C8860A 0%, transparent 70%)', animation: 'float 8s ease-in-out infinite', filter: 'blur(20px)' }} />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-10"
        style={{ background: 'radial-gradient(circle, #FFD700 0%, transparent 70%)', animation: 'float 10s ease-in-out infinite reverse', filter: 'blur(20px)' }} />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: 'easeOut' }}>

          <motion.p className="text-lg md:text-xl tracking-widest uppercase mb-4"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.8 }}
            style={{ color: 'var(--color-accent)' }}>
            {t('hero.tagline')}
          </motion.p>

          <motion.h1 className="text-2xl sm:text-4xl md:text-6xl lg:text-7xl font-semibold mb-6 leading-tight"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}>
            <span style={{ color: 'var(--color-text)' }}>{t('hero.headline').split('.').slice(0, 1).join('.')}.</span>
            <br />
            <span className="gold-gradient-text">{t('hero.headline').split('.').slice(1).join('.').trimStart()}</span>
          </motion.h1>

          <motion.p className="text-base md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7, duration: 0.8 }}
            style={{ color: 'var(--color-text-muted)' }}>
            {t('hero.subheadline', { vap: t('hero.vap'), ecap: t('hero.ecap') })}
          </motion.p>

          <motion.div className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}>
            <a href="#products"
              className="group relative px-8 py-4 gold-gradient-bg text-black font-bold rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-[0_0_40px_rgba(200,134,10,0.5)]">
              <span className="relative z-10">{t('hero.exploreProducts')}</span>
              <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-gold-200 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </a>
            <a href="#about"
              className="px-8 py-4 border font-semibold rounded-2xl transition-all duration-300 gold-border"
              style={{ borderColor: 'var(--color-border)', color: 'var(--color-accent)' }}>
              {t('hero.learnMore')}
            </a>
          </motion.div>

          <motion.div className="grid grid-cols-3 gap-8 mt-20 max-w-2xl mx-auto"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ delay: 1.1, duration: 0.8 }}>
            {[
              { value: t('hero.stat1Value'), label: t('hero.stat1Label') },
              { value: t('hero.stat2Value'), label: t('hero.stat2Label') },
              { value: t('hero.stat3Value'), label: t('hero.stat3Label') },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl md:text-4xl font-black gold-gradient-text mb-1">{stat.value}</div>
                <div className="text-xs md:text-sm tracking-wide uppercase" style={{ color: 'var(--color-text-dim)' }}>{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      <motion.div className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }} transition={{ duration: 2, repeat: Infinity }}>
        <div className="w-6 h-10 border-2 rounded-full flex justify-center pt-2" style={{ borderColor: 'var(--color-border)' }}>
          <div className="w-1.5 h-3 rounded-full" style={{ backgroundColor: 'var(--color-accent)', animation: 'pulseGold 2s infinite' }} />
        </div>
      </motion.div>

      <style>{`
        @keyframes float { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-20px); } }
        @keyframes pulseGold { 0%, 100% { opacity: 1; } 50% { opacity: 0.3; } }
      `}</style>
    </section>
  )
}
