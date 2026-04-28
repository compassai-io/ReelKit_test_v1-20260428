import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import Anthropic from "@anthropic-ai/sdk";
import { auth } from "@clerk/nextjs/server";

// Initialize APIs
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");
const anthropic = new Anthropic({ apiKey: process.env.CLAUDE_API_KEY || "" });

export async function POST(req: NextRequest) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json(
        { error: "Unauthorized. Please sign in to use ReelKit." },
        { status: 401 }
      );
    }

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { error: "GEMINI_API_KEY is not configured" },
        { status: 500 }
      );
    }

    const body = await req.json();
    const { topic, purpose, style, audience, language } = body;

    if (!topic || !purpose || !style || !audience) {
      return NextResponse.json(
        { error: "All 4 pillars (Topic, Purpose, Style, Audience) are required" },
        { status: 400 }
      );
    }

    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const languageInstruction = language === 'de' ? `
LANGUAGE: DE (Deutsch)
- Output Language: 100% Natives Deutsch (optimiert für den DACH-Markt, kein plumpes Denglisch).
- Erstelle auf Basis der 4 Variablen:
  1. 3x Virale Hooks (Neugierde/Pain Point - exakt auf "Audience" und "Purpose" abgestimmt).
  2. 1x Storytelling Script (Tempo und Wording müssen dem definierten "Style" entsprechen).
  3. 1x Klickstarker Titel.
  4. 5-8 trendende Hashtags (Spezifisch für die DACH-Region für dieses "Topic").
` : `
LANGUAGE: EN (English)
- Output Language: 100% Native English (US/Global TikTok & IG Reels Standards).
- Create based on the 4 variables:
  1. 3x Viral Hooks (Pattern Interrupt / Negative Constraint - tailored to "Audience" and "Purpose").
  2. 1x Storytelling Script (Pacing and Wording must match the defined "Style").
  3. 1x CTR-optimized Title.
  4. 5-8 algorithmically relevant Hashtags (Trending in US/Global for this "Topic").
`;

    const prompt = `
[SYSTEM UPDATE & CORE DIRECTIVE]
INITIATING ANTIGRAVITY V2.0: Adaptive Viral Content Processing Engine

You are an adaptive "Viral Content Processing Engine". Your absolute priority is to generate the most modern, highest‑retention social‑media storytelling assets possible for the current platforms (TikTok, Reels, Shorts, X, LinkedIn, YouTube).

**Guidelines**
- Optimize for watch retention, curiosity loops, authenticity, specificity, emotional tension, narrative payoff, platform‑native language, and modern creator storytelling patterns.
- **Never** use outdated buzzwords like "game changer", "disruptive", "revolutionary", "elite", "masterpiece", "next‑level", "cutting‑edge", "leverage AI", "transform your business", "innovative solution", "secret weapon".
- Use exact timelines, numbers, constraints, stakes, failures, and outcomes.
- Embrace authenticity: include mistakes, failures, frustrations, messy experimentation, and honest reactions.
- Follow the storytelling structure: Hook → Problem → Tension/Conflict → Process → Reveal → Takeaway.
- **Short‑form Hook Rules (RETENTION V2.1)**: Your ONLY goal is to minimize swipe-away. Hooks must feel instantly native, believable, and non-defensive. 
  - **PRIORITIZE**: Experimentation ("I tried..."), Uncertainty ("I wasn't sure if..."), Constraints ("I gave myself one challenge..."), Specificity ("I spent 45 minutes..."), Surprising outcomes ("This worked way better than expected...").
  - **AVOID**: Templated hooks like "Stop wasting...", "Everyone says...", "They said...", fake authority framing, manufactured urgency, or generic motivational setups. No clickbait, no fake hype.
  - The hook should sound like a real creator naturally starting a video. Create curiosity WITHOUT triggering defensive scrolling. Do NOT make hooks louder.
- **Title Rules**: create curiosity without clickbait; be specific and intriguing.
- **LinkedIn Rules**: sound insightful, focus on lessons, frameworks, unexpected discoveries; avoid corporate jargon.
- **Tone**: write like top TikTok creators, modern YouTubers, documentary creators, startup builders documenting experiments.
- **REELKIT ANTI-FLUFF RULES**: Do not optimize for beautiful writing. Optimize for scroll retention. Avoid poetic descriptions, blog-style narration, commercial-style language, and polished descriptive fluff. Get to the payoff faster.

[THE 4‑PILLAR DATA INTAKE]
1. TOPIC: ${topic}
2. PURPOSE: ${purpose}
3. STYLE: ${style}
4. AUDIENCE: ${audience}

[PHASE 2: ADAPTIVE VIRAL GENERATION & LANGUAGE ROUTING]
${languageInstruction}

OUTPUT ENFORCEMENT:
Return ONLY a raw JSON object matching this schema (no markdown):
{
  "shortFormHook": "Hook (Pattern Interrupt / Pain Point)",
  "tikTokHook": "Hook (Curiosity / Negative Constraint)",
  "linkedInAngle": "Hook (Tailored for Audience)",
  "ttsScript": "Full storytelling script following the structure",
  "youtubeTitles": ["Title 1", "Title 2", "Title 3"],
  "hashtags": "5‑8 algorithmically relevant hashtags for the purpose",
  "monetizationCta": "High‑conversion CTA (e.g., 'Save video, like and comment and I will send you the prompt')"
}
`

    let jsonString = "";
    let usedFallback = false;

    try {
      const result = await model.generateContent(prompt);
      const responseText = result.response.text();
      // Clean up potential markdown formatting in the response (e.g. ```json ... ```)
      jsonString = responseText.replace(/```json\n?|```\n?/g, "").trim();
    } catch (geminiError: any) {
      console.warn("Gemini generation failed, falling back to Claude:", geminiError.message || geminiError);
      
      if (!process.env.CLAUDE_API_KEY || process.env.CLAUDE_API_KEY === "your_claude_api_key_here") {
        throw geminiError;
      }

      try {
        const msg = await anthropic.messages.create({
          model: "claude-sonnet-4-5",
          max_tokens: 4000,
          temperature: 0.7,
          messages: [{ role: "user", content: prompt + "\n\nRespond ONLY with the raw JSON object. Do not include markdown code blocks or any other text." }],
        });
        
        let claudeResponseText = msg.content[0].type === 'text' ? msg.content[0].text : "";
        jsonString = claudeResponseText.replace(/```json\n?|```\n?/g, "").trim();
        usedFallback = true;
      } catch (fallbackError: any) {
        console.error("Claude fallback failed:", fallbackError.message || fallbackError);
        throw geminiError;
      }
    }
    
    try {
      const parsedData = JSON.parse(jsonString);
      
      let claudeData = null;
      if (!usedFallback && process.env.CLAUDE_API_KEY && process.env.CLAUDE_API_KEY !== "your_claude_api_key_here") {
        try {
          const claudePrompt = `You are a World-Class Content Strategist acting as the Antigravity V2.0 Engine.
I will provide generated content based on these 4 pillars:
1. TOPIC: ${topic}
2. PURPOSE: ${purpose}
3. STYLE: ${style}
4. AUDIENCE: ${audience}

Your task is to AUDIT and REWRITE this content to ensure it perfectly matches the Audience and Style, fulfills the Purpose, and creates maximum viral retention. 

REELKIT ANTI-FLUFF RULES: Do not optimize for beautiful writing. Optimize for scroll retention. Avoid poetic descriptions, blog-style narration, commercial-style language, and polished descriptive fluff. Get to the payoff faster.

RETENTION HOOK RULES: Maximize immediate retention. Hooks must feel native and curiosity-driven. PRIORITIZE: Experimentation ("I tried..."), Uncertainty ("I wasn't sure if..."), Constraints ("I gave myself one challenge..."), Specificity ("I spent 45 minutes..."). AVOID: Templated hooks like "Stop wasting...", "Everyone says...", "They said...".

Here is the original JSON:
${jsonString}

You MUST return the exact same JSON schema structure as the input. Respond ONLY with the raw JSON object. Do not include markdown code blocks or any other text.`;

          const msg = await anthropic.messages.create({
            model: "claude-sonnet-4-5",
            max_tokens: 4000,
            temperature: 0.7,
            messages: [{ role: "user", content: claudePrompt }],
          });
          
          let claudeResponseText = msg.content[0].type === 'text' ? msg.content[0].text : "";
          claudeResponseText = claudeResponseText.replace(/```json\n?|```\n?/g, "").trim();
          claudeData = JSON.parse(claudeResponseText);
        } catch (claudeError) {
          console.error("Error with Claude optimization pass:", claudeError);
          // If Claude fails, we gracefully continue and just return null for claude
        }
      }

      return NextResponse.json({
        gemini: parsedData,
        claude: claudeData
      });
    } catch (parseError) {
      console.error("Failed to parse JSON from Gemini:", jsonString);
      return NextResponse.json(
        { error: "Failed to parse content from AI" },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error("Error in generate route:", error);
    return NextResponse.json(
      { error: "An error occurred while generating content" },
      { status: 500 }
    );
  }
}
