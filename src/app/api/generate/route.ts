import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";

export async function POST(req: NextRequest) {
  const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

  try {
    const { jobPost, experience, tone } = await req.json();

    if (!jobPost || !experience) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const toneInstruction =
      tone === "enthusiastic"
        ? "Write with energy and genuine enthusiasm for the company and role."
        : tone === "concise"
        ? "Be concise and punchy — every sentence earns its place. No filler."
        : "Use a polished, professional tone appropriate for a formal application.";

    const systemPrompt = `You are an expert career coach and professional cover letter writer. 
You write highly personalized, compelling cover letters that get candidates interviews.
${toneInstruction}
Rules:
- Mirror keywords from the job description naturally
- Highlight specific achievements with numbers when possible
- Show genuine interest in the company/role
- Keep it to 3-4 paragraphs (opening, value proposition, fit, close)
- Never use clichés like "I am writing to express my interest"
- Output only the letter text, no subject line or labels`;

    const message = await client.messages.create({
      model: "claude-opus-4-5",
      max_tokens: 800,
      system: systemPrompt,
      messages: [
        {
          role: "user",
          content: `Job Description:\n${jobPost}\n\nCandidate Background:\n${experience}\n\nWrite a tailored cover letter for this candidate applying to this role.`,
        },
      ],
    });

    const letter =
      message.content[0].type === "text" ? message.content[0].text : "";

    return NextResponse.json({ letter });
  } catch (err) {
    console.error("Generation error:", err);
    return NextResponse.json({ error: "Generation failed" }, { status: 500 });
  }
}
