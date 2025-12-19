
import { GoogleGenAI } from "@google/genai";

const getAI = () => {
  return new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
};

export const getFitnessAdvice = async (prompt: string): Promise<string> => {
  const ai = getAI();
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction: "You are the Vanguard Fitness AI Assistant. You provide expert, encouraging fitness and nutrition advice. Keep responses concise, high-energy, and professional. Use markdown for formatting.",
      },
    });
    return response.text || "I'm sorry, I couldn't generate advice right now. Stay strong!";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "The weights are heavy today. Please try again later.";
  }
};
