import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from './LanguageSwitcher';
import ThemeSwitcher from './ThemeSwitcher';

const Logo = () => (
  <svg viewBox="0 0 140 45" className="h-12 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* AIMatch letter-based mark: A and M forming geometric shape */}
    <g>
      {/* Letter A */}
      <path d="M 8 10 L 16 26" stroke="#C8860A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M 24 10 L 16 26" stroke="#C8860A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      <line x1="12" y1="18" x2="20" y2="18" stroke="#F0C040" strokeWidth="1.8" strokeLinecap="round"/>
    </g>
    {/* Letter M - Closer spacing */}
    <g transform="translate(28, 0)">
      <path d="M 4 26 L 4 10" stroke="#C8860A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M 4 10 L 12 19 L 20 10" stroke="#C8860A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M 20 10 L 20 26" stroke="#C8860A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    </g>
    {/* Wordmark */}
    <text x="0" y="40" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="700" fill="#C8860A" letterSpacing="0.5">AIMMATCH</text>
  </svg>
);

const TRANSPARENT_LOGO_SRC = '/aimmatch-logo-transparent.png';

export default function Navbar() {
  const { t } = useTranslation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);
  const onLogoError = useCallback(() => setLogoFailed(true), []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t('nav.about'),        href: '#about' },
    { name: t('nav.products'),     href: '#products' },
    { name: t('nav.services'),     href: '#services' },
    { name: t('nav.howItWorks'),   href: '#how-it-works' },
    { name: t('nav.features'),     href: '#features' },
    { name: t('nav.contact'),      href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${!scrolled ? 'backdrop-blur-md' : ''}`}
      style={{
        backgroundColor: scrolled
          ? 'var(--color-nav-bg)'
          : 'color-mix(in srgb, var(--color-nav-bg) 88%, transparent)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center" aria-label="AIMatch home">
            {/* Drop aimmatch-logo-transparent.png into public/ to use it; otherwise the inline SVG Logo is shown. */}
            {!logoFailed ? (
              <img
                src={TRANSPARENT_LOGO_SRC}
                alt="AIMatch Logo"
                className="h-12 w-auto object-contain"
                onError={onLogoError}
              />
            ) : (
              <Logo />
            )}
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-medium transition-colors duration-300 text-sm tracking-wide"
                style={{ color: 'var(--color-text-muted)' }}
                onMouseEnter={e => e.target.style.color = 'var(--color-accent)'}
                onMouseLeave={e => e.target.style.color = 'var(--color-text-muted)'}
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Right controls: language + theme */}
          <div className="hidden md:flex items-center gap-3">
            <LanguageSwitcher />
            <ThemeSwitcher />
            <a
              href="#contact"
              className="px-5 py-2.5 gold-gradient-bg text-black font-semibold rounded-xl hover:opacity-90 transition-opacity duration-300 text-sm shadow-gold-glow"
            >
              {t('nav.getStarted')}
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2"
            style={{ color: 'var(--color-text)' }}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          className="md:hidden border-t"
          style={{ backgroundColor: 'var(--color-nav-bg)', borderColor: 'var(--color-border)' }}
        >
          <div className="px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="block font-medium py-2"
                style={{ color: 'var(--color-text-muted)' }}
                onClick={() => setMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <div className="flex items-center gap-3 pt-2">
              <LanguageSwitcher />
              <ThemeSwitcher />
            </div>
            <a
              href="#contact"
              className="block text-center px-6 py-3 gold-gradient-bg text-black font-semibold rounded-xl"
              onClick={() => setMenuOpen(false)}
            >
              {t('nav.getStarted')}
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
