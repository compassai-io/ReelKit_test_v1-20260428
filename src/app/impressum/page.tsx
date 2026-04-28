"use client";

import { useLanguage } from '@/contexts/LanguageContext';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function Impressum() {
  const { language } = useLanguage();
  const isDe = language === 'de';

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-slate-50 font-sans px-4 py-20 relative overflow-hidden">
      <div className="max-w-3xl mx-auto relative z-10">
        <Link href="/" className="font-mono text-[10px] uppercase tracking-widest text-slate-500 hover:text-white transition-colors mb-12 block">
          ← BACK_TO_SYSTEM
        </Link>
        
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-12"
        >
          <div className="border-b border-slate-800 pb-8">
            <h1 className="font-black text-4xl uppercase tracking-tighter mb-4">Impressum</h1>
            <p className="font-mono text-xs text-slate-400">
              {isDe ? 'Angaben gemäß § 5 TMG' : 'Information according to § 5 TMG'}
            </p>
          </div>

          <div className="space-y-8 font-sans text-slate-300 leading-relaxed">
            <section className="p-6 border border-slate-800 bg-black/50 rounded-none">
              <h2 className="font-bold text-white mb-4 uppercase tracking-tight">
                {isDe ? 'Anbieter' : 'Provider'}
              </h2>
              <p>CompassAI</p>
              <p>{isDe ? 'Einzelunternehmer (Kleinunternehmer i.S.d. § 19 UStG)' : 'Sole Proprietor (Small Business acc. to § 19 UStG)'}</p>
              <br />
              <p>c/o IP Management #8281</p>
              <p>Ludwig-Erhard-Straße 18</p>
              <p>20459 Hamburg</p>
              <p>{isDe ? 'Deutschland' : 'Germany'}</p>
            </section>

            <section className="p-6 border border-slate-800 bg-black/50 rounded-none">
              <h2 className="font-bold text-white mb-4 uppercase tracking-tight">
                {isDe ? 'Kontakt' : 'Contact'}
              </h2>
              <p>{isDe ? 'Telefon' : 'Phone'}: +49 176 24715022</p>
              <p>E-Mail: studio@compassai.io</p>
            </section>

            <section className="p-6 border border-slate-800 bg-black/50 rounded-none">
              <h2 className="font-bold text-white mb-4 uppercase tracking-tight">
                {isDe ? 'Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV' : 'Responsible for content acc. to § 55 Abs. 2 RStV'}
              </h2>
              <p>CompassAI</p>
              <p>c/o IP Management #8281</p>
              <p>Ludwig-Erhard-Straße 18</p>
              <p>20459 Hamburg</p>
            </section>

            <section className="p-6 border border-slate-800 bg-black/50 rounded-none">
              <h2 className="font-bold text-white mb-4 uppercase tracking-tight">
                {isDe ? 'Haftungsausschluss' : 'Disclaimer'}
              </h2>
              <p>
                {isDe 
                  ? 'Trotz sorgfältiger inhaltlicher Kontrolle übernehmen wir keine Haftung für die Inhalte externer Links. Für den Inhalt der verlinkten Seiten sind ausschließlich deren Betreiber verantwortlich.' 
                  : 'Despite careful content control, we assume no liability for the content of external links. The operators of the linked pages are solely responsible for their content.'}
              </p>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
