
import { GoogleGenAI } from "@google/genai";

// Always use const ai = new GoogleGenAI({apiKey: process.env.API_KEY});
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getSmartRecommendation = async (userPrompt: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `User is looking for services in Bengaluru. Context: ${userPrompt}. 
      Give a friendly, concise 2-sentence advice about what type of service might be best. 
      Keep it professional and helpful.`,
    });
    // The response.text property directly returns the string output.
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I recommend checking out our verified Turfs for your sports activities this weekend!";
  }
};