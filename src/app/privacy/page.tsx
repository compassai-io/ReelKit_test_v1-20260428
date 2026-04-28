"use client";

import { useLanguage } from '@/contexts/LanguageContext';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function Privacy() {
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
            <h1 className="font-black text-4xl uppercase tracking-tighter mb-4">
              {isDe ? 'Datenschutzerklärung' : 'Privacy Policy'}
            </h1>
            <p className="font-mono text-xs text-slate-400">
              {isDe ? 'Datenschutz gemäß DSGVO' : 'Privacy according to GDPR'}
            </p>
          </div>

          <div className="space-y-8 font-sans text-slate-300 leading-relaxed">
            <section className="p-6 border border-slate-800 bg-black/50 rounded-none">
              <h2 className="font-bold text-white mb-4 uppercase tracking-tight">
                {isDe ? '1. Verantwortlicher' : '1. Data Controller'}
              </h2>
              <p>{isDe ? 'Verantwortlich für die Datenverarbeitung auf dieser Website ist:' : 'Responsible for data processing on this website is:'}</p>
              <br />
              <p>CompassAI</p>
              <p>c/o IP Management #8281</p>
              <p>Ludwig-Erhard-Straße 18</p>
              <p>20459 Hamburg</p>
              <p>{isDe ? 'Deutschland' : 'Germany'}</p>
              <br />
              <p>E-Mail: studio@compassai.io</p>
            </section>

            <section className="p-6 border border-slate-800 bg-black/50 rounded-none">
              <h2 className="font-bold text-white mb-4 uppercase tracking-tight">
                {isDe ? '2. Erhebung und Speicherung personenbezogener Daten sowie Art und Zweck von deren Verwendung' : '2. Collection and storage of personal data as well as type and purpose of its use'}
              </h2>
              <p><strong>{isDe ? 'Beim Besuch der Website:' : 'When visiting the website:'}</strong></p>
              <p>
                {isDe 
                  ? 'Beim Aufrufen der ReelKit Web-App (betrieben von CompassAI) werden durch den auf Ihrem Endgerät zum Einsatz kommenden Browser automatisch Informationen an den Server unserer Website gesendet. Diese Informationen (z.B. IP-Adresse, Datum und Uhrzeit der Anfrage, verwendeter Browser) werden temporär in einem sog. Logfile gespeichert. Die Verarbeitung erfolgt gemäß Art. 6 Abs. 1 S. 1 lit. f DSGVO zur Gewährleistung eines reibungslosen Verbindungsaufbaus und der Systemsicherheit.' 
                  : 'When accessing the ReelKit Web App (operated by CompassAI), information is automatically sent to our website\'s server by the browser used on your device. This information (e.g., IP address, date and time of the request, browser used) is temporarily stored in a so-called log file. The processing is carried out in accordance with Art. 6 Para. 1 lit. f GDPR to ensure a smooth connection setup and system security.'}
              </p>
              <br />
              <p><strong>{isDe ? 'Bei der Nutzung der App (In-Memory Processing):' : 'When using the app (In-Memory Processing):'}</strong></p>
              <p>
                {isDe 
                  ? 'ReelKit agiert als zustandslose, performante Engine. Wenn Sie Themen eingeben, werden diese Daten direkt über sichere Schnittstellen an unsere Partner-KI-Modelle (Google Gemini, Anthropic Claude) gesendet. Diese Verarbeitung (Text-Inputs) geschieht ausschließlich im Arbeitsspeicher (in-memory). Wir speichern Ihre Anfragen oder generierten Inhalte nicht dauerhaft auf unseren eigenen Servern. Die Verarbeitung erfolgt zur Vertragserfüllung (Bereitstellung des Tools) gemäß Art. 6 Abs. 1 lit. b DSGVO.' 
                  : 'ReelKit acts as a stateless, high-performance engine. When you input topics, this data is sent directly via secure interfaces to our partner AI models (Google Gemini, Anthropic Claude). This processing (text inputs) occurs exclusively in-memory. We do not permanently store your queries or generated content on our own servers. The processing is carried out for the fulfillment of a contract (provision of the tool) in accordance with Art. 6 Para. 1 lit. b GDPR.'}
              </p>
            </section>

            <section className="p-6 border border-slate-800 bg-black/50 rounded-none">
              <h2 className="font-bold text-white mb-4 uppercase tracking-tight">
                {isDe ? '3. Hosting (Vercel)' : '3. Hosting (Vercel)'}
              </h2>
              <p>
                {isDe 
                  ? 'Unsere Website wird von Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA, gehostet. Wenn Sie unsere Website besuchen, erfasst Vercel verschiedene Logfiles, einschließlich Ihrer IP-Adressen. Die Nutzung von Vercel erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO. Wir haben ein berechtigtes Interesse an einer möglichst zuverlässigen Darstellung unserer Website. Wir haben mit Vercel einen Auftragsverarbeitungsvertrag (Data Processing Addendum, DPA) abgeschlossen, um eine datenschutzkonforme Verarbeitung zu gewährleisten.' 
                  : 'Our website is hosted by Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA. When you visit our website, Vercel collects various log files including your IP addresses. Vercel is used on the basis of Art. 6 Para. 1 lit. f GDPR. We have a legitimate interest in the most reliable representation of our website. We have concluded a Data Processing Addendum (DPA) with Vercel to ensure GDPR-compliant processing.'}
              </p>
            </section>

            <section className="p-6 border border-slate-800 bg-black/50 rounded-none">
              <h2 className="font-bold text-white mb-4 uppercase tracking-tight">
                {isDe ? '4. SSL-/TLS-Verschlüsselung' : '4. SSL/TLS Encryption'}
              </h2>
              <p>
                {isDe 
                  ? 'Diese Seite nutzt aus Sicherheitsgründen und zum Schutz der Übertragung vertraulicher Inhalte eine SSL- bzw. TLS-Verschlüsselung. Eine verschlüsselte Verbindung erkennen Sie daran, dass die Adresszeile des Browsers von "http://" auf "https://" wechselt und an dem Schloss-Symbol in Ihrer Browserzeile.' 
                  : 'This site uses SSL or TLS encryption for security reasons and to protect the transmission of confidential content. You can recognize an encrypted connection by the fact that the address line of the browser changes from "http://" to "https://" and by the lock symbol in your browser line.'}
              </p>
            </section>

            <section className="p-6 border border-slate-800 bg-black/50 rounded-none">
              <h2 className="font-bold text-white mb-4 uppercase tracking-tight">
                {isDe ? '5. Hinweis zur Datenübermittlung in die USA' : '5. Note on Data Transfer to the USA'}
              </h2>
              <p>
                {isDe 
                  ? 'Unsere Tools integrieren APIs von Google und Anthropic. Die Datenverarbeitung kann auf Servern in den USA erfolgen. Wir stellen die Einhaltung durch die Verwendung von Standardvertragsklauseln (SCCs) sicher, die von der EU-Kommission genehmigt wurden, um zu gewährleisten, dass Ihre Daten auch bei einer Verarbeitung im Ausland nach europäischen Datenschutzstandards behandelt werden.' 
                  : 'Our tools integrate APIs from Google and Anthropic. Data processing may occur on servers located in the USA. We ensure compliance through the use of Standard Contractual Clauses (SCCs) approved by the EU Commission, ensuring that your data is handled according to European data protection standards even when processed abroad.'}
              </p>
            </section>

            <section className="p-6 border border-slate-800 bg-black/50 rounded-none">
              <h2 className="font-bold text-white mb-4 uppercase tracking-tight">
                {isDe ? '6. Cookies & Lokale Speicherung' : '6. Cookies & Local Storage'}
              </h2>
              <p>
                {isDe 
                  ? 'Diese App nutzt keine Tracking-Cookies, Analytics-Pixel oder ähnliche Marketing-Technologien. Wir verwenden lediglich die lokale Speicherung (Local Storage) in Ihrem Browser (z.B. `reelkit-lang`), um Ihre Spracheinstellungen (EN/DE) zu speichern. Dies ist technisch notwendig (Art. 6 Abs. 1 lit. f DSGVO).' 
                  : 'This app does not use tracking cookies, analytics pixels, or similar marketing technologies. We only use local storage in your browser (e.g., `reelkit-lang`) to save your language preferences (EN/DE). This is technically necessary (Art. 6 Para. 1 lit. f GDPR).'}
              </p>
            </section>

            <section className="p-6 border border-slate-800 bg-black/50 rounded-none">
              <h2 className="font-bold text-white mb-4 uppercase tracking-tight">
                {isDe ? '7. Ihre Rechte (Betroffenenrechte)' : '7. Your Rights (Data Subject Rights)'}
              </h2>
              <p>{isDe ? 'Sie haben das Recht:' : 'You have the right:'}</p>
              <ul className="list-disc pl-5 mt-4 space-y-2">
                <li>{isDe ? 'gemäß Art. 15 DSGVO Auskunft über Ihre verarbeiteten personenbezogenen Daten zu verlangen.' : 'to request information about your processed personal data in accordance with Art. 15 GDPR.'}</li>
                <li>{isDe ? 'gemäß Art. 16 DSGVO die Berichtigung unrichtiger Daten zu verlangen.' : 'to demand the correction of incorrect data in accordance with Art. 16 GDPR.'}</li>
                <li>{isDe ? 'gemäß Art. 17 DSGVO die Löschung Ihrer Daten zu verlangen.' : 'to request the deletion of your data in accordance with Art. 17 GDPR.'}</li>
                <li>{isDe ? 'gemäß Art. 18 DSGVO die Einschränkung der Verarbeitung zu verlangen.' : 'to demand the restriction of processing in accordance with Art. 18 GDPR.'}</li>
                <li>{isDe ? 'gemäß Art. 20 DSGVO Ihre Daten in einem strukturierten Format zu erhalten (Datenübertragbarkeit).' : 'to receive your data in a structured format (data portability) in accordance with Art. 20 GDPR.'}</li>
                <li>{isDe ? 'gemäß Art. 7 Abs. 3 DSGVO Ihre erteilte Einwilligung jederzeit zu widerrufen.' : 'to revoke your consent at any time in accordance with Art. 7 Para. 3 GDPR.'}</li>
                <li>{isDe ? 'gemäß Art. 77 DSGVO sich bei einer Aufsichtsbehörde zu beschweren.' : 'to lodge a complaint with a supervisory authority in accordance with Art. 77 GDPR.'}</li>
              </ul>
            </section>

          </div>
        </motion.div>
      </div>
    </div>
  );
}
