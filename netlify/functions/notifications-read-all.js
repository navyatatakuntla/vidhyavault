// netlify/functions/notifications-read-all.js
// PATCH /.netlify/functions/notifications-read-all

import { getSupabase, getUser, CORS, json, err } from "./_supabase.js";

export async function handler(event) {
  if (event.httpMethod === "OPTIONS") return { statusCode: 204, headers: CORS };
  if (event.httpMethod !== "PATCH") return err("Method not allowed", 405);

  const user = await getUser(event);
  if (!user) return err("Authentication required.", 401);

  const sb = getSupabase();
  await sb.from("notifications").update({ is_read: true }).eq("user_id", user.id).eq("is_read", false);
  return json({ message: "All notifications marked as read." });
}
