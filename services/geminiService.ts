
import { GoogleGenAI, Type } from "@google/genai";
import { Bed } from "../types";

export const getHospitalInsights = async (beds: Bed[]) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `Analise os seguintes dados de leitos hospitalares para fiscalização e forneça um resumo executivo, 
  identificando gargalos de ocupação, leitos que precisam de agilidade na limpeza e sugestões de otimização de fluxo.
  Dados: ${JSON.stringify(beds)}`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction: "Você é um consultor especialista em gestão hospitalar focado em eficiência operacional e fiscalização.",
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Insight Error:", error);
    return "Não foi possível carregar os insights de IA no momento.";
  }
};
