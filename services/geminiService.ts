import { GoogleGenAI } from "@google/genai";

// Initialize the client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateCaption = async (description: string, mood: string): Promise<string> => {
  try {
    const prompt = `Write a creative, engaging Instagram caption for a photo described as: "${description}". The mood should be ${mood}. Include 3 relevant hashtags. Output only the caption text.`;
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Just vibing. #instagood";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Living my best life. #picoftheday"; // Fallback
  }
};

export const analyzeEngagement = async (): Promise<string> => {
   try {
    const prompt = `Analyze the current social media trends for 2024 and provide a short, 2-sentence tip for a content creator to increase engagement.`;
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Consistency is key. Post daily to grow your audience.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Engage with your audience by replying to comments!";
  }
}