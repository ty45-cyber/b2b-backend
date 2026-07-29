import { GoogleGenerativeAI } from "@google/generative-ai";

export interface LLMInput {
  item: string;
  vendorPrice: number;
  targetPrice: number;
  turn: number;
}

export async function callLLM(input: LLMInput) {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    throw new Error("GEMINI_API_KEY environment variable is not set.");
  }

  const genAI = new GoogleGenerativeAI(apiKey);

  // Using gemini-1.5-flash for fast response times
  const model = genAI.getGenerativeModel({
    model: "gemini-1.5-flash",
    generationConfig: {
      responseMimeType: "application/json",
    },
  });

  const prompt = `You are a B2B AI Negotiation Agent procuring: ${input.item}.
Vendor current quote: $${input.vendorPrice}.
Target buyer budget: $${input.targetPrice}.
Current negotiation turn: ${input.turn}.

Analyze the situation, apply negotiation tactics, and respond STRICTLY in JSON matching this exact structure:
{
  "dealStatus": "negotiating", 
  "agentStep": {
    "reasoning": "brief strategic explanation",
    "confidenceScore": 85,
    "tacticsUsed": ["Anchoring", "Volume Discounting"],
    "proposedPrice": 2000,
    "messageToVendor": "We appreciate the offer, but our target budget is lower..."
  },
  "vendorResponse": {
    "vendorPrice": 2200,
    "vendorMessage": "We can drop to $2200 if you order today."
  }
}

Note on dealStatus: Set to "accepted" if vendor price meets target price, "rejected" if turn > 5 without progress, otherwise "negotiating".`;

  const result = await model.generateContent(prompt);
  const text = result.response.text();

  try {
    return JSON.parse(text);
  } catch (err) {
    console.error("Failed to parse Gemini JSON output:", text);
    throw new Error("Invalid JSON response from Gemini API");
  }
}