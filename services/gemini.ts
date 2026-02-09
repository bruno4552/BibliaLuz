
import { GoogleGenAI, Type } from "@google/genai";
import { ChatMessage } from "../types";

// Always use named parameter for apiKey and obtain it directly from process.env.API_KEY
const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getVerseOfTheDay = async () => {
  const ai = getAI();
  try {
    // Geramos um número aleatório para o prompt e para o seed da configuração
    const randomFactor = Math.floor(Math.random() * 1000000);
    
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      // Incluímos o fator aleatório no prompt para que a IA não cacheie a resposta
      contents: `Escolha um versículo bíblico inspirador, curto e TOTALMENTE ALEATÓRIO da Bíblia Sagrada (NVI). Não repita o mesmo versículo de chamadas anteriores. Use este ID de variação: ${randomFactor}. Retorne apenas o JSON com 'text' e 'ref'.`,
      config: {
        responseMimeType: "application/json",
        seed: randomFactor, // O seed garante que a geração mude conforme o número muda
        temperature: 1.0,   // Aumentamos a temperatura para máxima criatividade/variedade
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            text: { type: Type.STRING },
            ref: { type: Type.STRING }
          },
          required: ["text", "ref"]
        }
      }
    });
    return JSON.parse(response.text || '{}');
  } catch {
    // Fallback caso a API falhe, pegamos um dos clássicos aleatoriamente
    const fallbacks = [
      { text: "O Senhor é o meu pastor, nada me faltará.", ref: "Salmos 23:1" },
      { text: "Tudo posso naquele que me fortalece.", ref: "Filipenses 4:13" },
      { text: "O Senhor te abençoe e te guarde.", ref: "Números 6:24" },
      { text: "No mundo tereis aflições, mas tende bom ânimo; eu venci o mundo.", ref: "João 16:33" }
    ];
    return fallbacks[Math.floor(Math.random() * fallbacks.length)];
  }
};

export const generateVerseImage = async (verse: string) => {
  const ai = getAI();
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: `A beautiful, cinematic, high-quality, spiritual artistic landscape or abstract conceptual art representing this bible verse: "${verse}". No text in the image, peaceful colors.` }]
      },
      config: {
        imageConfig: { aspectRatio: "16:9" }
      }
    });
    
    if (response.candidates?.[0]?.content?.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          return `data:image/png;base64,${part.inlineData.data}`;
        }
      }
    }
    return null;
  } catch {
    return null;
  }
};

export const getBiblicalPlaceInfo = async (query: string) => {
  const ai = getAI();
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Explique a importância bíblica de ${query} e onde esse lugar se localiza hoje no mundo real.`,
      config: {
        tools: [{ googleMaps: {} }],
      }
    });
    return {
      text: response.text,
      maps: response.candidates?.[0]?.groundingMetadata?.groundingChunks
    };
  } catch (e) {
    return { text: "Não conseguimos localizar este lugar no momento sagrado." };
  }
};

export const getPastoralPrayer = async (request: string) => {
  const ai = getAI();
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Como um pastor intercessor, responda a este pedido de oração: "${request}". Escreva uma oração curta e poderosa e uma palavra de encorajamento bíblico.`,
      config: {
        systemInstruction: "Você é o Pastor Intercessor da BíbliaLuz. Sua missão é consolar e orar fervorosamente."
      }
    });
    return response.text;
  } catch {
    return "Deus ouviu o seu clamor. Estamos unidos em oração com você.";
  }
};

export const getBiblicalExplanation = async (verse: string) => {
  const ai = getAI();
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Como um pastor amoroso, explique este versículo: "${verse}". Use uma linguagem profunda, focando em como aplicar isso no dia a dia. Termine com uma oração de 1 frase.`,
      config: {
        systemInstruction: "Você é o Mentor da BíbliaLuz. Seja encorajador, use metáforas e fundamente na sã doutrina."
      }
    });
    return response.text;
  } catch (err) {
    return "Que o Espírito Santo ilumine seu entendimento.";
  }
};

export const getBibleVerses = async (book: string, chapter: number) => {
  const ai = getAI();
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Retorne todos os versículos de ${book} capítulo ${chapter} na versão NVI. Retorne APENAS o JSON.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            verses: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  number: { type: Type.INTEGER },
                  text: { type: Type.STRING }
                },
                required: ["number", "text"]
              }
            }
          },
          required: ["verses"]
        }
      }
    });
    const parsed = JSON.parse(response.text || '{"verses":[]}');
    return parsed.verses || [];
  } catch (e) {
    return [];
  }
};

export const chatWithMentor = async (message: string, history: ChatMessage[], audioData?: { data: string, mimeType: string }) => {
  const ai = getAI();
  try {
    const contents: any[] = history.map(m => ({
      role: m.role,
      parts: [{ text: m.content }]
    }));

    const newParts: any[] = [{ text: message || "Analisar minha dúvida anterior." }];
    if (audioData) {
      newParts.push({ inlineData: { data: audioData.data, mimeType: audioData.mimeType } });
    }

    contents.push({ role: 'user', parts: newParts });

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: contents,
      config: {
        systemInstruction: "Você é o 'Pastor Digital' da BíbliaLuz. Responda sempre com base na Bíblia (NVI). Use áudio ou texto conforme enviado. Seja um conselheiro sábio e fiel."
      }
    });
    return response.text;
  } catch (err) {
    return "A conexão falhou, mas a graça de Deus é suficiente.";
  }
};
