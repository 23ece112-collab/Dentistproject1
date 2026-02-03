
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getDentalAdvice = async (history: { role: 'user' | 'model'; parts: { text: string }[] }[]): Promise<string> => {
  try {
    const chat = ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: history,
      config: {
        systemInstruction: "You are the VerveDent AI Assistant. You are friendly, professional, and knowledgeable about dentistry. Provide general dental advice but always remind users to consult with a professional dentist for serious issues. Keep responses concise and formatted with markdown if necessary.",
      }
    });

    const response = await chat;
    return response.text || "I'm sorry, I couldn't process that request.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "The assistant is currently unavailable. Please try again later or book a consultation.";
  }
};
