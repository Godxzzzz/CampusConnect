
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY!,
});

export async function POST(req: Request) {
  try {
    const { message } = await req.json();

    if (!message || typeof message !== "string") {
      return Response.json(
        { error: "Please enter a message" },
        { status: 400 }
      );
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: message,
    });

    return Response.json({
      reply: response.text,
    });

  } catch (error) {
    console.error("Gemini Error:", error);

    return Response.json(
      { error: "Something went wrong with Gemini AI" },
      { status: 500 }
    );
  }
}
