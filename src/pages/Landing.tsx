import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { SUPPORTED_LANGUAGES } from '../i18n';

export default function Landing() {
  const { t, i18n } = useTranslation();
  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold">{t('landing.title')}</h1>
      <nav className="mt-4 flex gap-4">
        <Link to="/teacher">{t('landing.teacher')}</Link>
        <Link to="/display">{t('landing.display')}</Link>
        <Link to="/pair">{t('landing.pair')}</Link>
      </nav>
      <div className="mt-6 flex items-center gap-2">
        <span>{t('landing.language')}</span>
        {SUPPORTED_LANGUAGES.map((lng) => (
          <button
            key={lng}
            type="button"
            aria-pressed={i18n.resolvedLanguage === lng}
            onClick={() => void i18n.changeLanguage(lng)}
            className="rounded border px-2 py-1"
          >
            {t(`lang.${lng}`)}
          </button>
        ))}
      </div>
    </main>
  );
}
