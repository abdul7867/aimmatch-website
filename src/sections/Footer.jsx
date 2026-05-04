import React from 'react'
import { useTranslation } from 'react-i18next'

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
    {/* ASSET: Generated gold LinkedIn icon */}
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
)

const TwitterIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
    {/* ASSET: Generated gold Twitter/X icon */}
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
)

const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
    {/* ASSET: Generated gold GitHub icon */}
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
  </svg>
)



export default function Footer() {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear()
  const footerLinks = {
    [t('footer.products')]: [
      <a /* i18n: vapLink */ href="https://vap.aimmatch.com" target="_blank" rel="noopener noreferrer" className="text-cream/40 hover:text-gold-400 text-sm transition-colors duration-300">VAP — vap.aimmatch.com</a>,
      <a href="https://ecap.aimmatch.com" target="_blank" rel="noopener noreferrer" className="text-cream/40 hover:text-gold-400 text-sm transition-colors duration-300">ECAP — ecap.aimmatch.com</a>
    ],
    [t('footer.company')]: [t('footer.aboutXlbyte'), t('footer.careers'), t('footer.pressMedia')],
    [t('footer.resources')]: [t('footer.documentation'), t('footer.caseStudies'), t('footer.support')],
    [t('footer.legal')]: [t('footer.privacyPolicy'), t('footer.termsOfService'), t('footer.cookiePolicy')]
  }
  return (
    <footer className="relative border-t" style={{ backgroundColor: 'var(--color-bg)', borderColor: 'var(--color-border)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer */}
        <div className="py-16 grid md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/aimmatch-logo-transparent.png"
                alt="AIMatch"
                className="h-10 w-auto"
                onError={(e) => { e.target.style.display = 'none' }}
              />
            </div>
            <p className="text-base md:text-lg leading-relaxed mb-6 text-cream/40 max-w-xs">
              {t('footer.tagline')}.
            </p> 
            {/* Social Links */}
            <div className="flex items-center gap-3">
              {[
                { Icon: LinkedInIcon, href: 'https://www.linkedin.com/company/aimmatch/', label: 'LinkedIn' },
                // { Icon: TwitterIcon, href: '#', label: 'Twitter' },
                // { Icon: GitHubIcon, href: '#', label: 'GitHub' }
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 rounded-xl border border-gold-500/20 flex items-center justify-center text-cream/40 hover:text-gold-400 hover:border-gold-400/50 hover:bg-gold-500/5 transition-all duration-300"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className={`font-semibold mb-4 text-sm uppercase tracking-wider ${category === t('footer.company') ? 'text-gold-400' : 'text-cream'}`}>{category}</h4>
              <ul className="space-y-2.5">
                {links.map((link, i) => (
                  <li key={i}>
                    {typeof link === 'string' ? (
                      <a
                        href="#"
                        className="text-cream/40 hover:text-gold-400 text-xs md:text-base transition-colors duration-300"
                      >
                        {link}
                      </a>
                    ) : link}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-gold-500/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-cream/30 text-sm">
            {t('footer.copyright', { year: currentYear })}
          </p>
          <p className="text-cream/20 text-xs">
            {t('footer.motto')}
          </p>
        </div>
      </div>
    </footer>
  )
}
