'use client';

import { useRouter, usePathname } from 'next/navigation';
import { useLocale } from 'next-intl';
import { Locale, locales } from '../i18n';

export function useLanguageSwitcher() {
  const router = useRouter();
  const pathname = usePathname();
  const locale = useLocale() as Locale;

  const switchLanguage = (newLocale: Locale) => {
    // Get the current pathname without the locale prefix
    const pathnameWithoutLocale = pathname.replace(`/${locale}`, '') || '/';
    
    // Navigate to the same page with the new locale
    router.push(`/${newLocale}${pathnameWithoutLocale}`);
  };

  const getCurrentLanguage = () => locale;

  const getAvailableLanguages = () => locales;

  return {
    currentLanguage: getCurrentLanguage(),
    availableLanguages: getAvailableLanguages(),
    switchLanguage
  };
}
