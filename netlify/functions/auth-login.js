// netlify/functions/auth-login.js
// POST /.netlify/functions/auth-login
// Body: { email, password, role }

import { getSupabase, CORS, json, err } from "./_supabase.js";

export async function handler(event) {
  if (event.httpMethod === "OPTIONS") return { statusCode: 204, headers: CORS };
  if (event.httpMethod !== "POST") return err("Method not allowed", 405);

  let body;
  try { body = JSON.parse(event.body || "{}"); } catch { return err("Invalid JSON"); }

  const { email, password, role } = body;
  if (!email || !password) return err("Email and password are required.");

  const sb = getSupabase();

  // Sign in via Supabase Auth
  const { data: session, error: signInErr } = await sb.auth.signInWithPassword({ email, password });
  if (signInErr) return err("Invalid email or password.", 401);

  // Fetch profile
  const { data: profile, error: profileErr } = await sb
    .from("users").select("*").eq("id", session.user.id).single();
  if (profileErr || !profile) return err("User profile not found.", 404);

  // Check role matches
  if (role && profile.role !== role && profile.role !== "admin") {
    return err(`This account is registered as '${profile.role}', not '${role}'.`, 401);
  }

  return json({
    message: `Welcome back, ${profile.name}!`,
    user:    profile,
    access:  session.session.access_token,
    refresh: session.session.refresh_token,
  });
}
