import { GoogleGenAI, Type } from "@google/genai";

// Initialize the GoogleGenAI client instance directly using process.env.API_KEY
export const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const summarizeCallNotes = async (notes: string): Promise<string> => {
  if (!process.env.API_KEY) return "API Key missing. Cannot generate summary.";

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Summarize the following sales call notes into a concise, professional activity log entry. Highlight key action items if any.\n\nNotes: ${notes}`,
    });
    return response.text || "Could not generate summary.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error generating summary.";
  }
};

export const generateEmailDraft = async (recipientName: string, context: string): Promise<{ subject: string; body: string }> => {
  if (!process.env.API_KEY) throw new Error("API Key missing");

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Draft a professional sales email to ${recipientName} based on this context: "${context}". Return JSON with "subject" and "body".`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            subject: { type: Type.STRING },
            body: { type: Type.STRING },
          },
          required: ["subject", "body"],
        }
      }
    });
    
    const text = response.text;
    if (!text) throw new Error("No response");
    return JSON.parse(text);
  } catch (error) {
    console.error("Gemini Error:", error);
    throw error;
  }
};

// Audio utils for Live API
export function base64ToArrayBuffer(base64: string) {
  const binaryString = window.atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes.buffer;
}

export function arrayBufferToBase64(buffer: ArrayBuffer) {
  let binary = '';
  const bytes = new Uint8Array(buffer);
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return window.btoa(binary);
}
