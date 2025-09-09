import { GoogleGenAI, Modality } from "@google/genai";
import * as fs from "node:fs";
import "dotenv/config";
import { uploadBuffer } from "./cloudConfig.js";

export default async function ImageFromText(userInput="") {

  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
  });

  const prompt =userInput

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash-image-preview",
    contents: prompt,
  });
  for (const part of response.candidates[0].content.parts) {
    if (part.text) {
      console.log(part.text);
    } else if (part.inlineData) {
      const imageData = part.inlineData.data;
      const buffer = Buffer.from(imageData, "base64");
      
      const result = await uploadBuffer(buffer);
      console.log("TextAndImageToImage is called");
      return result.secure_url;
    }
  }
}