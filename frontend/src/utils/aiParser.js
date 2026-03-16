import { GoogleGenerativeAI } from "@google/generative-ai";

const JSON_PROMPT = `
You are an expert ecommerce product catalog extractor for a cosmetics and beauty brand called ZaraBeauty.
Analyze the product image(s) and respond with ONLY a raw JSON object.
Do not include markdown code blocks, backticks, or any extra text.

JSON format to return:
{
  "name": "product name from the label",
  "brand": "brand name on the packaging",
  "category": "one of: skincare, makeup, haircare, fragrance, body",
  "description": "a 2-3 sentence elegant marketing description based on what you see",
  "price": null,
  "stock": 50,
  "ingredients": "comma-separated visible ingredients if any",
  "tags": "comma-separated relevant tags",
  "shades": [
    { "name": "shade name", "hex": "#hexcode" }
  ]
}
`;

// ─── Helper: convert a Firebase Storage URL to a base64 inlineData part for Gemini ───
async function urlToGeminiPart(url) {
  const response = await fetch(url);
  const blob = await response.blob();
  const base64 = await new Promise((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result.split(',')[1]);
    reader.readAsDataURL(blob);
  });
  return { inlineData: { data: base64, mimeType: blob.type } };
}

// ─── Primary: Gemini 1.5 Flash Vision ───────────────────────────────────────────────
async function runGemini(images) {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  if (!apiKey) throw new Error("No Gemini key");

  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

  const urls = [images.front, images.back, images.side, ...(images.gallery || [])].filter(Boolean);
  const imageParts = await Promise.all(urls.map(urlToGeminiPart));

  const result = await model.generateContent([JSON_PROMPT, ...imageParts]);
  const text = result.response.text().replace(/```json/g, '').replace(/```/g, '').trim();
  return JSON.parse(text);
}

// ─── Fallback: Groq llama-4-scout-17b-16e-instruct (vision) ─────────────────────────
async function runGroq(images) {
  const apiKey = import.meta.env.VITE_GROQ_API_KEY;
  if (!apiKey) throw new Error("No Groq key");

  // Build the image content blocks for Groq's OpenAI-compatible vision API
  const imageUrls = [images.front, images.back, images.side, ...(images.gallery || [])].filter(Boolean);
  const imageContent = imageUrls.map(url => ({
    type: "image_url",
    image_url: { url }
  }));

  const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: "meta-llama/llama-4-scout-17b-16e-instruct",
      messages: [
        {
          role: "user",
          content: [
            { type: "text", text: JSON_PROMPT },
            ...imageContent
          ]
        }
      ],
      temperature: 0.3,
      max_tokens: 1024
    })
  });

  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.error?.message || "Groq request failed");
  }

  const data = await response.json();
  const text = data.choices[0]?.message?.content?.replace(/```json/g, '').replace(/```/g, '').trim();
  return JSON.parse(text);
}

// ─── Final Fallback: hardcoded mock ─────────────────────────────────────────────────
function mockParser() {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({
        name: "Beauty Product (MOCK — add API key)",
        brand: "ZaraBeauty",
        category: "skincare",
        description: "A premium beauty product by ZaraBeauty. Please configure your Gemini or Groq API key in frontend/.env to enable real AI extraction.",
        price: null,
        stock: 50,
        ingredients: "",
        tags: "beauty, zarabeauty",
        shades: []
      });
    }, 1500);
  });
}

// ─── Main export: tries Gemini → Groq → Mock ────────────────────────────────────────
export async function extractProductDetails(images) {
  // 1. Try Gemini
  try {
    console.log("[AI] Using Gemini 1.5 Flash Vision...");
    const result = await runGemini(images);
    console.log("[AI] Gemini extraction successful:", result);
    return result;
  } catch (geminiErr) {
    console.warn("[AI] Gemini failed:", geminiErr.message, "– trying Groq fallback...");
  }

  // 2. Try Groq
  try {
    console.log("[AI] Using Groq llama-4-scout Vision...");
    const result = await runGroq(images);
    console.log("[AI] Groq extraction successful:", result);
    return result;
  } catch (groqErr) {
    console.warn("[AI] Groq failed:", groqErr.message, "– using mock data.");
  }

  // 3. Return mock data
  return mockParser();
}
