"use client";

import Link from 'next/link';
import { useLanguage } from '@/contexts/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="w-full border-t border-slate-800 bg-[#0a0a0a] py-8 relative z-10 mt-auto">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-mono text-xs text-slate-500 tracking-wider text-center md:text-left">
          {t.footer.builtWith}
        </p>
        <div className="flex gap-6 font-mono text-[10px] uppercase tracking-widest text-slate-500">
          <Link href="/impressum" className="hover:text-white transition-colors duration-150">
            [{t.footer.impressum}]
          </Link>
          <Link href="/privacy" className="hover:text-white transition-colors duration-150">
            [{t.footer.privacy}]
          </Link>
        </div>
      </div>
    </footer>
  );
}
