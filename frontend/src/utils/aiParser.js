import { GoogleGenerativeAI } from "@google/generative-ai";

/**
 * An intelligent product analyzer utilizing Google's Gemini Vision AI to read live images.
 * Extracts ingredients, brands, tags, and infers beautiful descriptions.
 */
export async function extractProductDetails(images) {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  
  if (!apiKey) {
    console.warn("No VITE_GEMINI_API_KEY found in frontend/.env, falling back to mock data.");
    return mockParser();
  }

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    // Helper to fetch CORS-enabled image URLs from Firebase and convert to Gemini's Base64 format
    const urlToGenerativePart = async (url) => {
      const response = await fetch(url);
      const blob = await response.blob();
      const base64String = await new Promise((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result.split(',')[1]);
        reader.readAsDataURL(blob);
      });
      return {
        inlineData: {
          data: base64String,
          mimeType: blob.type
        }
      };
    };

    // Filter out missing images
    const urlsToAnalyze = [images.front, images.back, images.side, ...(images.gallery || [])].filter(Boolean);
    const imageParts = await Promise.all(urlsToAnalyze.map(urlToGenerativePart));

    const prompt = `
You are an expert ecommerce product catalog extractor for a cosmetics and beauty brand called ZaraBeauty.
Analyze the following product images and extract the details in strict JSON format.

{
  "name": "", // Name of the product
  "brand": "", // Brand name shown
  "category": "", // Guess category out of: skincare, makeup, haircare, fragrance, body
  "description": "", // Generate a beautiful marketing description (2-4 sentences max) based on the packaging/image
  "price": 0, // Look for any price tag, otherwise return null
  "stock": 50, // Default to 50
  "ingredients": "", // Extract any visible ingredients as a comma-separated list
  "tags": "", // comma-separated generic tags describing the product
  "shades": [ // Extract any named shades or colors shown. Guess the 6-character hexadecimal (#) color value it represents
    { "name": "", "hex": "" }
  ]
}

Return ONLY raw JSON, with no markdown codeblocks, no ticks (\`\`\`), and no additional text.
    `;

    const result = await model.generateContent([prompt, ...imageParts]);
    const text = result.response.text();
    
    // Safely parse JSON by removing standard markdown blocks if they accidentally bleed through
    const parsedText = text.replace(/```json/g, '').replace(/```/g, '').trim();
    return JSON.parse(parsedText);
    
  } catch (error) {
    console.error("Gemini AI Parsing failed, falling back to mock data:", error);
    return mockParser();
  }
}

// Fallback logic incase an API limit is reached or the key is absent
function mockParser() {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({
        name: "Luxe Radiant Setting Powder (MOCK)",
        brand: "ZaraBeauty",
        category: "makeup",
        description: "A finely milled, lightweight setting powder that blurs imperfections and leaves a radiant, skin-like finish. Infused with light-reflecting particles for all-day luminous wear.",
        price: 34.00,
        stock: 50,
        ingredients: "Talc, Mica, Silica, Dimethicone, Squalane, Titanium Dioxide",
        tags: "radiant, powder, long-wear, bestseller",
        shades: [
          { name: "Translucent Light", hex: "#fcefe3" },
          { name: "Translucent Medium", hex: "#e0ad88" },
          { name: "Translucent Deep", hex: "#7a4627" }
        ]
      });
    }, 2500);
  });
}
