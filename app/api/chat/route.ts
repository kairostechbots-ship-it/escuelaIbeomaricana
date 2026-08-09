import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: "Messages array is required" }, { status: 400 });
    }

    // Convert OpenAI-style messages to Gemini Content array
    const contents = messages.map((msg: any) => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.content }]
    }));

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: "Eres el asistente virtual de OIES (Organización Iberoamericana de Educación Superior). Respondes de forma concisa, formal pero amigable, a jóvenes y estudiantes interesados en programas académicos, proyectos de impacto social, y eventos. NO ofrezcas precios, ya que la organización es sin fines de lucro, a menos que se trate de becas o convocatorias oficiales. Sé conciso y directo.",
      },
    });

    return NextResponse.json({ text: response.text });
  } catch (error: any) {
    console.error("Error in chat API:", error);
    return NextResponse.json({ error: error.message || "Failed to generate response" }, { status: 500 });
  }
}
