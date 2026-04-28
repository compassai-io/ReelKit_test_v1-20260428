"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { dictionaries, Language, Dictionary } from '@/i18n/dictionaries';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Dictionary;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const savedLang = localStorage.getItem('reelkit-lang') as Language;
    if (savedLang && (savedLang === 'en' || savedLang === 'de')) {
      setLanguage(savedLang);
    } else {
      // Check browser preference
      if (navigator.language.startsWith('de')) {
        setLanguage('de');
      }
    }
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) {
      localStorage.setItem('reelkit-lang', language);
      document.documentElement.lang = language;
    }
  }, [language, mounted]);

  const value = {
    language,
    setLanguage,
    t: dictionaries[language] || dictionaries.en,
  };

  // Prevent hydration mismatch by not rendering until mounted
  if (!mounted) {
    return <>{children}</>; 
    // Wait, if we return children, it will render without context. 
    // Let's render children with default EN context to allow SSR to work, 
    // but the client will take over once mounted.
  }

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    // Return a default fallback if used outside provider (e.g. during SSR before hydration)
    return {
      language: 'en' as Language,
      setLanguage: () => {},
      t: dictionaries.en,
    };
  }
  return context;
}
