// netlify/functions/feedback.js
// POST /.netlify/functions/feedback

import { getSupabase, getUser, CORS, json, err } from "./_supabase.js";

export async function handler(event) {
  if (event.httpMethod === "OPTIONS") return { statusCode: 204, headers: CORS };
  if (event.httpMethod !== "POST") return err("Method not allowed", 405);

  let body;
  try { body = JSON.parse(event.body || "{}"); } catch { return err("Invalid JSON"); }

  const { rating, message } = body;
  if (!message?.trim()) return err("Message is required.");

  const sb   = getSupabase();
  const user = await getUser(event);

  const { error } = await sb.from("feedback").insert({
    user_id: user?.id || null,
    rating:  rating || 0,
    message,
  });

  if (error) return err(error.message, 500);
  return json({ message: "Thank you for your feedback!" }, 201);
}
