import { GoogleGenAI } from "@google/genai";

const getAiClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API_KEY environment variable is missing.");
  }
  return new GoogleGenAI({ apiKey });
};

export const explainProject = async (projectTitle: string, projectDetails: string): Promise<string> => {
  try {
    const ai = getAiClient();
    
    const systemInstruction = `You are a senior technical recruiter and AI researcher. 
    Analyze the provided project details. 
    Output a response in HTML format (no markdown blocks, just the inner HTML).
    Structure:
    <div class="space-y-4">
      <div>
        <h4 class="text-blue-400 font-bold uppercase tracking-wider text-sm mb-1">Executive Summary</h4>
        <p class="text-gray-300 leading-relaxed">Explain the project's core value and technical complexity in 2 sentences.</p>
      </div>
      <div>
        <h4 class="text-pink-400 font-bold uppercase tracking-wider text-sm mb-1">Future Horizon</h4>
        <p class="text-gray-300 leading-relaxed">Suggest one specific, avant-garde technical improvement (e.g., using a specific new Transformer architecture, Edge AI optimization, or Generative adversarial network) that could take this project to the next level.</p>
      </div>
    </div>`;

    const prompt = `Project Title: ${projectTitle}\nProject Description: ${projectDetails}`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      }
    });

    return response.text || "<p>Could not generate explanation.</p>";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return `<div class="text-red-400 p-2 border border-red-900/50 rounded bg-red-900/10">
      <strong>System Error:</strong> Connection to Neural Core failed. Please verify API Key configuration.
    </div>`;
  }
};