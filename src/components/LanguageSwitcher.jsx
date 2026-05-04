import { useTranslation } from 'react-i18next';

const LANGS = [
  { code: 'en', labelKey: 'languageSwitcher.en' },
  { code: 'de', labelKey: 'languageSwitcher.de' },
  { code: 'hi', labelKey: 'languageSwitcher.hi' },
  { code: 'ar', labelKey: 'languageSwitcher.ar' },
];

export default function LanguageSwitcher() {
  const { i18n, t } = useTranslation();

  return (
    <div className="flex items-center gap-1 bg-black/40 border border-gold-500/20 rounded-full p-0.5">
      {LANGS.map(({ code, labelKey }) => (
        <button
          key={code}
          onClick={() => i18n.changeLanguage(code)}
          className={`
            min-w-9 inline-flex items-center justify-center px-2 py-1 rounded-full text-xs font-bold transition-colors duration-200
            ${i18n.language === code
              ? 'bg-[var(--color-primary)] text-white'
              : 'text-gold-400/60 hover:text-gold-400'
            }
          `}
          aria-label={t(labelKey)}
          title={t(labelKey)}
        >
          {t(labelKey)}
        </button>
      ))}
    </div>
  );
}
