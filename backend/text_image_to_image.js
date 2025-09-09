import { GoogleGenAI, Modality } from "@google/genai";
import "dotenv/config";
import axios from "axios";
import { fileTypeFromBuffer } from "file-type";
import * as fs from "node:fs";

export default async function TextAndImageToImage(userInput = "convert the tshirt color to black and goldern shiny background", imageUrl = "https://res.cloudinary.com/dmtbkkusd/image/upload/v1757401900/genAi/fcnmlbzu0tkwxil9f8iq.jpg") {
  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
  });

  // Fetch the image from the URL
  const response = await axios.get(imageUrl, { responseType: 'arraybuffer' });
  const imageData = Buffer.from(response.data, 'binary');
  const base64Image = imageData.toString("base64");

  // Determine the MIME type from the buffer
  const fileType = await fileTypeFromBuffer(imageData);
  const mimeType = fileType ? fileType.mime : "image/jpeg"; // Default to JPEG if detection fails

  let Promtcontext = `
    Create a YouTube thumbnail with the following specifications:
    1.  **Dimensions**: 1280x720 pixels (standard YouTube thumbnail size).
    2.  **Input**:
        * **User Input**: ${userInput}
        * **Image**: A photo of a person for the thumbnail.
    3.  **Visuals**:
        * **Layout**: The main image of the person should be placed on the right side of the thumbnail.
        * **Text**: The key highlights from the provided user input (${userInput}) must be clearly and prominently displayed on the left side of the thumbnail. The text should be bold and easy to read.
        * **Watermark**: A "VIDHAN" watermark should be placed in the bottom-left section of the thumbnail.
    Example of what to highlight from user input: If the user input is "A tutorial on how to create a thumbnail with AI in 5 minutes," the key highlights would be "AI Thumbnail Tutorial" and "Create in 5 Mins."`;

  const prompt = [
    { text: Promtcontext },
    {
      inlineData: {
        mimeType: mimeType,
        data: base64Image,
      },
    },
  ];

  const generatedContentResponse = await ai.models.generateContent({
    model: "gemini-2.5-flash-image-preview",
    contents: prompt,
  });

  for (const part of generatedContentResponse.candidates[0].content.parts) {
    if (part.text) {
      console.log("text->", part.text);
    } else if (part.inlineData) {
      if (part.inlineData?.data) {
        const buffer = Buffer.from(part.inlineData.data, "base64");
        fs.writeFileSync("gemini-native-image.png", buffer);
        console.log("Image saved as gemini-native-image.png");
        return buffer;
      }
      console.log("TextAndImageToImage is called");
      return buffer;
    }
  }
}
// TextAndImageToImage();