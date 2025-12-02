'use client';

import { useState } from 'react';
import { FiGlobe } from 'react-icons/fi';
import { useI18n } from '@/contexts/I18nProvider';

interface Language {
  code: string;
  name: string;
  flag: string;
}

const languages: Language[] = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' }
];

export default function LanguageSelector() {
  const { locale, setLocale } = useI18n();

  const handleLanguageChange = (languageCode: string) => {
    console.log('Changing language to:', languageCode);
    setLocale(languageCode as any);
  };

  return (
    <div className="bg-black/60 border border-cyan-400/30 rounded-xl p-4 backdrop-blur-xl">
      <div className="flex items-center space-x-2 mb-3">
        <FiGlobe className="h-5 w-5 text-cyan-400" />
        <h3 className="text-cyan-400 font-mono text-sm font-black">SELECT LANGUAGE</h3>
      </div>
      
      <div className="space-y-2">
        {languages.map((language) => (
          <button
            key={language.code}
            onClick={() => handleLanguageChange(language.code)}
            className={`w-full flex items-center space-x-3 p-3 rounded-lg border transition-all duration-200 ${
              locale === language.code 
                ? 'bg-cyan-400/20 border-cyan-400 text-cyan-300' 
                : 'bg-black/40 border-cyan-400/30 text-cyan-400/70 hover:bg-cyan-400/10 hover:border-cyan-400/50 hover:text-cyan-400'
            }`}
          >
            <span className="text-2xl">{language.flag}</span>
            <span className="font-mono text-left flex-1">{language.name}</span>
            {locale === language.code && (
              <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
