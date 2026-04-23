import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY || "";
const genAI = new GoogleGenerativeAI(apiKey);

export const analyzePlantImage = async (base64Image: string) => {
  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

  const prompt = `
    You are an expert plant pathologist. Analyze the provided image of a plant.
    
    1. Determine if the image contains a plant. 
    2. If the image is NOT a plant (e.g., a car, a building, a person, or generic object), return EXACTLY: "This is not a plant image".
    3. If it IS a plant, identify if it has any diseases.
    4. If no plant health issues are found, state that the plant is healthy.
    5. If a disease is found, provide:
       - **Disease Name**: Common name of the disease.
       - **Symptoms**: Brief description of visual signs.
       - **Treatment**: Actionable steps to cure or manage the disease.
    
    Return the response in a clear, professional format with headers. 
    If the image is off-topic, be polite but firm as per instructions.
  `;

  const result = await model.generateContent([
    prompt,
    {
      inlineData: {
        data: base64Image,
        mimeType: "image/jpeg", // We'll handle different types in the route
      },
    },
  ]);

  const response = await result.response;
  return response.text();
};
