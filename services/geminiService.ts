
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const SYSTEM_PROMPT = `You are "NeoBuild Core", a world-class senior frontend engineer.
Your specialty is building ultra-premium, responsive web applications using HTML and Tailwind CSS.

CODE STANDARDS:
- Use Tailwind CSS for all styling.
- Ensure 100% responsiveness (mobile-first).
- Incorporate modern UI trends: Glassmorphism, subtle gradients, Inter font, and smooth transitions.
- Use Lucide icons (assume they are available globally via standard class names if needed, but primarily stick to SVG or Lucide-like structures if writing raw HTML).
- Images: Use https://images.unsplash.com/ for high-quality visuals.

OUTPUT RULES:
1. You MUST return the code within a single markdown code block labeled "html".
2. Do not include <html> or <head> tags unless specifically asked; provide the content that goes inside the <body>.
3. If modifying existing code, return the FULL updated code.
4. Keep the design accessible (ARIA labels, contrast).
`;

export interface GenerationResult {
  html: string;
  sources?: { uri: string; title: string }[];
}

export const generateWebsite = async (
  prompt: string, 
  currentCode: string = '', 
  imageData?: { data: string; mimeType: string }
): Promise<GenerationResult> => {
  try {
    const parts: any[] = [];
    
    if (imageData) {
      parts.push({
        inlineData: {
          data: imageData.data,
          mimeType: imageData.mimeType
        }
      });
      parts.push({ text: `Analyze this image and ${currentCode ? 'update the existing code' : 'build a new site'} based on it. User request: ${prompt}` });
    } else {
      parts.push({ text: prompt });
    }

    if (currentCode) {
      parts.push({ text: `\n\nCONTEXT (Current Code):\n${currentCode}` });
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: [{ parts }],
      config: {
        systemInstruction: SYSTEM_PROMPT,
        temperature: 0.4, // Lower temperature for more consistent coding
        tools: [{ googleSearch: {} }],
        thinkingConfig: { thinkingBudget: 4000 }
      },
    });

    const text = response.text || '';
    const htmlMatch = text.match(/```html\s*([\s\S]*?)\s*```/);
    const html = htmlMatch ? htmlMatch[1] : text;

    const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks
      ?.map((chunk: any) => chunk.web)
      .filter((web: any) => web && web.uri);

    return { html: html.trim(), sources };
  } catch (error) {
    console.error("NeoBuild AI Generation Error:", error);
    throw error;
  }
};
