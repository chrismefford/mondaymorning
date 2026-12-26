import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { googleSpecialDays, type GoogleCurrentHours, type SpecialDay } from "../_shared/specialHours.ts";

// Serves each store's opening hours, pulled live from Google (Places API New)
// and cached for a week in public.location_hours. Google is the source of
// truth, so staff only ever update hours in Google Business Profile; this
// re-checks at most once every 7 days. Never hard-fails: if Google or the DB
// is unavailable, it returns whatever is cached (and the site falls back to its
// built-in hours). Holiday hours come from Google's "current" hours, which cover
// the next 7 days, and are saved apart from the regular week. Times are de-dashed to honor the site's no-dash rule.

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

// PB has a known Place ID (same one the reviews use). OB is resolved by address
// text search, so no Place ID is needed up front; add placeId later for precision
// if desired. The Lab (San Marcos) closed and was removed 2026-10-13: Google Places
// keeps returning opening hours for a permanently-closed listing, so leaving it here
// republished stale weekday hours for a site we no longer operate.
const LOCATIONS: Array<{ slug: string; placeId?: string; textQuery?: string }> = [
  { slug: "pacific-beach", placeId: "ChIJG-eShv4B3IARyUdY1QTXgi4" },
  { slug: "ocean-beach", placeId: "ChIJLVKLXgCr3oAR_wnfKka_ZWA" },
];

const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

function jsonResponse(body: unknown, status = 200, cacheSeconds = 3600) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...corsHeaders,
      "Content-Type": "application/json",
      "Cache-Control": `public, max-age=${cacheSeconds}`,
    },
  });
}

// Google returns times joined by an en dash (e.g. "Tuesday: 11:00 AM to 8:00
// PM" but dashed); normalize any figure/en/em dash to a hyphen and collapse
// whitespace, per the site's no-dash rule.
// Figure / en / em / horizontal-bar / minus dashes -> plain hyphen. Built from
// escapes so no wide dash ever appears in this source file.
const DASH_RE = new RegExp("[\\u2012-\\u2015\\u2212]", "g");
function normalize(descriptions: unknown, mapsUri: unknown, current?: GoogleCurrentHours) {
  const weekdayText = (Array.isArray(descriptions) ? descriptions : [])
    .map((s) => String(s).replace(DASH_RE, "-").replace(/\s+/g, " ").trim())
    .filter(Boolean);
  return {
    weekdayText,
    specialDays: googleSpecialDays(current),
    mapsUri: typeof mapsUri === "string" ? mapsUri : "",
  };
}

async function fetchGoogleHours(
  loc: { slug: string; placeId?: string; textQuery?: string },
  key: string,
): Promise<{ weekdayText: string[]; specialDays: SpecialDay[]; mapsUri: string }> {
  if (loc.placeId) {
    const res = await fetch(`https://places.googleapis.com/v1/places/${loc.placeId}`, {
      headers: {
        "X-Goog-Api-Key": key,
        "X-Goog-FieldMask": "regularOpeningHours.weekdayDescriptions,currentOpeningHours.specialDays,currentOpeningHours.periods,googleMapsUri",
      },
    });
    if (!res.ok) throw new Error(`Place Details ${res.status}: ${await res.text()}`);
    const d = await res.json();
    return normalize(d?.regularOpeningHours?.weekdayDescriptions, d?.googleMapsUri, d?.currentOpeningHours);
  }

  const res = await fetch("https://places.googleapis.com/v1/places:searchText", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Goog-Api-Key": key,
      "X-Goog-FieldMask": "places.regularOpeningHours.weekdayDescriptions,places.currentOpeningHours.specialDays,places.currentOpeningHours.periods,places.googleMapsUri",
    },
    body: JSON.stringify({ textQuery: loc.textQuery ?? "" }),
  });
  if (!res.ok) throw new Error(`Text Search ${res.status}: ${await res.text()}`);
  const d = await res.json();
  const place = d?.places?.[0];
  return normalize(place?.regularOpeningHours?.weekdayDescriptions, place?.googleMapsUri, place?.currentOpeningHours);
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, serviceRoleKey);
    const googleKey = Deno.env.get("GOOGLE_PLACES_API_KEY");

    // COST GUARD: if the saved rows can't be read, never call Google (every page
    // view would look "stale" and be billed). The site shows its built-in hours.
    const cached: Record<string, { weekday_text: string[]; special_days?: SpecialDay[]; maps_uri: string | null; fetched_at: string }> = {};
    const { data, error: readError } = await supabase.from("location_hours").select("*");
    if (readError) {
      console.error("location_hours read failed, not calling Google:", readError);
      return jsonResponse({ locations: {} }, 200, 60);
    }
    for (const row of data ?? []) cached[row.slug] = row as any;

    const now = Date.now();
    const isStaleRow = (slug: string) => {
      const row = cached[slug];
      return !row || now - new Date(row.fetched_at).getTime() > WEEK_MS;
    };

    const out: Record<string, { weekdayText: string[]; specialDays: SpecialDay[]; mapsUri: string; fetchedAt: string }> = {};
    const fromCache = (slug: string) => {
      const row = cached[slug];
      if (row && (row.weekday_text ?? []).length) {
        out[slug] = { weekdayText: row.weekday_text, specialDays: row.special_days ?? [], mapsUri: row.maps_uri ?? "", fetchedAt: row.fetched_at };
      }
    };

    // COST GUARD (2026-12-14): this function runs on every page view (the footer
    // shows hours). Google is called ONLY for a location whose saved row is more
    // than a week old, and every attempt is saved, success or not, so a failed
    // or empty answer waits a week instead of re-calling Google on every visit.
    // (Before this, one stuck location made every page view re-fetch them all:
    // about $150 a day in Dec 2026.)
    let refreshed = false;
    for (const loc of LOCATIONS) {
      if (!googleKey || !isStaleRow(loc.slug)) {
        fromCache(loc.slug);
        continue;
      }
      const nowIso = new Date().toISOString();
      const prev = cached[loc.slug];
      let row = {
        slug: loc.slug,
        weekday_text: prev?.weekday_text ?? [],
        special_days: prev?.special_days ?? [],
        maps_uri: prev?.maps_uri ?? null,
        fetched_at: nowIso,
      };
      // Save the attempt BEFORE calling Google. If it can't be saved, don't call:
      // an unsaved attempt would repeat, and bill, on every page view.
      const { error: claimError } = await supabase.from("location_hours").upsert(row);
      if (claimError) {
        console.error("location_hours save failed, not calling Google:", loc.slug, claimError);
        fromCache(loc.slug);
        continue;
      }
      refreshed = true;
      try {
        const hours = await fetchGoogleHours(loc, googleKey);
        if (hours.weekdayText.length) {
          row = { ...row, weekday_text: hours.weekdayText, special_days: hours.specialDays, maps_uri: hours.mapsUri || row.maps_uri };
        }
      } catch (e) {
        console.error("Google hours fetch failed (will retry in a week):", loc.slug, e);
      }
      const { error: saveError } = await supabase.from("location_hours").upsert(row);
      if (saveError) console.error("location_hours upsert failed:", loc.slug, saveError);
      cached[loc.slug] = row as any;
      fromCache(loc.slug);
    }

    return jsonResponse({ locations: out, refreshed });
  } catch (e) {
    console.error("location-hours error:", e);
    // Soft-fail: the site falls back to its built-in hours.
    return jsonResponse({ locations: {} }, 200);
  }
});
