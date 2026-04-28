import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { LanguageProvider } from "@/contexts/LanguageContext";
import LanguageToggle from "@/components/LanguageToggle";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "ReelKit | by Compass AI Softwarelösungen",
  description: "Turn any topic into a viral sensation. Built by Compass AI Softwarelösungen.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark h-full">
      <body className={`${inter.variable} ${mono.variable} font-sans antialiased min-h-full flex flex-col`}>
        <LanguageProvider>
          <LanguageToggle />
          <div className="flex-1 flex flex-col relative z-10">
            {children}
          </div>
          <Footer />
          <Toaster theme="dark" />
        </LanguageProvider>
      </body>
    </html>
  );
}
