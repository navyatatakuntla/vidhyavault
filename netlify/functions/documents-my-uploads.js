// netlify/functions/documents-my-uploads.js
// GET /.netlify/functions/documents-my-uploads

import { getSupabase, getUser, CORS, json, err } from "./_supabase.js";

export async function handler(event) {
  if (event.httpMethod === "OPTIONS") return { statusCode: 204, headers: CORS };
  if (event.httpMethod !== "GET") return err("Method not allowed", 405);

  const user = await getUser(event);
  if (!user) return err("Authentication required.", 401);

  const sb = getSupabase();
  const { data, error } = await sb
    .from("documents")
    .select("*")
    .eq("uploader_id", user.id)
    .order("created_at", { ascending: false });

  if (error) return err(error.message, 500);
  return json({ results: data || [], count: (data || []).length });
}
