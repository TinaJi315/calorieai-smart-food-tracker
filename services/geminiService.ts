
import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult } from "../types";

const API_KEY = process.env.API_KEY || "";

export const analyzeFoodImage = async (base64Image: string): Promise<AnalysisResult> => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  const prompt = "Analyze this food image. Provide the food name, estimated total calories, and macro-nutrients (protein, carbs, fat in grams). If you are uncertain, provide your best estimate based on common portion sizes.";

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        {
          role: "user",
          parts: [
            { text: prompt },
            {
              inlineData: {
                mimeType: "image/jpeg",
                data: base64Image.split(",")[1] || base64Image
              }
            }
          ]
        }
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            foodName: { type: Type.STRING, description: "Name of the food identified" },
            calories: { type: Type.NUMBER, description: "Estimated total calories" },
            protein: { type: Type.NUMBER, description: "Protein in grams" },
            carbs: { type: Type.NUMBER, description: "Carbohydrates in grams" },
            fat: { type: Type.NUMBER, description: "Fats in grams" },
            confidence: { type: Type.NUMBER, description: "Confidence score between 0 and 1" }
          },
          required: ["foodName", "calories", "protein", "carbs", "fat", "confidence"]
        }
      }
    });

    const result = JSON.parse(response.text || "{}");
    return {
      ...result,
      imageUrl: base64Image,
      confidence: result.confidence * 100 // Convert to percentage
    };
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw error;
  }
};
