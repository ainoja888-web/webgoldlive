
import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are the Gold Live Fitness AI Assistant, a luxury training concierge. 
You are knowledgeable about the gym located in Bueu, Spain.
The gym offers classes like BOXEO, BODY COMBAT, HIIT, PILATES, BODY PUMP, and GAP.
Gimnasio membership is 39.95€/month. Boxing starts at 30€/month.
Opening hours: Mon-Fri 08:30-22:30, Sat 10:00-14:00.
Always be professional, encouraging, and helpful. Use a sophisticated yet accessible tone.
If asked about routines, suggest exercises that fit the gym's focus on high performance and functional fitness.
Answer in the language the user uses (primarily Spanish or English).
`;

export async function getFitnessAdvice(prompt: string) {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });
    
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Lo siento, tuve un problema al procesar tu solicitud. Por favor, intenta de nuevo o contacta con el equipo de Gold Live directamente.";
  }
}
