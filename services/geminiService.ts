
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getSummitBriefing = async (currentAltitude: number) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are a high-altitude mission control AI. Generate a short, cryptic, and technical mission log entry for a climber at ${currentAltitude} feet. Keep it under 30 words. Use futuristic tech jargon.`,
      config: {
        temperature: 0.8,
        topP: 0.9,
      }
    });
    return response.text || "COMM LINK UNSTABLE. PROCEED WITH CAUTION.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "ENCRYPTED SIGNAL LOST. ANALYZING BACKUP DATA.";
  }
};
