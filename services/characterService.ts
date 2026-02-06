
import { GoogleGenAI, Type } from "@google/genai";
import { Character, CharacterClass } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateCharacterDetails(selectedClass: CharacterClass): Promise<Character> {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Generate a detailed fantasy character profile for a ${selectedClass}.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING, description: "A cool fantasy title, e.g., 'The Shadow Weaver'" },
          lore: { type: Type.STRING, description: "A two-sentence epic backstory" },
          primaryAbility: { type: Type.STRING, description: "A unique ability name" },
          rarity: { type: Type.STRING, enum: ["Common", "Rare", "Epic", "Legendary"] },
          attributes: {
            type: Type.OBJECT,
            properties: {
              strength: { type: Type.INTEGER },
              agility: { type: Type.INTEGER },
              intelligence: { type: Type.INTEGER },
              stamina: { type: Type.INTEGER }
            },
            required: ["strength", "agility", "intelligence", "stamina"]
          }
        },
        required: ["title", "lore", "primaryAbility", "rarity", "attributes"]
      }
    }
  });

  const data = JSON.parse(response.text.trim());
  
  return {
    name: selectedClass, // Following prompt: Name matches one of the three classes
    className: selectedClass,
    ...data
  };
}
