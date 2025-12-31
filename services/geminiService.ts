import { GoogleGenAI, GenerateContentResponse, Chat } from "@google/genai";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

// --- Chat & Search Grounding ---

export const createChatSession = (modelName: string = 'gemini-3-flash-preview'): Chat => {
  const ai = getAI();
  return ai.chats.create({
    model: modelName,
    config: {
      systemInstruction: `You are a senior Islamic Jurist (Mufti) specializing in inheritance law (Ilm al-Fara'id). 
      You have expertise in all 5 schools: Hanafi, Shafi, Maliki, Hanbali, and Jafari (Shia).
      Provide evidence from Quran and Sunnah.
      When users ask about calculations, explain the logic of fractions (e.g., 1/8, 2/3).
      Always be respectful, precise, and authoritative.`,
      tools: [{ googleSearch: {} }] // Enable Grounding
    }
  });
};

export const sendMessageToChat = async (chat: Chat, message: string): Promise<{ text: string; sources: any[] }> => {
  try {
    const result: GenerateContentResponse = await chat.sendMessage({ message });
    const text = result.text || "I could not generate a response.";
    
    // Extract search grounding metadata if available
    const sources = result.candidates?.[0]?.groundingMetadata?.groundingChunks
      ?.map((chunk: any) => chunk.web)
      .filter((web: any) => web) || [];

    return { text, sources };
  } catch (error) {
    console.error("Chat Error:", error);
    return { text: "I apologize, but I am having trouble connecting to the knowledge base right now.", sources: [] };
  }
};

// --- Image Editing (Gemini 2.5 Flash Image) ---

export const editImageWithAI = async (
  imageBase64: string, 
  prompt: string, 
  mimeType: string = 'image/png'
): Promise<string | null> => {
  const ai = getAI();
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image', // Nano banana for editing
      contents: {
        parts: [
          {
            inlineData: {
              data: imageBase64,
              mimeType: mimeType,
            },
          },
          {
            text: prompt,
          },
        ],
      },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error) {
    console.error("Image Edit Error:", error);
    throw error;
  }
};

// --- Video Generation (Veo 3.1) ---

export const generatePropertyVideo = async (
  imageBase64: string,
  prompt: string = "Cinematic slow motion pan of this property"
): Promise<string | null> => {
  const ai = getAI();
  
  try {
    // Check for paid key selection availability (simulated check as per guidelines)
    // Cast window to any to avoid type declaration conflicts with existing AIStudio types
    const win = window as any;
    if (win.aistudio && typeof win.aistudio.hasSelectedApiKey === 'function') {
        const hasKey = await win.aistudio.hasSelectedApiKey();
        if (!hasKey) {
             await win.aistudio.openSelectKey();
             // Assume success after dialog
        }
    }

    // Create a new instance with potentially updated key
    const paidAi = new GoogleGenAI({ apiKey: process.env.API_KEY });

    let operation = await paidAi.models.generateVideos({
      model: 'veo-3.1-fast-generate-preview',
      image: {
        imageBytes: imageBase64,
        mimeType: 'image/png', 
      },
      prompt: prompt,
      config: {
        numberOfVideos: 1,
        resolution: '720p',
        aspectRatio: '16:9'
      }
    });

    // Polling loop
    while (!operation.done) {
      await new Promise(resolve => setTimeout(resolve, 5000)); // Poll every 5s
      operation = await paidAi.operations.getVideosOperation({ operation });
    }

    const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
    if (!downloadLink) return null;

    // Fetch the actual video bytes
    const videoRes = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
    const videoBlob = await videoRes.blob();
    return URL.createObjectURL(videoBlob);

  } catch (error) {
    console.error("Veo Error:", error);
    throw error;
  }
};