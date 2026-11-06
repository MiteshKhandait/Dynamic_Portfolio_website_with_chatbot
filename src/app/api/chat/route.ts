import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';
import {
  COPILOT_SYSTEM_PROMPT,
  matchLocalKnowledge,
  ActionLink
} from '@/data/recruiterKnowledge';

// Dynamic action linker: extracts relevant repo / contact chips based on query/answer content
function getContextActions(query: string, text: string): ActionLink[] {
  const combined = (query + ' ' + text).toLowerCase();
  const actions: ActionLink[] = [];

  if (combined.includes('agent') || combined.includes('llm') || combined.includes('qwen') || combined.includes('ollama') || combined.includes('tool')) {
    actions.push({
      label: 'View LLM Agent on GitHub',
      url: 'https://github.com/MiteshKhandait/LLM_DATA_FACTORY_AGENT',
      type: 'github'
    });
  }

  if (combined.includes('udyam') || combined.includes('dedup') || combined.includes('mitra') || combined.includes('sda') || combined.includes('319k')) {
    actions.push({
      label: 'View Deduplication Repo',
      url: 'https://github.com/MiteshKhandait/Kolhapur_Deduplication_Pipeline',
      type: 'github'
    });
  }

  if (combined.includes('churn') || combined.includes('random forest') || combined.includes('retention') || combined.includes('customer')) {
    actions.push({
      label: 'View Churn Model on GitHub',
      url: 'https://github.com/MiteshKhandait/Customer-Churn-Predictor',
      type: 'github'
    });
  }

  if (combined.includes('contact') || combined.includes('hire') || combined.includes('email') || combined.includes('reach') || combined.includes('interview')) {
    actions.push({
      label: 'Jump to Direct Inbox Form',
      url: '#contact',
      type: 'internal'
    });
    actions.push({
      label: 'Send Direct Email',
      url: 'mailto:miteshkhandait1601@gmail.com',
      type: 'email'
    });
  }

  if (actions.length === 0) {
    actions.push({
      label: 'Explore Projects Section',
      url: '#projects',
      type: 'internal'
    });
    actions.push({
      label: 'Connect on LinkedIn',
      url: 'https://www.linkedin.com/in/mitesh-khandait-42ba02191/',
      type: 'external'
    });
  }

  return actions.slice(0, 3);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { message } = body;

    if (!message || typeof message !== 'string' || message.trim().length === 0) {
      return NextResponse.json({ error: 'Message cannot be empty' }, { status: 400 });
    }

    const trimmedQuery = message.trim().slice(0, 1000);
    const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;

    // Mode 1: Gemini Live AI (if GEMINI_API_KEY is configured)
    if (apiKey) {
      try {
        const client = new GoogleGenAI({ apiKey });

        let generatedText: string | null = null;

        // Try modern interactions API first
        try {
          const interaction = await client.interactions.create({
            model: 'gemini-3.8-flash',
            input: trimmedQuery,
            system_instruction: COPILOT_SYSTEM_PROMPT
          });
          generatedText = interaction.output_text ?? null;
        } catch (interactionsErr) {
          console.warn('[Gemini API] interactions.create error, falling back to generateContent:', interactionsErr);
          // Fallback to models.generateContent with gemini-3.8-flash
          const response = await client.models.generateContent({
            model: 'gemini-3.8-flash',
            contents: trimmedQuery,
            config: {
              systemInstruction: COPILOT_SYSTEM_PROMPT
            }
          });
          generatedText = response.text || null;
        }

        if (generatedText) {
          const actions = getContextActions(trimmedQuery, generatedText);
          return NextResponse.json({
            answer: generatedText,
            actions,
            mode: 'gemini',
            model: 'gemini-3.8-flash'
          });
        }
      } catch (geminiErr: unknown) {
        console.warn('[Gemini API] Quota or execution warning, switching to local knowledge engine:', geminiErr);
        // Seamless fallback to Mode 2 on any API error or quota limit
      }
    }

    // Mode 2: In-App Deterministic Knowledge Engine (Zero-latency & 100% Free)
    const localResult = matchLocalKnowledge(trimmedQuery);
    return NextResponse.json({
      ...localResult,
      mode: 'local',
      model: 'In-App Knowledge Engine'
    });
  } catch (err: unknown) {
    console.error('Chat API Error:', err);
    return NextResponse.json(
      {
        answer: "I'm having trouble retrieving that detail right now. Please reach out directly to Mitesh at [miteshkhandait1601@gmail.com](mailto:miteshkhandait1601@gmail.com).",
        actions: [
          { label: 'Email Mitesh Directly', url: 'mailto:miteshkhandait1601@gmail.com', type: 'email' },
          { label: 'View Contact Section', url: '#contact', type: 'internal' }
        ],
        mode: 'fallback'
      },
      { status: 200 }
    );
  }
}
