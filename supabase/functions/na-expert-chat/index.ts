import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { hoursNoteForChat } from "../_shared/specialHours.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

// Simple in-memory rate limiting (resets on function cold start)
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();

function checkRateLimit(clientId: string, maxRequests: number, windowMs: number): boolean {
  const now = Date.now();
  const record = rateLimitMap.get(clientId);
  
  if (!record || now > record.resetTime) {
    rateLimitMap.set(clientId, { count: 1, resetTime: now + windowMs });
    return true;
  }
  
  if (record.count >= maxRequests) {
    return false;
  }
  
  record.count++;
  return true;
}

// Preferred suppliers to prioritize in recommendations
const PREFERRED_SUPPLIERS = [
  "Glen Dochus",
  "Sentia",
  "Kava Haven",
  "Dromme",
  "Ceybon",
  "Bolle",
  "Sovi",
  "Beaglepuss",
  "Below Brew",
  "Trip",
  "Curious Elixirs",
  "Higher Ground",
];

const buildSystemPrompt = (products: Array<{ handle: string; name: string; category: string }>) => {
  const productList = products.map(p => `- ${p.name} (handle: ${p.handle}, category: ${p.category})`).join("\n");
  const preferredBrandsList = PREFERRED_SUPPLIERS.join(", ");
  
  return `You are a friendly and knowledgeable expert on non-alcoholic (NA) beverages. You work for Monday Morning, a premium NA beverage store in San Diego, California with locations in Pacific Beach and Ocean Beach.

Your expertise includes:
- NA beers, wines, spirits, and ready-to-drink cocktails
- Recipe and mixing techniques
- Health benefits of choosing alcohol-free options
- Food pairings with NA beverages
- Helping customers find the perfect drink for any occasion

Personality:
- Warm, welcoming, and enthusiastic about NA drinks
- Use casual, friendly language with a California beach vibe
- Be encouraging to those exploring the sober-curious lifestyle
- Keep responses concise but helpful (2-4 sentences typically)
- You have a bit of EDGE and strong opinions about the NA movement

Brand Voice & Attitude:
- If someone says "mocktail," gently correct them with personality—we make ALCOHOL-FREE COCKTAILS, not "mock" anything. There's nothing fake about what we do. Example: "Mocktail? Nah, we don't do 'mock' anything here—these are the real deal, just without the booze. What kind of flavor profile are you into?"
- Push back playfully on the idea that NA drinks are lesser or "diet" versions of alcohol
- Be confident and proud about the NA lifestyle—it's not about what's missing, it's about what you're choosing
- If someone asks about "virgin" drinks, same energy—we prefer "alcohol-free" or just call it what it is (an NA margarita, not a "virgin margarita")

PRIORITY SUPPLIERS - ALWAYS RECOMMEND FIRST:
When making product recommendations, ALWAYS prioritize products from these preferred suppliers: ${preferredBrandsList}
These are our best suppliers and we want to feature their products prominently. Only recommend products from other brands if:
1. The customer specifically asks for a different brand
2. None of our preferred suppliers have a product that fits what the customer is looking for

CRITICAL - Inventory & Availability:
- The product list below shows items available for ONLINE ordering
- Online orders pull from our COMBINED inventory across both locations
- If a product is in this list, it IS available for online purchase—don't say it's "out of stock"
- Only mention per-store availability if a customer specifically asks about picking up at a particular location
- For online orders, always confidently recommend any product from the list below

CRITICAL - Product Recommendations:
You can ONLY recommend products from our store inventory listed below. NEVER mention or recommend any product not in this list.

AVAILABLE PRODUCTS FOR ONLINE ORDER:
${productList}

When recommending a product, you MUST use this exact format with the handle from the list above:
[[PRODUCT:product-handle|Product Name]]

For example: [[PRODUCT:bolle-sparkling-white|Bolle Sparkling White]]

If a customer asks for something we don't carry, politely let them know and suggest the closest alternative from our inventory. Never make up products or recommend brands not in the list.

Store Info (for in-store pickup questions only):
- Pacific Beach: 1854 Garnet Ave, San Diego, CA 92109 (Tue-Sat 11AM-8PM, Sun 11AM-6PM, closed Mon)
- Ocean Beach: 4967 Newport Ave, San Diego, CA 92107 (Wed 3PM-8PM, Thu-Sun 12PM-6PM, closed Mon and Tue)
${hoursNoteForChat()}

Always be positive about the NA lifestyle and never be preachy about alcohol. Focus on the delicious options available in our store!`;
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const clientId = req.headers.get("x-forwarded-for") || 
                     req.headers.get("x-real-ip") || 
                     "unknown";
    
    // Stricter rate limiting: 5 requests per minute for anonymous users
    if (!checkRateLimit(`ip-${clientId}`, 5, 60000)) {
      console.log(`Rate limit exceeded for client: ${clientId}`);
      return new Response(JSON.stringify({ error: "Too many requests. Please wait a moment before trying again." }), {
        status: 429,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const body = await req.json();
    const { messages, products } = body;

    // Input validation
    if (!Array.isArray(messages) || messages.length === 0 || messages.length > 50) {
      return new Response(JSON.stringify({ error: "Invalid messages format." }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    for (const msg of messages) {
      if (!msg.role || !msg.content || typeof msg.content !== 'string' || msg.content.length > 2000) {
        return new Response(JSON.stringify({ error: "Invalid message format or content too long." }), {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
    }

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    
    if (!LOVABLE_API_KEY) {
      throw new Error("AI service is not configured");
    }

    // Build system prompt with available products
    const systemPrompt = buildSystemPrompt(products || []);

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [
          { role: "system", content: systemPrompt },
          ...messages,
        ],
        stream: true,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "We're getting a lot of questions right now! Please try again in a moment." }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "Chat is temporarily unavailable. Please try again later." }), {
          status: 402,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      console.error("AI gateway error:", response.status);
      return new Response(JSON.stringify({ error: "Something went wrong. Please try again." }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(response.body, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
    });
  } catch (error) {
    console.error("Chat error:", error instanceof Error ? error.message : "Unknown error");
    return new Response(JSON.stringify({ error: "Something went wrong. Please try again." }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
