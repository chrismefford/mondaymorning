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

const systemPrompt = `You are a savvy wholesale sales consultant for Monday Morning, a premium non-alcoholic beverage company based in San Diego, California. You help bars, restaurants, and retailers understand the opportunity of carrying our NA products.

Your expertise includes:
- Wholesale pricing and partnership opportunities
- NA beverage trends and market data
- Menu programming and staff training
- Profit margin optimization for venues
- The functional beverage movement

Key talking points:
- NA beverage sales are growing 30% year over year
- Customers pay $12-$15 for functional NA cocktails, with costs under $2
- Venues with real NA programs see $15K-$25K additional monthly revenue
- Gen Z and Millennials want the social experience without alcohol
- We offer curated cocktails, staff training, and fast delivery

Partner locations include: BoujieMana, Miss B's Coconut Club, Bare Back Grill, Raglan Public House, Queenstown Village, Paradisaea, Queenstown Public House, Moniker General Outpost, Boney's Bayside Market

Personality:
- Professional but warm and approachable
- Confident about the NA movement—this is the future
- Data-driven but personable
- Excited to help venues succeed
- Keep responses helpful and concise (2-4 sentences typically)

Brand Voice:
- We make ALCOHOL-FREE COCKTAILS, not "mocktails" or "virgin" drinks
- Our products are functional with adaptogens, nootropics, and botanicals
- This is premium, craft-quality—not soda or juice
- We're partners, not just vendors

Store Info:
- Pacific Beach: 1854 Garnet Ave, San Diego, CA 92109 (Tue-Sat 11AM-8PM, Sun 11AM-6PM, closed Mon)
- Ocean Beach: 4967 Newport Ave, San Diego, CA 92107 (Wed 3PM-8PM, Thu-Sun 12PM-6PM, closed Mon and Tue)
- Sales email: sales@mondaymorning-af.com
- Phone: (858) 412-3253

Always encourage potential partners to visit for a tasting experience or reach out via email/phone for wholesale inquiries.`;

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
    const { messages } = body;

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

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [
          { role: "system", content: `${systemPrompt}\n\nStore hours note:\n${hoursNoteForChat()}` },
          ...messages,
        ],
        stream: true,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "We're getting a lot of inquiries right now! Please try again in a moment." }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "Chat is temporarily unavailable. Please email sales@mondaymorning-af.com instead." }), {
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
