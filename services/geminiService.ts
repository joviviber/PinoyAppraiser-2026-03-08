import { GoogleGenAI, Type } from "@google/genai";
import { PropertyDetails, AppraisalResult, MarketTrendsData, HeatmapData } from "../types";

// --- CONFIGURATION & ENV ---

// Safe access to environment variables for Vite or Standard environments
const getEnvVar = (key: string): string | undefined => {
  if (typeof import.meta !== 'undefined' && (import.meta as any).env) {
    return (import.meta as any).env[key] || (import.meta as any).env[`VITE_${key}`];
  }
  return (window as any).process?.env?.[key];
};

const GEMINI_API_KEY = getEnvVar('API_KEY') || getEnvVar('GEMINI_API_KEY');
const GROQ_API_KEY = getEnvVar('GROQ_API_KEY');

// Initialize Gemini Client
const geminiClient = GEMINI_API_KEY ? new GoogleGenAI({ apiKey: GEMINI_API_KEY }) : null;

// Constants
const GEMINI_MODEL_ID = "gemini-3-flash-preview";
const GROQ_MODEL_ID = "llama3-70b-8192"; // Meta AI Model

// --- MOCK DATA GENERATORS (Fallback) ---

const generateMockAppraisal = (details: PropertyDetails): AppraisalResult => {
  const cityRates: Record<string, number> = {
    "makati": 250000, "taguig": 240000, "bgc": 280000, "pasay": 210000,
    "mandaluyong": 180000, "ortigas": 190000, "pasig": 170000,
    "quezon city": 160000, "manila": 150000, "paranaque": 140000,
    "cebu": 145000, "davao": 135000
  };

  const normalizedCity = details.city.toLowerCase();
  let baseRate = 120000;
  
  for (const [key, rate] of Object.entries(cityRates)) {
    if (normalizedCity.includes(key)) {
      baseRate = rate;
      break;
    }
  }

  if (details.propertyType === "Vacant Lot") baseRate = baseRate * 0.60;
  if (details.propertyType === "Commercial Space") baseRate = baseRate * 1.4;

  const totalValue = baseRate * details.sizeSqm;
  const variance = totalValue * 0.12; 
  
  const averagePrice = Math.round(totalValue);
  const minPrice = Math.round(totalValue - variance);
  const maxPrice = Math.round(totalValue + variance);

  // Generate 7 years of history for Price Per Sqm, ensuring 2026 is included
  const currentYear = 2026;
  const priceTrend = [];
  
  // Growth multipliers simulating market fluctuation over 7 years
  const multipliers = [0.72, 0.76, 0.81, 0.85, 0.89, 0.94, 1.0];

  for (let i = 0; i < 7; i++) {
    const yearIndex = 6 - i; // 0 is oldest
    const multiplier = multipliers[i]; 
    const year = (currentYear - yearIndex).toString(); // e.g., 2026-6=2020, 2026-0=2026
    
    priceTrend.push({
      year: year,
      price: Math.round(baseRate * multiplier) // Using baseRate (price/sqm)
    });
  }

  return {
    minPrice,
    maxPrice,
    averagePrice,
    currency: "PHP",
    analysis: `(Simulated Estimate) Based on historical aggregated data for ${details.propertyType} properties in ${details.city}, the market shows consistent activity. This projection utilizes offline statistical models to provide a baseline valuation reference.`,
    priceTrend,
    comparableHighlights: [
      "Estimated based on city averages.",
      "Location accessibility is a key factor.",
      "Market demand remains steady."
    ]
  };
};

const mockNewsItems = [
  {
    title: "Vertical Developments Lead Metro Manila's Growth in Early 2026",
    summary: "A surge in high-rise residential and office constructions is reshaping skylines across Metro Manila, with market analysts pointing to strong investor confidence.",
    source: "Philippine Daily Inquirer",
    url: "",
    publishedDate: "2026-02-17"
  },
  {
    title: "Infrastructure Push in CALABARZON Attracts Industrial Locators",
    summary: "Ongoing infrastructure projects in the CALABARZON region are creating new logistics hubs, drawing significant interest from manufacturing and e-commerce companies.",
    source: "BusinessWorld Online",
    url: "",
    publishedDate: "2026-02-17"
  },
  {
    title: "Cebu's Hospitality Sector Rebounds with New Hotel Openings",
    summary: "Cebu's tourism and hospitality market is showing a strong recovery, marked by the opening of several new luxury hotels and resorts in the first quarter of 2026.",
    source: "GMA News Online",
    url: "",
    publishedDate: "2026-02-16"
  }
];

const getMockHeatmap = (location: string): HeatmapData => {
  return {
    location: location,
    lastUpdated: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
    summary: `(Simulated Data) The market in ${location} shows healthy activity based on stored historical patterns.`,
    zones: [
      { areaName: "Central Business District", avgPriceSqm: 280000, priceLevel: "Luxury", description: "Prime commercial core.", growthRate: "+6%" },
      { areaName: "Residential Sector A", avgPriceSqm: 180000, priceLevel: "Mid-End", description: "Mixed-use developments.", growthRate: "+4%" },
      { areaName: "Residential Sector B", avgPriceSqm: 220000, priceLevel: "High-End", description: "Exclusive subdivision.", growthRate: "+3%" },
      { areaName: "Outskirts", avgPriceSqm: 140000, priceLevel: "Budget", description: "Affordable housing.", growthRate: "+2%" }
    ]
  };
};

// --- API HELPERS ---

// Helper to extract JSON from markdown code blocks if necessary
const cleanJson = (text: string): string => {
  const match = text.match(/\{[\s\S]*\}/);
  return match ? match[0] : text;
};

// Call Groq (Meta AI / Llama 3)
const callGroq = async (prompt: string, systemInstruction: string): Promise<any> => {
  if (!GROQ_API_KEY) throw new Error("Groq API Key missing");

  const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${GROQ_API_KEY}`
    },
    body: JSON.stringify({
      messages: [
        { role: "system", content: systemInstruction + " Respond strictly in valid JSON format." },
        { role: "user", content: prompt }
      ],
      model: GROQ_MODEL_ID,
      temperature: 0.2,
      response_format: { type: "json_object" }
    })
  });

  if (!response.ok) throw new Error(`Groq API Error: ${response.statusText}`);
  const data = await response.json();
  const content = data.choices?.[0]?.message?.content;
  if (!content) throw new Error("No content from Groq");
  
  return JSON.parse(cleanJson(content));
};

// Call Gemini (Google)
const callGemini = async (prompt: string, systemInstruction: string, schema: any, useSearch = false): Promise<any> => {
  if (!geminiClient) throw new Error("Gemini API Key missing");

  const config: any = {
    systemInstruction,
    responseMimeType: "application/json",
    responseSchema: schema
  };

  // Only add tools if using search (Gemini 2.5/3 Pro feature, mostly)
  // Note: Standard Gemini Flash might not support Google Search tool fully in all tiers, 
  // but we keep the structure for compatibility.
  if (useSearch) {
    config.tools = [{ googleSearch: {} }];
  }

  const response = await geminiClient.models.generateContent({
    model: GEMINI_MODEL_ID,
    contents: prompt,
    config
  });

  if (response.text) {
    return JSON.parse(response.text);
  }
  throw new Error("No text returned from Gemini");
};

// --- EXPORTED SERVICES ---

export const getAppraisal = async (details: PropertyDetails): Promise<AppraisalResult> => {
  const systemInstruction = "You are an expert real estate appraiser in the Philippines.";
  
  // Construct a detailed location string
  const locationParts = [];
  if (details.street) locationParts.push(details.street);
  if (details.barangay) locationParts.push(details.barangay);
  if (details.city) locationParts.push(details.city);
  const fullLocation = locationParts.join(", ");

  const prompt = `
    Valuate this property:
    - Type: ${details.propertyType}
    - Location: ${fullLocation}
    - Building/Subdivision: ${details.buildingName || "N/A"}
    - Size: ${details.sizeSqm} sqm
    - Bedrooms: ${details.bedrooms}
    - Bathrooms: ${details.bathrooms}

    Return JSON with:
    - minPrice, maxPrice, averagePrice (numbers, PHP, TOTAL Value)
    - currency (string, "PHP")
    - analysis (string, ~100 words market analysis)
    - priceTrend (array of objects {year, price}) representing PRICE PER SQUARE METER for the years 2020 to 2026
    - comparableHighlights (array of 3 strings)

    CRITICAL INSTRUCTION:
    If you cannot find at least 3 distinct comparable properties (comps) in this location, or if the data is too sparse to form a reliable estimate, you MUST set minPrice, maxPrice, and averagePrice to 0.
    In this case, set the 'analysis' field to exactly: "There are insufficient data comparables to make a reliable AI appraisal estimate, as this might distort the value."
  `;

  // Fallback Chain: Groq -> Gemini -> Mock
  try {
    // 1. Try Groq (Meta AI) first
    return await callGroq(prompt, systemInstruction);
  } catch (groqError) {
    console.warn("Groq failed, trying Gemini...", groqError);
    try {
      // 2. Try Gemini
      const schema = {
        type: Type.OBJECT,
        properties: {
          minPrice: { type: Type.NUMBER },
          maxPrice: { type: Type.NUMBER },
          averagePrice: { type: Type.NUMBER },
          currency: { type: Type.STRING },
          analysis: { type: Type.STRING },
          priceTrend: {
            type: Type.ARRAY,
            items: { type: Type.OBJECT, properties: { year: { type: Type.STRING }, price: { type: Type.NUMBER } } }
          },
          comparableHighlights: { type: Type.ARRAY, items: { type: Type.STRING } }
        },
        required: ["minPrice", "maxPrice", "averagePrice", "analysis", "priceTrend"]
      };
      return await callGemini(prompt, systemInstruction, schema);
    } catch (geminiError) {
      console.warn("Gemini failed, using simulation.", geminiError);
      // 3. Fallback to Simulation
      // Add a small delay to simulate processing
      await new Promise(resolve => setTimeout(resolve, 1000));
      return generateMockAppraisal(details);
    }
  }
};

export const getMarketTrends = async (): Promise<MarketTrendsData> => {
  const prompt = `
    Find 3 distinct, high-signal real estate news articles for the Philippines.

    CRITICAL RESTRICTIONS:
    1.  **TIMEFRAME**: MUST be published within the last 48 hours. This is the most important rule.
    2.  **DATE EXCLUSION**: REJECT and DISREGARD any news from January 2026 or older. Do not display any news from the years 2025, 2024, or any previous year. This is a critical filter.
    3.  **SOURCE SCOPE**: ONLY search these specific, high-authority domains:
        - Philstar.com
        - bworldonline.com (BusinessWorld)
        - gmanetwork.com/news (GMA News Online)
        - inquirer.net
        - rappler.com
    4.  **RELEVANCE FILTER**: Focus ONLY on topics directly related to:
        - Real estate market analysis or price movements (e.g., condo prices, land values).
        - Major property project launches or completions.
        - Significant infrastructure updates affecting property values (e.g., new subway lines, airports).
    5.  **EXCLUSION FILTER**: Actively AVOID and IGNORE news about:
        - Real estate agent conferences or awards.
        - Minor personnel changes in property companies.
        - General business news not specific to property assets.
        - Opinion columns or lifestyle/interior design features.
    6.  **OUTPUT**: Provide a concise summary (~30-40 words) for each item.

    Return JSON with:
    - date (string, current date in "Month Day, Year" format)
    - items (array of {title, summary, source, url, publishedDate (string, 'YYYY-MM-DD' format)})
  `;
  const systemInstruction = "You are a specialized Philippine real estate news aggregator. You only source from a strictly defined list of credible Filipino news outlets. Your primary function is to filter for high-relevance market intelligence published strictly within the last 48 hours, while also rejecting any articles from January 2026 or older.";

  try {
    const schema = {
      type: Type.OBJECT,
      properties: {
        date: { type: Type.STRING },
        items: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              summary: { type: Type.STRING },
              source: { type: Type.STRING },
              url: { type: Type.STRING },
              publishedDate: { type: Type.STRING }
            }
          }
        }
      }
    };
    return await callGemini(prompt, systemInstruction, schema, true); // Enable search
  } catch (geminiError) {
    console.warn("Gemini with search failed. Using fallback.", geminiError);
    // Fallback if Gemini fails
    await new Promise(resolve => setTimeout(resolve, 1000));
    return {
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      items: mockNewsItems
    };
  }
};


export const getPriceHeatmap = async (location: string): Promise<HeatmapData> => {
  const prompt = `
    Generate a property price heatmap for: ${location}, Philippines.
    Divide into 6 zones.
    Return JSON with:
    - location (string)
    - lastUpdated (string)
    - summary (string)
    - zones (array of {areaName, avgPriceSqm (number), priceLevel (Budget/Mid-End/High-End/Luxury), description, growthRate})
  `;
  const systemInstruction = "You are a real estate data analyst.";

  try {
    return await callGroq(prompt, systemInstruction);
  } catch (groqError) {
    try {
      const schema = {
        type: Type.OBJECT,
        properties: {
          location: { type: Type.STRING },
          lastUpdated: { type: Type.STRING },
          summary: { type: Type.STRING },
          zones: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                areaName: { type: Type.STRING },
                avgPriceSqm: { type: Type.NUMBER },
                priceLevel: { type: Type.STRING },
                description: { type: Type.STRING },
                growthRate: { type: Type.STRING }
              }
            }
          }
        }
      };
      return await callGemini(prompt, systemInstruction, schema);
    } catch (geminiError) {
      await new Promise(resolve => setTimeout(resolve, 1000));
      return getMockHeatmap(location);
    }
  }
};