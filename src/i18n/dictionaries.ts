export const dictionaries = {
  en: {
    hero: {
      subtitle: "[ SYSTEM.REELKIT ]",
      title: "TURN ANY TOPIC INTO A VIRAL SENSATION",
      placeholders: {
        topic: "TOPIC (E.G. AI-DRIVEN SAAS...)",
        purpose: "PURPOSE (E.G. AD REEL, ORGANIC...)",
        style: "STYLE (E.G. DYNAMIC, AESTHETIC...)",
        audience: "AUDIENCE (E.G. FOUNDERS, MOMS...)",
      },
      processing: "[ PROCESSING ]",
      initialize: "[ INITIALIZE ]",
      errorEmpty: "Please fill out all 4 fields to generate.",
      errorGenerate: "An error occurred while generating. Please try again.",
      success: "Magic generated successfully!",
      bannerText: "TYPE IN YOUR SHORT FORM VIDEO REEL IDEA AND LET OUR REELKIT COOK FOR YOU",
    },
    tabs: {
      raw: "[ RAW_DATA ]",
      optimized: "[ OPTIMIZED ]",
    },
    cards: {
      shortFormHook: "SHORT_FORM_HOOK",
      tiktokHook: "TIKTOK_HOOK",
      ttsScript: "TTS_SCRIPT_OUTPUT",
      linkedinAngle: "LINKEDIN_ANGLE",
      hashtags: "HASHTAGS_OUTPUT",
      monetizationCta: "MONETIZATION_CTA",
      youtubeAngles: "YOUTUBE_ANGLES",
    },
    footer: {
      builtWith: "Built with 💜 by Compass AI Software Solutions",
      impressum: "Impressum",
      privacy: "Privacy Policy",
    }
  },
  de: {
    hero: {
      subtitle: "[ SYSTEM.REELKIT ]",
      title: "VERWANDLE JEDES THEMA IN EINE VIRALE SENSATION",
      placeholders: {
        topic: "THEMA (Z.B. KI SAAS, FITNESS...)",
        purpose: "ZWECK (Z.B. AD REEL, ORGANISCH...)",
        style: "STIL (Z.B. DYNAMISCH, ÄSTHETISCH...)",
        audience: "ZIELGRUPPE (Z.B. MÜTTER, GRÜNDER...)",
      },
      processing: "[ VERARBEITUNG ]",
      initialize: "[ INITIALISIEREN ]",
      errorEmpty: "Bitte fülle alle 4 Felder aus.",
      errorGenerate: "Beim Generieren ist ein Fehler aufgetreten. Bitte versuche es erneut.",
      success: "Magie erfolgreich generiert!",
      bannerText: "GIB DEINE REEL IDEE EIN UND LASS UNSEREN REELKIT FÜR DICH KOCHEN",
    },
    tabs: {
      raw: "[ ROHDATEN ]",
      optimized: "[ OPTIMIERT ]",
    },
    cards: {
      shortFormHook: "SHORT_FORM_HOOK",
      tiktokHook: "TIKTOK_HOOK",
      ttsScript: "TTS_SKRIPT_AUSGABE",
      linkedinAngle: "LINKEDIN_WINKEL",
      hashtags: "HASHTAG_AUSGABE",
      monetizationCta: "MONETARISIERUNGS_CTA",
      youtubeAngles: "YOUTUBE_WINKEL",
    },
    footer: {
      builtWith: "Mit 💜 entwickelt von Compass AI Softwarelösungen",
      impressum: "Impressum",
      privacy: "Datenschutzerklärung",
    }
  }
};

export type Language = 'en' | 'de';
export type Dictionary = typeof dictionaries.en;
