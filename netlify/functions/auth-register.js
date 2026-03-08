// netlify/functions/auth-register.js
// POST /.netlify/functions/auth-register
// Body: { name, email, password, role, year_of_study?, regulation?, semester?, branch?, department?, teaching_role? }

import { getSupabase, CORS, json, err } from "./_supabase.js";

export async function handler(event) {
  if (event.httpMethod === "OPTIONS") return { statusCode: 204, headers: CORS };
  if (event.httpMethod !== "POST") return err("Method not allowed", 405);

  let body;
  try { body = JSON.parse(event.body || "{}"); } catch { return err("Invalid JSON"); }

  const { name, email, password, role } = body;
  if (!name || !email || !password || !role) return err("name, email, password and role are required.");
  if (!["student","faculty"].includes(role))  return err("role must be 'student' or 'faculty'.");
  if (password.length < 6)                    return err("Password must be at least 6 characters.");

  const sb = getSupabase();

  // 1. Create auth user via Supabase Auth
  const { data: authData, error: authErr } = await sb.auth.admin.createUser({
    email,
    password,
    email_confirm: true,   // skip email confirmation for now
  });
  if (authErr) return err(authErr.message.includes("already") ? "An account with this email already exists." : authErr.message);

  const userId = authData.user.id;

  // 2. Insert profile row in our users table
  const profile = {
    id:            userId,
    email,
    name,
    role,
    year_of_study: body.year_of_study  || null,
    regulation:    body.regulation     || null,
    semester:      body.semester       || null,
    branch:        body.branch         || null,
    department:    body.department     || null,
    teaching_role: body.teaching_role  || null,
  };
  const { error: profileErr } = await sb.from("users").insert(profile);
  if (profileErr) {
    // Roll back auth user if profile insert fails
    await sb.auth.admin.deleteUser(userId);
    return err("Failed to save profile: " + profileErr.message, 500);
  }

  // 3. Sign in to get access/refresh tokens
  const { data: session, error: signInErr } = await sb.auth.signInWithPassword({ email, password });
  if (signInErr) return err(signInErr.message, 500);

  return json({
    message: `${role === "faculty" ? "Faculty" : "Student"} registered successfully.`,
    user:    { ...profile },
    access:  session.session.access_token,
    refresh: session.session.refresh_token,
  }, 201);
}
