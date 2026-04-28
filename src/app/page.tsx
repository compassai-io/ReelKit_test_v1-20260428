"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Copy, 
  Check, 
  Sparkles, 
  Wand2,
  Video
} from "lucide-react";
import { toast } from "sonner";

import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import FluidBackground from "@/components/FluidBackground";

interface ContentData {
  shortFormHook: string;
  ttsScript: string;
  youtubeTitles: string[];
  tikTokHook: string;
  linkedInAngle: string;
  hashtags: string;
  monetizationCta: string;
}

interface ApiResponseData {
  gemini: ContentData;
  claude: ContentData | null;
}

export default function Home() {
  const { t, language } = useLanguage();
  const [formData, setFormData] = useState({
    topic: "",
    purpose: "",
    style: "",
    audience: ""
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [data, setData] = useState<ApiResponseData | null>(null);
  const [copiedStates, setCopiedStates] = useState<Record<string, boolean>>({});

  const handleGenerate = async () => {
    if (!formData.topic.trim() || !formData.purpose.trim() || !formData.style.trim() || !formData.audience.trim()) {
      toast.error(t.hero.errorEmpty);
      return;
    }

    setIsGenerating(true);
    setData(null);
    setCopiedStates({});

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, language }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        const errorMsg = errorData?.error || t.hero.errorGenerate;
        toast.error(errorMsg);
        setIsGenerating(false);
        return;
      }

      const result = await response.json();
      if (result.error) throw new Error(result.error);
      
      setData(result);
      toast.success(t.hero.success);
    } catch (error) {
      console.error(error);
      toast.error(t.hero.errorGenerate);
    } finally {
      setIsGenerating(false);
    }
  };

  const copyToClipboard = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedStates((prev) => ({ ...prev, [id]: true }));
      toast.success("Copied to clipboard!");
      setTimeout(() => {
        setCopiedStates((prev) => ({ ...prev, [id]: false }));
      }, 2000);
    } catch (err) {
      toast.error("Failed to copy text.");
    }
  };

  const renderResults = (contentData: ContentData, source: string) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="space-y-6"
    >
      <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
        {/* Short Form Hook */}
        <Card className="bg-[#0a0a0a]/90 rounded-none border border-slate-800 backdrop-blur-xl group hover:border-violet-500 transition-all duration-150 relative">
          <CardHeader className="p-4 border-b border-slate-800">
            <CardTitle className="font-mono text-[10px] uppercase tracking-widest flex items-center gap-2 text-violet-400">
              <span className="w-2 h-2 bg-violet-500 rounded-none"></span> {t.cards.shortFormHook}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-5">
            <p className="text-slate-200 font-sans font-medium leading-relaxed pr-8 text-lg">{contentData.shortFormHook}</p>
            <Button size="icon" variant="ghost" className="absolute top-4 right-4 rounded-none text-slate-500 hover:text-white" onClick={() => copyToClipboard(contentData.shortFormHook, `${source}-sfhook`)}>
              {copiedStates[`${source}-sfhook`] ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
            </Button>
          </CardContent>
        </Card>

        {/* TikTok Hook */}
        <Card className="bg-[#0a0a0a]/90 rounded-none border border-slate-800 backdrop-blur-xl group hover:border-cyan-500 transition-all duration-150 relative">
          <CardHeader className="p-4 border-b border-slate-800">
            <CardTitle className="font-mono text-[10px] uppercase tracking-widest flex items-center gap-2 text-cyan-400">
              <span className="w-2 h-2 bg-cyan-500 rounded-none"></span> {t.cards.tiktokHook}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-5">
            <p className="text-slate-200 font-sans font-medium leading-relaxed pr-8 text-lg">{contentData.tikTokHook}</p>
            <Button size="icon" variant="ghost" className="absolute top-4 right-4 rounded-none text-slate-500 hover:text-white" onClick={() => copyToClipboard(contentData.tikTokHook, `${source}-tkhook`)}>
              {copiedStates[`${source}-tkhook`] ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* TTS Script */}
      <Card className="bg-[#0a0a0a]/90 rounded-none border border-slate-800 backdrop-blur-xl group hover:border-pink-500 transition-all duration-150 relative">
        <CardHeader className="p-4 border-b border-slate-800">
          <CardTitle className="font-mono text-[10px] uppercase tracking-widest flex items-center gap-2 text-pink-400">
            <span className="w-2 h-2 bg-pink-500 rounded-none"></span> {t.cards.ttsScript}
          </CardTitle>
        </CardHeader>
        <CardContent className="p-5">
          <pre className="text-slate-300 font-sans font-medium text-base whitespace-pre-wrap leading-relaxed pr-10">{contentData.ttsScript}</pre>
          <Button size="icon" variant="ghost" className="absolute top-4 right-4 rounded-none text-slate-500 hover:text-white" onClick={() => copyToClipboard(contentData.ttsScript, `${source}-tts`)}>
            {copiedStates[`${source}-tts`] ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
          </Button>
        </CardContent>
      </Card>

      <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
        {/* LinkedIn Angle */}
        <Card className="bg-[#0a0a0a]/90 rounded-none border border-slate-800 backdrop-blur-xl group hover:border-blue-500 transition-all duration-150 relative">
          <CardHeader className="p-4 border-b border-slate-800">
            <CardTitle className="font-mono text-[10px] uppercase tracking-widest flex items-center gap-2 text-blue-400">
              <span className="w-2 h-2 bg-blue-500 rounded-none"></span> {t.cards.linkedinAngle}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-5">
            <p className="text-slate-200 font-sans leading-relaxed pr-8">{contentData.linkedInAngle}</p>
            <Button size="icon" variant="ghost" className="absolute top-4 right-4 rounded-none text-slate-500 hover:text-white" onClick={() => copyToClipboard(contentData.linkedInAngle, `${source}-linkedin`)}>
              {copiedStates[`${source}-linkedin`] ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
            </Button>
          </CardContent>
        </Card>

        {/* Hashtags */}
        <Card className="bg-[#0a0a0a]/90 rounded-none border border-slate-800 backdrop-blur-xl group hover:border-emerald-500 transition-all duration-150 relative">
          <CardHeader className="p-4 border-b border-slate-800">
            <CardTitle className="font-mono text-[10px] uppercase tracking-widest flex items-center gap-2 text-emerald-400">
              <span className="w-2 h-2 bg-emerald-500 rounded-none"></span> {t.cards.hashtags}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-5">
            <p className="text-slate-200 font-mono text-sm leading-relaxed pr-8">{contentData.hashtags}</p>
            <Button size="icon" variant="ghost" className="absolute top-4 right-4 rounded-none text-slate-500 hover:text-white" onClick={() => copyToClipboard(contentData.hashtags, `${source}-tags`)}>
              {copiedStates[`${source}-tags`] ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Real Monetization CTA */}
      <Card className="bg-[#0a0a0a]/90 rounded-none border border-slate-800 backdrop-blur-xl group hover:border-yellow-500 transition-all duration-150 relative">
        <CardHeader className="p-4 border-b border-slate-800">
          <CardTitle className="font-mono text-[10px] uppercase tracking-widest flex items-center gap-2 text-yellow-400">
            <span className="w-2 h-2 bg-yellow-500 rounded-none"></span> {t.cards.monetizationCta}
          </CardTitle>
        </CardHeader>
        <CardContent className="p-5">
          <p className="text-slate-100 font-sans font-bold italic text-xl leading-relaxed pr-8">{contentData.monetizationCta}</p>
          <Button size="icon" variant="ghost" className="absolute top-4 right-4 rounded-none text-slate-500 hover:text-white" onClick={() => copyToClipboard(contentData.monetizationCta, `${source}-cta`)}>
            {copiedStates[`${source}-cta`] ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
          </Button>
        </CardContent>
      </Card>

      {/* YouTube Titles */}
      <Card className="bg-[#0a0a0a]/90 rounded-none border border-slate-800 backdrop-blur-xl group hover:border-red-500 transition-all duration-150 relative">
        <CardHeader className="p-4 border-b border-slate-800">
          <CardTitle className="font-mono text-[10px] uppercase tracking-widest flex items-center gap-2 text-red-400">
            <span className="w-2 h-2 bg-red-500 rounded-none"></span> {t.cards.youtubeAngles}
          </CardTitle>
        </CardHeader>
        <CardContent className="p-5">
          <div className="flex flex-col gap-2">
            {contentData.youtubeTitles.map((title, idx) => (
              <div key={idx} className="flex items-center justify-between bg-black/50 p-3 border border-slate-800 rounded-none">
                <span className="text-slate-200 font-sans font-medium">{title}</span>
                <Button size="icon" variant="ghost" className="text-slate-500 rounded-none hover:text-white" onClick={() => copyToClipboard(title, `${source}-yt-${idx}`)}>
                  {copiedStates[`${source}-yt-${idx}`] ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );

  return (
    <main className="min-h-screen bg-[#0A0A0A] text-slate-50 selection:bg-violet-500/30 relative overflow-hidden font-sans">
      <FluidBackground />
      <div className="max-w-5xl mx-auto px-4 py-16 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Section */}
        <div className="text-center mb-16 pt-10">
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="flex flex-col items-center justify-center gap-6 mb-4"
          >
            <p className="font-mono text-[10px] font-bold tracking-[0.3em] text-slate-500 uppercase border border-slate-800 px-4 py-1 bg-black/50">
              {t.hero.subtitle}
            </p>
            <h1 className="text-6xl md:text-7xl font-black tracking-tighter uppercase text-white max-w-4xl leading-[1.0] drop-shadow-2xl">
              {t.hero.title}
            </h1>
          </motion.div>
        </div>

        {/* Input Section */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1, ease: "easeOut" }}
          className="max-w-4xl mx-auto"
        >
          <div className="bg-[#0a0a0a] border border-slate-800 p-4 shadow-2xl relative group transition-all duration-150 hover:border-slate-600">
            {/* Ambient inner glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-violet-500/5 to-cyan-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 relative z-10 mb-4">
              <div className="flex items-center border border-slate-800 bg-black/50 pl-4 py-3">
                <div className="w-5 h-5 border border-slate-700 bg-black flex items-center justify-center mr-3 shrink-0 text-slate-500">
                  <span className="font-mono text-[10px]">+</span>
                </div>
                <input
                  type="text"
                  placeholder={t.hero.placeholders.topic}
                  className="w-full bg-transparent border-0 focus:ring-0 text-sm md:text-base text-white placeholder:text-slate-600 outline-none font-sans font-medium uppercase tracking-tight"
                  value={formData.topic}
                  onChange={(e) => setFormData({...formData, topic: e.target.value})}
                  onKeyDown={(e) => { if (e.key === 'Enter') handleGenerate(); }}
                />
              </div>
              <div className="flex items-center border border-slate-800 bg-black/50 pl-4 py-3">
                <div className="w-5 h-5 border border-slate-700 bg-black flex items-center justify-center mr-3 shrink-0 text-slate-500">
                  <span className="font-mono text-[10px]">+</span>
                </div>
                <input
                  type="text"
                  placeholder={t.hero.placeholders.purpose}
                  className="w-full bg-transparent border-0 focus:ring-0 text-sm md:text-base text-white placeholder:text-slate-600 outline-none font-sans font-medium uppercase tracking-tight"
                  value={formData.purpose}
                  onChange={(e) => setFormData({...formData, purpose: e.target.value})}
                  onKeyDown={(e) => { if (e.key === 'Enter') handleGenerate(); }}
                />
              </div>
              <div className="flex items-center border border-slate-800 bg-black/50 pl-4 py-3">
                <div className="w-5 h-5 border border-slate-700 bg-black flex items-center justify-center mr-3 shrink-0 text-slate-500">
                  <span className="font-mono text-[10px]">+</span>
                </div>
                <input
                  type="text"
                  placeholder={t.hero.placeholders.style}
                  className="w-full bg-transparent border-0 focus:ring-0 text-sm md:text-base text-white placeholder:text-slate-600 outline-none font-sans font-medium uppercase tracking-tight"
                  value={formData.style}
                  onChange={(e) => setFormData({...formData, style: e.target.value})}
                  onKeyDown={(e) => { if (e.key === 'Enter') handleGenerate(); }}
                />
              </div>
              <div className="flex items-center border border-slate-800 bg-black/50 pl-4 py-3">
                <div className="w-5 h-5 border border-slate-700 bg-black flex items-center justify-center mr-3 shrink-0 text-slate-500">
                  <span className="font-mono text-[10px]">+</span>
                </div>
                <input
                  type="text"
                  placeholder={t.hero.placeholders.audience}
                  className="w-full bg-transparent border-0 focus:ring-0 text-sm md:text-base text-white placeholder:text-slate-600 outline-none font-sans font-medium uppercase tracking-tight"
                  value={formData.audience}
                  onChange={(e) => setFormData({...formData, audience: e.target.value})}
                  onKeyDown={(e) => { if (e.key === 'Enter') handleGenerate(); }}
                />
              </div>
            </div>
            
            <Button 
              onClick={handleGenerate} 
              disabled={isGenerating}
              className="w-full h-14 rounded-none bg-white hover:bg-slate-200 text-black font-mono font-bold tracking-widest text-sm shadow-none transition-all duration-150 active:scale-[0.98] z-10 shrink-0"
            >
              {isGenerating ? (
                <>
                  <Wand2 className="w-4 h-4 mr-2 animate-spin" />
                  {t.hero.processing}
                </>
              ) : (
                <>
                  {t.hero.initialize}
                </>
              )}
            </Button>
          </div>
        </motion.div>

        {/* Moving Banner Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-16 w-full border-y border-slate-800 bg-[#0a0a0a]/80 backdrop-blur-sm overflow-hidden flex items-center py-4 relative shadow-2xl group"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-violet-500/5 via-transparent to-cyan-400/5 pointer-events-none" />
          
          {/* Static Left "//" Box */}
          <div className="absolute left-0 z-20 bg-[#0a0a0a] px-6 md:px-12 h-full flex items-center border-r border-slate-800 shadow-[10px_0_15px_-3px_rgba(0,0,0,0.5)]">
             <span className="text-violet-500 font-mono font-bold tracking-widest text-lg">{"//"}</span>
          </div>
          
          <a href="https://compassai.io" target="_blank" rel="noopener noreferrer" className="flex whitespace-nowrap w-max animate-marquee will-change-transform pl-[100px] md:pl-[140px]" style={{ animationPlayState: 'running' }} onMouseEnter={(e) => (e.currentTarget.style.animationPlayState = 'paused')} onMouseLeave={(e) => (e.currentTarget.style.animationPlayState = 'running')}>
            {[...Array(6)].map((_, i) => (
              <h2 key={i} className="text-slate-400 hover:text-white transition-colors font-mono text-xs md:text-sm tracking-[0.2em] uppercase px-8 flex items-center">
                PROUDLY DEVELOPED BY COMPASS AI SOFTWARE LÖSUNGEN • REELKIT v1.0 • STATELESS AI ENGINE • GERMAN ENGINEERING • POWERED BY GEMINI & CLAUDE • COMPASSAI.IO •
              </h2>
            ))}
          </a>
        </motion.div>

        {/* Animated Favicon Emblem */}
        {!data && !isGenerating && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ 
              opacity: 0.6, 
              scale: 1, 
              y: 0 
            }}
            transition={{ 
              duration: 2, 
              ease: "easeOut",
            }}
            className="flex justify-center items-center mt-20 pointer-events-none relative z-0"
          >
            <motion.div
              animate={{
                filter: ["brightness(1) drop-shadow(0 0 20px rgba(139,92,246,0.2))", "brightness(1.2) drop-shadow(0 0 50px rgba(139,92,246,0.5))", "brightness(1) drop-shadow(0 0 20px rgba(139,92,246,0.2))"]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="relative w-72 h-72 md:w-96 md:h-96 rounded-full"
            >
              <img 
                src="/rk-logo.png" 
                alt="ReelKit Logo" 
                className="w-full h-full object-contain"
              />
              <div className="absolute inset-0 bg-violet-600/10 blur-[80px] rounded-full -z-10 animate-pulse"></div>
            </motion.div>
          </motion.div>
        )}

        {/* Results Section */}
        <AnimatePresence>
          {isGenerating && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-12 space-y-6 overflow-hidden"
            >
              <div className="space-y-4">
                <Skeleton className="h-6 w-48 bg-slate-800 rounded-none" />
                <div className="grid gap-4">
                  {[1, 2, 3].map((i) => (
                    <Skeleton key={i} className="h-24 w-full bg-[#0a0a0a] border border-slate-800 rounded-none" />
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {data && !isGenerating && (
            <div className="mt-16">
              <Tabs defaultValue="gemini" className="w-full">
                {data.claude && (
                  <TabsList className="grid w-full grid-cols-2 mb-8 bg-[#0a0a0a] border border-slate-800 p-1 rounded-none">
                    <TabsTrigger value="gemini" className="rounded-none data-[state=active]:bg-white data-[state=active]:text-black transition-all duration-150 text-slate-500 font-mono text-xs uppercase tracking-widest">
                      {t.tabs.raw}
                    </TabsTrigger>
                    <TabsTrigger value="claude" className="rounded-none data-[state=active]:bg-white data-[state=active]:text-black transition-all duration-150 text-slate-500 font-mono text-xs uppercase tracking-widest">
                      {t.tabs.optimized}
                    </TabsTrigger>
                  </TabsList>
                )}
                
                <TabsContent value="gemini" className="m-0 focus-visible:outline-none">
                  {renderResults(data.gemini, "gemini")}
                </TabsContent>
                
                {data.claude && (
                  <TabsContent value="claude" className="m-0 focus-visible:outline-none">
                    {renderResults(data.claude, "claude")}
                  </TabsContent>
                )}
              </Tabs>
            </div>
          )}
        </AnimatePresence>
        
      </div>
    </main>
  );
}
