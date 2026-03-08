// netlify/functions/documents-download.js
// POST /.netlify/functions/documents-download?id=<docId>

import { getSupabase, getUser, CORS, json, err } from "./_supabase.js";

export async function handler(event) {
  if (event.httpMethod === "OPTIONS") return { statusCode: 204, headers: CORS };
  if (event.httpMethod !== "POST") return err("Method not allowed", 405);

  const id = event.queryStringParameters?.id;
  if (!id) return err("id is required.");

  const sb   = getSupabase();
  const user = await getUser(event);

  // Increment download count
  const { data: doc, error } = await sb.from("documents").select("*").eq("id", id).single();
  if (error || !doc) return err("Document not found.", 404);

  await sb.from("documents").update({ downloads: (doc.downloads || 0) + 1 }).eq("id", id);

  if (user) {
    await sb.from("download_history").upsert({ user_id: user.id, document_id: id });
  }

  return json({ message: "Download recorded.", file_url: doc.file_url, downloads: doc.downloads + 1 });
}
