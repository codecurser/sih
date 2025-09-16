import { useRouter } from 'next/router';

export default function LanguageSwitcher() {
  const router = useRouter();
  const { locale, pathname, asPath, query } = router;
  const toggle = () => {
    const next = locale === 'en' ? 'hi' : 'en';
    router.push({ pathname, query }, asPath, { locale: next });
  };
  return (
    <button onClick={toggle} className="px-2 py-1 border rounded">
      {locale === 'en' ? 'हिंदी' : 'EN'}
    </button>
  );
}
