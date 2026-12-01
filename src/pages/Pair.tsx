import { useTranslation } from 'react-i18next';

export default function Pair() {
  const { t } = useTranslation();
  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold">{t('pair.title')}</h1>
    </main>
  );
}
