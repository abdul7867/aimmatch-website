import React, { useState, useEffect } from 'react'
import { useTranslation, Trans } from 'react-i18next'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const useScrollReveal = (threshold = 0.2) => {
  const [ref, inView] = useInView({ threshold, triggerOnce: true })
  return [ref, inView]
}

const DecorativePattern = () => (
  <svg viewBox="0 0 600 400" className="absolute inset-0 w-full h-full opacity-10" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* ASSET: Generated decorative SVG background pattern for Contact section */}
    {/* Gold geometric grid */}
    <line x1="0" y1="100" x2="600" y2="100" stroke="#C8860A" strokeWidth="0.5" opacity="0.3"/>
    <line x1="0" y1="200" x2="600" y2="200" stroke="#D4920E" strokeWidth="0.5" opacity="0.3"/>
    <line x1="0" y1="300" x2="600" y2="300" stroke="#F0C040" strokeWidth="0.5" opacity="0.3"/>
    <line x1="100" y1="0" x2="100" y2="400" stroke="#C8860A" strokeWidth="0.5" opacity="0.3"/>
    <line x1="200" y1="0" x2="200" y2="400" stroke="#D4920E" strokeWidth="0.5" opacity="0.3"/>
    <line x1="300" y1="0" x2="300" y2="400" stroke="#F0C040" strokeWidth="0.5" opacity="0.3"/>
    <line x1="400" y1="0" x2="400" y2="400" stroke="#D4920E" strokeWidth="0.5" opacity="0.3"/>
    <line x1="500" y1="0" x2="500" y2="400" stroke="#C8860A" strokeWidth="0.5" opacity="0.3"/>
    {/* Corner triangles */}
    <polygon points="0,0 100,0 0,100" fill="#C8860A" opacity="0.1"/>
    <polygon points="600,0 500,0 600,100" fill="#F0C040" opacity="0.1"/>
    <polygon points="0,400 100,400 0,300" fill="#D4920E" opacity="0.1"/>
    <polygon points="600,400 500,400 600,300" fill="#C8860A" opacity="0.1"/>
    {/* Center hexagon */}
    <polygon points="300,150 350,175 350,225 300,250 250,225 250,175" stroke="#FFD700" strokeWidth="1" fill="none" opacity="0.4"/>
    <polygon points="300,165 340,182 340,218 300,235 260,218 260,182" stroke="#F0C040" strokeWidth="0.5" fill="none" opacity="0.3"/>
    {/* Scattered circles */}
    <circle cx="50" cy="200" r="20" stroke="#C8860A" strokeWidth="0.5" fill="none" opacity="0.3"/>
    <circle cx="550" cy="150" r="30" stroke="#FFD700" strokeWidth="0.5" fill="none" opacity="0.2"/>
    <circle cx="100" cy="350" r="15" stroke="#D4920E" strokeWidth="0.5" fill="none" opacity="0.3"/>
    <circle cx="500" cy="300" r="25" stroke="#F0C040" strokeWidth="0.5" fill="none" opacity="0.2"/>
  </svg>
)

const inputClass = (hasError) => `
  w-full bg-black/50 border rounded-xl px-4 py-3 text-cream placeholder-cream/30
  focus:outline-none focus:ring-2 focus:ring-gold-500/50 focus:border-gold-400
  transition-all duration-300 gold-border
  ${hasError ? 'border-red-500/50' : ''}
`

export default function Contact() {
  const { t } = useTranslation();
  const [ref, inView] = useScrollReveal(0.2)
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const WHATSAPP_NUMBER = '+919845172694' // format: countrycode + number (no +, no spaces)
  const SALES_EMAIL = 'contact@aimmatch.com'
  const SHEETS_ENDPOINT = import.meta?.env?.VITE_CONTACT_SHEETS_ENDPOINT || ''
  const isDev = import.meta?.env?.DEV

  // #region agent log
  useEffect(() => {
    const raw = import.meta.env.VITE_CONTACT_SHEETS_ENDPOINT
    const viteKeys = Object.keys(import.meta.env).filter((k) => k.startsWith('VITE_'))
    fetch('http://127.0.0.1:7830/ingest/34a1b166-6cb3-43f4-aee9-a0275707e34d', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Debug-Session-Id': '717e02' },
      body: JSON.stringify({
        sessionId: '717e02',
        location: 'Contact.jsx:useEffect',
        message: 'import.meta.env snapshot (Contact mount)',
        data: {
          mode: import.meta.env.MODE,
          dev: import.meta.env.DEV,
          rawType: typeof raw,
          rawLen: typeof raw === 'string' ? raw.length : -1,
          rawTruthy: !!raw,
          firstCharCode: typeof raw === 'string' && raw.length ? raw.charCodeAt(0) : null,
          viteKeyCount: viteKeys.length,
          viteKeyNames: viteKeys,
          sheetsEndpointConstLen: SHEETS_ENDPOINT.length,
        },
        timestamp: Date.now(),
        runId: 'pre-fix',
        hypothesisId: 'A,B,C,D',
      }),
    }).catch(() => {})
  }, [])
  // #endregion

  const getValidationErrors = (data) => {
    const newErrors = {}
    if (!data.name?.trim()) newErrors.name = t('contact.errors.nameRequired')
    if (!data.email?.trim()) {
      newErrors.email = t('contact.errors.emailRequired')
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      newErrors.email = t('contact.errors.emailInvalid')
    }
    if (!data.message?.trim()) newErrors.message = t('contact.errors.messageRequired')
    return newErrors
  }

  const validate = () => {
    const newErrors = getValidationErrors(formData)
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const buildWhatsAppUrl = (data) => {
    const lines = [
      'New Contact Query',
      '',
      `Name: ${data.name || '-'}`,
      `Email: ${data.email || '-'}`,
      `Phone: ${data.phone || '-'}`,
      '',
      'Message:',
      data.message || '-',
      '',
      `Source: ${typeof window !== 'undefined' ? window.location.href : ''}`.trim(),
    ].filter(Boolean)

    const text = encodeURIComponent(lines.join('\n'))
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`
  }

  const buildMailtoUrl = (data) => {
    const subject = encodeURIComponent(`New Contact Query: ${data.name || 'Website'}`)
    const lines = [
      'New Contact Query',
      '',
      `Name: ${data.name || '-'}`,
      `Email: ${data.email || '-'}`,
      `Phone: ${data.phone || '-'}`,
      '',
      'Message:',
      data.message || '-',
      '',
      `Source: ${typeof window !== 'undefined' ? window.location.href : ''}`.trim(),
    ].filter(Boolean)
    const body = encodeURIComponent(lines.join('\n'))
    console.log(`mailto:${SALES_EMAIL}?subject=${subject}&body=${body}`)
    return `mailto:${SALES_EMAIL}?subject=${subject}&body=${body}`
  }

  const postToGoogleSheet = async (data) => {
    if (!SHEETS_ENDPOINT) {
      // #region agent log
      fetch('http://127.0.0.1:7830/ingest/34a1b166-6cb3-43f4-aee9-a0275707e34d', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Debug-Session-Id': '717e02' },
        body: JSON.stringify({
          sessionId: '717e02',
          location: 'Contact.jsx:postToGoogleSheet',
          message: 'skipped: empty SHEETS_ENDPOINT',
          data: {
            directRawLen:
              typeof import.meta.env.VITE_CONTACT_SHEETS_ENDPOINT === 'string'
                ? import.meta.env.VITE_CONTACT_SHEETS_ENDPOINT.length
                : -1,
          },
          timestamp: Date.now(),
          runId: 'pre-fix',
          hypothesisId: 'E',
        }),
      }).catch(() => {})
      // #endregion
      return { ok: false, skipped: true }
    }
    // text/plain avoids CORS preflight; Apps Script still reads JSON from e.postData.contents
    const payload = JSON.stringify({
      name: data.name || '',
      email: data.email || '',
      phone: data.phone || '',
      message: data.message || '',
      source: typeof window !== 'undefined' ? window.location.href : '',
      submittedAt: new Date().toISOString(),
    })
    const res = await fetch(SHEETS_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain' },
      body: payload,
    })
    // #region agent log
    fetch('http://127.0.0.1:7830/ingest/34a1b166-6cb3-43f4-aee9-a0275707e34d', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Debug-Session-Id': '717e02' },
      body: JSON.stringify({
        sessionId: '717e02',
        location: 'Contact.jsx:postToGoogleSheet',
        message: 'fetch Apps Script completed',
        data: { ok: res.ok, status: res.status, type: res.type },
        timestamp: Date.now(),
        runId: 'post-fix',
        hypothesisId: 'CORS',
      }),
    }).catch(() => {})
    // #endregion
    if (!res.ok) {
      const text = await res.text().catch(() => '')
      throw new Error(text || `Request failed (${res.status})`)
    }
    return { ok: true }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return

    setSubmitError('')
    setIsSubmitting(true)

    postToGoogleSheet(formData)
      .then((result) => {
        if (result?.skipped) {
          setSubmitError(t('contact.form.errorSheetsNotConfigured'))
          return
        }
        setSubmitted(true)
        setFormData({ name: '', email: '', phone: '', message: '' })
      })
      .catch((err) => {
        setSubmitError(err?.message || 'Failed to submit. Please try again.')
      })
      .finally(() => setIsSubmitting(false))
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: undefined }))
    }
    if (submitError) setSubmitError('')
  }

  return (
    <section id="contact" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b " />
      <div className="relative">
        <DecorativePattern />
      </div>

      <div ref={ref} className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-gold-400 text-sm tracking-widest uppercase font-medium">{t("contact.sectionLabel")}</span>
          <h2 className="text-4xl md:text-5xl font-black text-cream mt-3 mb-4">
            <Trans
              i18nKey="contact.headline"
              values={{ highlight: t('contact.highlight') }}
              components={{ gold: <span className="gold-gradient-text" /> }}
            />
          </h2>
          <p className="text-cream/50 max-w-xl mx-auto text-lg">
            {t('contact.description')}
          </p>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="glass-card p-8 gold-border"
        >
          {submitted ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gold-500/20 flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-8 h-8 text-gold-400" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-cream mb-2">{t('contact.form.successTitle')}</h3>
              <p className="text-cream/50">{t('contact.form.successText')}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid md:grid-cols-2 gap-5">
                {/* Name */}
                <div>
                  <label className="block text-cream/80 text-sm font-medium mb-1.5" htmlFor="name">{t("contact.form.nameLabel")}</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder={t("contact.form.namePlaceholder")}
                    className={inputClass(!!errors.name)}
                  />
                  {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                </div>

                {/* Email */}
                <div>
                  <label className="block text-cream/80 text-sm font-medium mb-1.5" htmlFor="email">{t("contact.form.emailLabel")}</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder={t("contact.form.emailPlaceholder")}
                    className={inputClass(!!errors.email)}
                  />
                  {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                </div>
              </div>

              {/* Phone */}
              <div>
                <label className="block text-cream/80 text-sm font-medium mb-1.5" htmlFor="phone">{t("contact.form.phoneLabel")} <span className="text-cream/30">{t("contact.form.phoneOptional")}</span></label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder={t("contact.form.phonePlaceholder")}
                  className={inputClass(false)}
                />
              </div>

              {/* Message */}
              <div>
                <label className="block text-cream/80 text-sm font-medium mb-1.5" htmlFor="message">{t("contact.form.messageLabel")}</label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder={t("contact.form.messagePlaceholder")}
                  className={`${inputClass(!!errors.message)} resize-none`}
                />
                {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message}</p>}
              </div>

              {submitError && (
                <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
                  {submitError}
                </div>
              )}

              {/* {isDev && (
                <div className="rounded-xl border border-cream/10 bg-black/30 px-4 py-3 text-xs text-cream/60">
                  Sheets endpoint detected:{' '}
                  <span className="text-cream/80">
                    {SHEETS_ENDPOINT ? `${SHEETS_ENDPOINT.slice(0, 40)}…` : '(empty)'}
                  </span>
                </div>
              )} */}

              {/* Submit */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 rounded-xl font-bold text-black gold-gradient-bg hover:opacity-90 transition-all duration-300 shadow-gold-glow hover:shadow-gold-glow-lg text-lg relative overflow-hidden group disabled:opacity-60 disabled:cursor-not-allowed"
              >
                <span className="relative z-10">{isSubmitting ? t('contact.form.submitting') : t('contact.form.submit')}</span>
                <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-gold-200 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </button>

              {/* Separate actions */}
              <div className="grid sm:grid-cols-2 gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    if (!validate()) return
                    const url = buildWhatsAppUrl(formData)
                    window.open(url, '_blank', 'noopener,noreferrer')
                  }}
                  className="w-full py-3 rounded-xl font-semibold text-cream border border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/15 transition-all duration-300"
                >
                  WhatsApp
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (!validate()) return

                    // alert(buildMailtoUrl(formData))
                    // window.location.href = buildMailtoUrl(formData)
                    const url = buildMailtoUrl(formData)
                    // Create a temporary <a> element and simulate click to open mail application
                    const link = document.createElement('a')
                    link.mailto = url
                    link.style.display = 'none'
                    document.body.appendChild(link)
                    link.click()
                    document.body.removeChild(link)
            
                  }}
                  className="w-full py-3 rounded-xl font-semibold text-cream border border-sky-500/30 bg-sky-500/10 hover:bg-sky-500/15 transition-all duration-300 text-center"
                >
                  Email
                </button>
              </div>
            </form>
          )}
        </motion.div>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="grid md:grid-cols-2 gap-6 mt-8"
        >
          {[
            { label: t('contact.form.email'), value: SALES_EMAIL, icon: (
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
              </svg>
            )},
            { label: 'Phone', value: `+91 98451 72694`, icon: (
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
              </svg>
            )}
          ].map((item) => (
            <div key={item.label} className="glass-card p-4 gold-border flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-gold-500/10 flex items-center justify-center text-gold-400 flex-shrink-0">
                {item.icon}
              </div>
              <div>
                <p className="text-cream/40 text-xs uppercase tracking-wider">{item.label}</p>
                <p className="text-cream font-medium">{item.value}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="section-divider mt-20" />
    </section>
  )
}
