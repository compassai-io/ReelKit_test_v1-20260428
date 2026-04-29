import { ClerkProvider, UserButton } from "@clerk/nextjs";
import { dark } from "@clerk/themes";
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
    <ClerkProvider
      appearance={{
        baseTheme: dark,
        variables: {
          colorPrimary: "#8b5cf6", // violet-500
          colorBackground: "#0a0a0a",
          colorInputBackground: "#000000",
          borderRadius: "0px",
        },
        elements: {
          card: "rounded-none border border-slate-800",
          navbar: "rounded-none",
          userButtonPopoverCard: "rounded-none border border-slate-800",
          formButtonPrimary: "rounded-none bg-white hover:bg-slate-200 text-black font-mono font-bold tracking-widest text-sm",
        }
      }}
    >
      <html lang="en" className="dark h-full">
        <body className={`${inter.variable} ${mono.variable} font-sans antialiased min-h-full flex flex-col bg-[#0A0A0A]`}>
          <LanguageProvider>
            <div className="fixed top-6 right-6 z-50 flex items-center gap-4">
              <LanguageToggle />
              <UserButton afterSignOutUrl="/sign-in" />
            </div>
            <div className="flex-1 flex flex-col relative z-10">
              {children}
            </div>
            <Footer />
            <Toaster theme="dark" />
          </LanguageProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
