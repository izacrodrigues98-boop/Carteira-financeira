
import { GoogleGenAI } from "@google/genai";
import { Transaction } from "../types";

export const getFinancialAdvice = async (transactions: Transaction[]): Promise<string> => {
  // Always use a named parameter and direct process.env.API_KEY for initialization as per guidelines
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const summary = transactions.map(t => 
    // Fix: Using categoryId instead of category as per Transaction interface
    `- ${t.date}: ${t.description} (${t.type}): ${t.amount}€ na categoria ${t.categoryId}`
  ).join('\n');

  const prompt = `
    És um consultor financeiro experiente em Portugal. 
    Analisa os seguintes gastos e ganhos de um utilizador e fornece 3 dicas curtas e práticas em Português de Portugal (PT-PT) para melhorar a sua saúde financeira.
    Sê encorajador mas direto.
    
    Transações:
    ${summary}
    
    Mantém a resposta curta (máximo 150 palavras).
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    // Use .text property directly instead of .text() or fallback chains
    return response.text || "Não foi possível gerar dicas de momento. Continua a registar os teus gastos!";
  } catch (error) {
    console.error("Erro ao chamar Gemini:", error);
    return "Ocorreu um erro ao analisar as tuas finanças. Tenta novamente mais tarde.";
  }
};
