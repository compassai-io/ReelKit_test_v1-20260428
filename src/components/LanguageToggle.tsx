"use client";

import { useLanguage } from '@/contexts/LanguageContext';

export default function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="fixed top-6 right-6 z-50 flex items-center gap-0 border border-slate-800 bg-[#0a0a0a] p-1 shadow-2xl">
      <button
        onClick={() => setLanguage('en')}
        className={`px-3 py-1 font-mono text-[10px] uppercase tracking-widest transition-all duration-150 rounded-none ${
          language === 'en' ? 'bg-white text-black font-bold' : 'text-slate-500 hover:text-slate-300'
        }`}
      >
        EN
      </button>
      <button
        onClick={() => setLanguage('de')}
        className={`px-3 py-1 font-mono text-[10px] uppercase tracking-widest transition-all duration-150 rounded-none ${
          language === 'de' ? 'bg-white text-black font-bold' : 'text-slate-500 hover:text-slate-300'
        }`}
      >
        DE
      </button>
    </div>
  );
}
