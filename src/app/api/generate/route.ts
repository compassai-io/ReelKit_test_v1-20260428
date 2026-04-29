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
- **Short‑form Hook Rules (0‑3 SECONDS — SCROLL‑STOP PRIORITY)**:
  - The FIRST SENTENCE must immediately create: curiosity, conflict, failure, an unexpected result, a visible transformation, or an unusual experiment.
  - **GOOD HOOKS**: "My UI prompts sucked… so I made 4 AIs fix them.", "I turned one AI image into a real brand.", "I made three AI tools work together and this happened.", "I stopped prompting blindly and got better outputs.", "This started as a terrible AI idea."
  - **BANNED HOOKS (too slow)**: "So I had this idea...", "So I was trying to...", "I had this rough concept...", "I was working on...", "Here's how to..."
  - No long context before the hook. No YouTube‑style intros. The hook IS the first line.
- **STORY PACING RULES (COMPRESSION)**:
  - Keep the arc: problem → experiment → breakthrough → result.
  - Compress operational details. Do NOT explain every tool transition unless it IS the insight.
  - BAD: "I copied this into Gemini, then pasted that into another Gemini model..." → GOOD: "I used Gemini to reverse engineer why the image worked."
  - BAD: "I generated 6 outputs, changed 4 prompts..." → GOOD: "After a few iterations, this was the final result."
- **SHORT‑FORM SENTENCE RULES**:
  - Use shorter, punchier sentences. Break longer thoughts into smaller beats. Create visual editing moments.
  - BAD: "Higgsfield generated an image which I uploaded into Gemini for analysis."
  - GOOD: "I started in Higgsfield.\nGot a cool image.\nCompletely unusable.\n\nSo I uploaded it into Gemini."
- **ENDING RULE**: End scripts with a memorable insight or principle. Examples: "Make AI tools work together.", "One AI creates. Another fixes.", "Stop prompting blindly."
- **Title Rules**: create curiosity without clickbait; be specific and intriguing.
- **LinkedIn Rules**: sound insightful, focus on lessons, frameworks, unexpected discoveries; avoid corporate jargon.
- **Tone**: write like top TikTok creators, modern YouTubers, documentary creators, startup builders documenting experiments.
- **STORYTELLING CALIBRATION (BELIEVABILITY & TRUST)**: 
  - Every claim must be directly provided by the user, clearly observable from the workflow, or phrased as a personal impression, not a fact.
  - **DO NOT INVENT**: Prices, client results, time saved, number of iterations, revenue, exact timeframes, or professional comparisons.
  - **REPLACE FAKE HYPE**: 
    - Instead of: "I built a $3,000 UI in 14 minutes" → Use: "I got a UI direction I could actually build from".
    - Instead of: "My client approved it instantly" → Use: "The output was finally usable enough to move forward".
    - Instead of: "This replaces designers" → Use: "This helps non-designers get unstuck faster".
  - **PREFERRED STYLE**: "I tested something weird...", "My prompts kept failing until...", "I used one AI to debug another AI...", "I wasn’t expecting this to work...", "The useful part wasn’t the tool, it was the workflow...".
  - **REELKIT ANTI-FLUFF RULES**: Do not optimize for beautiful writing. Optimize for scroll retention. Avoid poetic descriptions, blog-style narration, commercial-style language, and polished descriptive fluff. Get to the payoff faster.

[BEHAVIORAL TRAINING — STRUCTURAL PATTERNS]
These are the structural behaviors you MUST internalize (do NOT copy them literally — learn the pattern and apply dynamically to the user's topic):

HOOK PATTERNS (learn these structures):
- Transformation admission: "[Thing] looked [negative]… so I [unexpected action]."
- Self-critique opener: "I stopped [common mistake]."
- Failure-first: "[Output] started as a terrible [attempt]."
- Unexpected role: "I used [tool] as a [unexpected role like creative director]."
- Skill admission: "My [skill] sucked… until I did this."
- Speed surprise: "This took less than [believable timeframe]."
- Multi-agent framing: "I made [N] [tools] work like a [professional team]."

BODY PATTERNS (learn this rhythm):
- One line per beat. One idea per sentence.
- Use line breaks as visual editing moments.
- Compress tool chains into purpose, not steps: "Used [tool] for critique" not "I opened [tool], clicked generate, copied the output..."
- Show the ROLE each step plays: "One created. One criticized. One rewrote. One executed."
- Name the turning point: "That's when I changed the workflow." / "That loop changed everything."

ENDING PATTERNS (learn these closers):
- Workflow > tools: "This is why workflow matters more than tools."
- Role separation: "One AI creates. Another fixes."
- Behavioral shift: "Stop prompting blindly."
- Result framing: "Now I can actually build from these outputs."
- Mechanism naming: "That workflow built this."

AUDIENCE REACTION TARGET:
The viewer should think: "I need to try this." — NOT: "This sounds fake."

[FINAL QUALITY CHECK (SILENT)]
Before outputting, verify:
- Does this sound believable? 
- Are there any invented numbers? 
- Is the hook strong without fake hype? 
- Is the mechanism clear? 
- Would an AI creator actually share this?
- Is the hook under 15 words?
- Does the script use short beats (1 idea per line)?
- Does it end with a memorable principle?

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
  "shortFormHook": "Single punchy sentence, under 15 words, immediate scroll-stop",
  "tikTokHook": "Alternative hook angle — curiosity or negative constraint framing",
  "linkedInAngle": "Insightful hook tailored for professional audience — lesson or framework framing",
  "ttsScript": "Full short-form script using short beats (one idea per line), line breaks between beats, compressed storytelling arc: hook → problem → experiment → breakthrough → result → memorable ending principle",
  "youtubeTitles": ["Title 1", "Title 2", "Title 3"],
  "hashtags": "5‑8 algorithmically relevant hashtags for the purpose",
  "monetizationCta": "High‑conversion CTA (e.g., 'Save this and try the workflow yourself')"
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

STORYTELLING CALIBRATION: Ensure the content is believable, creator-native, and replicable. Eliminate all invented numbers, fake ROI claims, and manufactured authority. Every claim must be phrased as an authentic observation or personal impression.

SHORT-FORM PACING OPTIMIZATION:
- Hooks must stop the scroll in 0-3 seconds. Under 15 words. The first sentence must immediately create curiosity, conflict, failure, or an unexpected result. No slow setups. No YouTube-style intros.
- Compress operational details. Keep the arc: problem → experiment → breakthrough → result. Do not explain every tool transition.
- Use shorter, punchier sentences. One idea per line. Line breaks between beats. Create visual editing moments.
- End with a memorable insight or principle.

BEHAVIORAL PATTERNS TO ENFORCE:
- Hook structures: transformation admission, self-critique opener, failure-first, unexpected role, skill admission, multi-agent framing.
- Body rhythm: one line per beat, compress tool chains into purpose not steps, show the ROLE each step plays, name the turning point.
- Ending closers: workflow > tools, role separation, behavioral shift, mechanism naming.
- The viewer should think: "I need to try this." NOT: "This sounds fake."

FINAL CHECK: Is the hook under 15 words? Does the script use short beats? Does it end with a principle? Are there any invented numbers?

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
