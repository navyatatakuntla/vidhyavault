// netlify/functions/bookmarks-toggle.js
// POST /.netlify/functions/bookmarks-toggle?id=<docId>

import { getSupabase, getUser, CORS, json, err } from "./_supabase.js";

export async function handler(event) {
  if (event.httpMethod === "OPTIONS") return { statusCode: 204, headers: CORS };
  if (event.httpMethod !== "POST") return err("Method not allowed", 405);

  const user = await getUser(event);
  if (!user) return err("Authentication required.", 401);

  const docId = event.queryStringParameters?.id;
  if (!docId) return err("id is required.");

  const sb = getSupabase();

  // Check if bookmark exists
  const { data: existing } = await sb
    .from("bookmarks")
    .select("id")
    .eq("user_id", user.id)
    .eq("document_id", docId)
    .maybeSingle();

  if (existing) {
    await sb.from("bookmarks").delete().eq("id", existing.id);
    return json({ bookmarked: false, message: "Bookmark removed." });
  }

  await sb.from("bookmarks").insert({ user_id: user.id, document_id: docId });
  return json({ bookmarked: true, message: "Bookmark added." });
}
