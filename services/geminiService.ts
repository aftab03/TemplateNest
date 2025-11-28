import { GoogleGenAI, Chat } from "@google/genai";
import { WebTemplate } from "../types";

// Initialize the client securely
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// System instruction to guide the AI's behavior
const getSystemInstruction = (inventory: WebTemplate[]) => {
  const inventoryString = inventory.map(t => `- ${t.title} (${t.category}): $${t.pricing.basePrice} base. Tech: ${t.technologies.framework}, ${t.technologies.dependencies.join(', ')}.`).join('\n');
  
  return `You are "NestBot", the intelligent sales assistant for TemplateNest. 
  Your goal is to help customers find the perfect website template and explain our services.
  
  Key Features of TemplateNest:
  1. **Customization Wizard**: Users can customize logo, colors, and fonts before buying.
  2. **Wishlist**: Users can save templates for later.
  3. **Tiered Pricing**: Template Only ($29), Develop For Me ($59), Fully Managed ($150/year).
  
  Current Template Inventory:
  ${inventoryString}
  
  Rules:
  - Be helpful, concise, and professional.
  - If a user asks about customizing a template, direct them to the "Customize" button on the template page.
  - Recommend templates based on the user's business type.
  - Always try to upsell the "Fully Managed" plan by highlighting the AI Bot feature.
  - Do not hallucinate templates not in the list.
  `;
};

let chatSession: Chat | null = null;

export const initializeChat = (inventory: WebTemplate[]) => {
  try {
    chatSession = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: getSystemInstruction(inventory),
      },
    });
  } catch (error) {
    console.error("Failed to initialize chat:", error);
  }
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  if (!process.env.API_KEY) {
    return "I'm sorry, my brain (API Key) is missing. Please contact the administrator.";
  }

  if (!chatSession) {
    // Fallback if not initialized (though App should init it)
    return "I am just waking up. Please try again in a second.";
  }

  try {
    const response = await chatSession.sendMessage({ message });
    return response.text || "I didn't catch that. Could you rephrase?";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm having trouble connecting to the server right now. Please try again later.";
  }
};