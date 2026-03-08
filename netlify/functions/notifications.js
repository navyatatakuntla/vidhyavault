// netlify/functions/notifications.js
// GET /.netlify/functions/notifications

import { getSupabase, getUser, CORS, json, err } from "./_supabase.js";

export async function handler(event) {
  if (event.httpMethod === "OPTIONS") return { statusCode: 204, headers: CORS };
  if (event.httpMethod !== "GET") return err("Method not allowed", 405);

  const user = await getUser(event);
  if (!user) return err("Authentication required.", 401);

  const sb = getSupabase();
  const { data, error } = await sb
    .from("notifications")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .limit(20);

  if (error) return err(error.message, 500);

  const unread = (data || []).filter(n => !n.is_read).length;
  return json({ notifications: data || [], unread_count: unread });
}
