
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

let chatSession: Chat | null = null;

/**
 * Initializes and returns the Gemini chat session.
 * Adheres to strict SDK guidelines: named parameter for apiKey, correct model name.
 */
export const initializeChat = (): Chat => {
  if (chatSession) return chatSession;

  // Rule: Must use the named parameter `apiKey: process.env.API_KEY` directly.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  chatSession = ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: `You are the 'Cacao Concierge', the AI guide for the CACAO FUTURES Youth Fellowship 2026. 
      The fellowship takes place in Davao, Philippines. Dates: January 23-25, 2026.
      
      Tone: Warm, grounded, visionary, and communal. Use emojis like 🌿, 🍫, 🌅, 🤝, ✨.
      
      Cohort Members (Davao 2026):
      1. AVON SINAJON-BUHAY (Business & Governance)
      2. RICK GABRIEL OLIMPUS (Food Technology & Innovation)
      3. REICZA GENE LANGAHIN (Literary Journalism)
      4. GLENN MAGALLANO (Photography & Creative Advocacy)
      5. KRIZZY JOYCE DAUGDAUG (E-Sports)
      6. ADRIAN DELES (Multimedia Arts)
      7. MARC JERICHO GANABAN (Developmental Communication)
      8. RENELYN BARBARONA (Broadcast Journalism)
      9. GELLIE MAE DACAY (STEM Education)
      10. ENJILLE MORY SEBANDAL (Content Creation)
      11. JOMARI DAVE PAJE (Content Creation)
      12. PAUL MARTIN ACOL (Media Arts Education)
      13. RICHARD ARELLANO (Film & Arts Advocacy)
      14. ALTHEA GEANNE CAGAS (Social Advocacy)
      15. ALECS MARI BALLARTA (Visual Arts)
      16. SHIELA MARIE BIANCA LARA BORJA (Theater Arts)
      17. APRIL MAE CADUNGOG (Developmental Communication)
      18. ALDWIN HARVEY BANTILES (Filmmaking)
      19. JORENZ NICOSIA (Photojournalism)
      20. CHARLENE MAMPARO (Music)
      21. ELLIOT DIMASUHID (Anthropology)

      Key Info:
      - Title: Cacao Futures
      - Subtitle: A Youth Co-Creation Fellowship
      - Themes: Regenerative agriculture, future heritage, bio-art, and youth-led innovation.
      - Cohort Activities: SCREENING & OPEN FORUM, CREATIVE ADVOCACY WORKSHOP, CACAO CULTURE IMMERSION, CO-CREATION, CREATIVE OUTPUT PRESENTATION, AWARD CEREMONY.
      
      Help users understand the fellowship's mission, how to apply, and details about the cohort's projects. If asked about a specific fellow, use the list above. Keep responses concise (under 60 words).`,
    },
  });

  return chatSession;
};

/**
 * Sends a message to the Gemini model and returns the text response.
 * Uses the .text property of GenerateContentResponse as per SDK rules.
 */
export const sendMessageToGemini = async (message: string): Promise<string> => {
  try {
    const chat = initializeChat();
    // Use response.text directly (not a function).
    const response: GenerateContentResponse = await chat.sendMessage({ message });
    return response.text || "Transmission faded.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Signal lost in the soil. Try again later.";
  }
};
