import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // This is a fallback for development and a clear indicator if the key is missing.
  // In a real production environment, the build process should fail if the key is not set.
  console.error("Gemini API key not found. Please set the API_KEY environment variable.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

async function generateFact(prompt: string): Promise<string> {
  if (!API_KEY) {
    return "The ocean is vast and full of wonders! (API key not configured)";
  }

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
            temperature: 0.8,
            topP: 0.9,
            thinkingConfig: { thinkingBudget: 0 } // For low latency
        }
    });

    const text = response.text;
    
    if (text) {
      return text.trim();
    } else {
      throw new Error("No text returned from API.");
    }
  } catch (error) {
    console.error("Error fetching fact from Gemini API:", error);
    // Return a generic fallback on error
    return "The ocean is a mysterious place with many secrets yet to be discovered!";
  }
}

function getDepthZone(depth: number): string {
    if (depth <= 200) return 'Sunlight Zone (Epipelagic)';
    if (depth <= 1000) return 'Twilight Zone (Mesopelagic)';
    if (depth <= 2000) return 'Midnight Zone (Bathypelagic)';
    return 'Abyss (Abyssopelagic)';
}

export async function getOceanFact(oceanRegion: string, depth: number): Promise<string> {
  const zone = getDepthZone(depth);
  const prompt = `Tell me a single, short, fun, and surprising fact about marine life or oceanography related to the ${zone} (around ${depth}m deep) in the ${oceanRegion}. Be concise and engaging for a game. Maximum 150 characters.`;
  const fact = await generateFact(prompt);
  return fact || `Did you know? The ${oceanRegion} at ${depth}m is full of wonders!`;
}

export async function getBadgeFact(badgeName: string, badgeDescription: string): Promise<string> {
    const prompt = `A player just unlocked an achievement in an ocean exploration game. The badge is called "${badgeName}" and the reason is "${badgeDescription}". Give them a single, short, surprising, and related fun fact to celebrate. Keep it engaging and under 150 characters.`;
    const fact = await generateFact(prompt);
    return fact || `Unlocking the "${badgeName}" badge is a great achievement! Keep exploring!`;
}