import { GoogleGenAI, Type } from "@google/genai";

const apiKey = process.env.API_KEY || '';

// Initialize client securely. 
// Note: In a production app, never expose API keys on the client side. 
// This is for demonstration purposes within the secure sandbox environment.
const ai = new GoogleGenAI({ apiKey });

const MODEL_NAME = 'gemini-2.5-flash';

/**
 * Analyzes a reference photo to generate a physical description.
 * This helps matching and searching.
 */
export const analyzeReferencePhoto = async (base64Image: string): Promise<string> => {
  if (!apiKey) return "API Key not configured.";

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: 'image/jpeg',
              data: base64Image.split(',')[1] || base64Image
            }
          },
          {
            text: "Identify the main person in this image (the user taking a selfie or the clear subject). Provide a 1-sentence physical description focusing on distinguishing features (hair color, clothing, accessories) to help others find this person in crowd photos. Language: Chinese."
          }
        ]
      }
    });

    return response.text || "无法生成描述";
  } catch (error) {
    console.error("Gemini analysis error:", error);
    return "AI 分析服务暂时不可用";
  }
};

/**
 * Compares a submitted crowd photo with a reference selfie to see if there is a match.
 */
export const checkPhotoMatch = async (
  referenceBase64: string, 
  submittedBase64: string
): Promise<{ score: number; reasoning: string }> => {
  if (!apiKey) return { score: 0, reasoning: "API Key Missing" };

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: {
        parts: [
          {
            text: "First Image (Reference Person):"
          },
          {
            inlineData: {
              mimeType: 'image/jpeg',
              data: referenceBase64.split(',')[1] || referenceBase64
            }
          },
          {
            text: "Second Image (Crowd/Scene):"
          },
          {
            inlineData: {
              mimeType: 'image/jpeg',
              data: submittedBase64.split(',')[1] || submittedBase64
            }
          },
          {
            text: `Analyze if the person in the First Image is present in the Second Image. 
            Ignore minor differences in angle or lighting. 
            Return a JSON object with:
            - 'score': A number between 0 and 100 representing confidence.
            - 'reasoning': A short explanation in Chinese.`
          }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            score: { type: Type.NUMBER },
            reasoning: { type: Type.STRING }
          },
          required: ["score", "reasoning"]
        }
      }
    });

    const jsonText = response.text;
    if (!jsonText) throw new Error("Empty response");
    
    const result = JSON.parse(jsonText);
    return result;

  } catch (error) {
    console.error("Gemini match error:", error);
    return { score: 0, reasoning: "AI 比对失败" };
  }
};