import { useTranslation } from 'react-i18next';
import { useTheme } from '../contexts/ThemeContext';

const OPTIONS = [
  { value: 'light', darkIcon: false, labelKey: 'themeSwitcher.light' },
  { value: 'dark',  darkIcon: true,  labelKey: 'themeSwitcher.dark'  },
  { value: 'system', darkIcon: null,  labelKey: 'themeSwitcher.system' },
];

export default function ThemeSwitcher() {
  const { t } = useTranslation();
  const { themeMode, setMode } = useTheme();

  return (
    <div className="flex items-center gap-1 bg-black/40 border border-gold-500/20 rounded-full p-0.5">
      {OPTIONS.map(({ value, labelKey }) => (
        <button
          key={value}
          onClick={() => setMode(value)}
          title={t(labelKey)}
          aria-label={t(labelKey)}
          className={`
            px-2.5 py-1.5 rounded-full text-xs font-bold transition-all duration-200
            ${themeMode === value
              ? 'bg-[var(--color-primary)] text-white shadow-sm'
              : 'text-gold-400/60 hover:text-gold-400'
            }
          `}
        >
          {value === 'light' && '☀️'}
          {value === 'dark'  && '🌙'}
          {value === 'system' && '💻'}
        </button>
      ))}
    </div>
  );
}
