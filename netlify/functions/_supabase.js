// netlify/functions/_supabase.js
// Shared Supabase client — imported by all functions
// MOCK MODE: If Supabase env vars are not set, uses in-memory mock for local testing

import { createClient } from "@supabase/supabase-js";

// ─── IN-MEMORY MOCK DATABASE ───────────────────────────────────────────────
// Used for local testing without Supabase. Cleared when dev server restarts.
const MOCK_DB = {
  users: new Map(), // email → { id, email, name, password, role, ... }
};

// Pre-seed test accounts for easy login during development
function seedTestAccounts() {
  const testUsers = [
    {
      email: "student@test.com",
      password: "password123",
      name: "Test Student",
      role: "student",
      year_of_study: "3",
      regulation: "R20",
      semester: "5",
      branch: "CSE",
    },
    {
      email: "faculty@test.com",
      password: "password123",
      name: "Dr. Test Faculty",
      role: "faculty",
      department: "Computer Science",
      teaching_role: "Professor",
    },
  ];
  
  testUsers.forEach((user) => {
    const userId = "mock-user-" + user.email.split("@")[0];
    MOCK_DB.users.set(user.email, {
      id: userId,
      ...user,
    });
  });
}

// Seed on startup
seedTestAccounts();

let mockCallCount = 0;

// Generate a fake JWT token for testing
function generateFakeToken() {
  const header = Buffer.from(JSON.stringify({ alg: "HS256", typ: "JWT" })).toString("base64url");
  const payload = Buffer.from(JSON.stringify({ 
    sub: "user-" + (++mockCallCount),
    iat: Math.floor(Date.now() / 1000),
    exp: Math.floor(Date.now() / 1000) + 3600
  })).toString("base64url");
  const signature = "fake-signature";
  return `${header}.${payload}.${signature}`;
}

export function getSupabase() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  
  // ✅ MOCK MODE: If env vars not set, return mock
  if (!url || !key) {
    console.log("🔄 Using MOCK backend (no Supabase env vars). Data persists while dev server runs.");
    return {
      auth: {
        admin: {
          createUser: async ({ email, password, email_confirm }) => {
            if (MOCK_DB.users.has(email)) {
              return { data: null, error: { message: "already exists" } };
            }
            const userId = "mock-user-" + Date.now() + "-" + Math.random().toString(36).substr(2, 9);
            MOCK_DB.users.set(email, { 
              id: userId, 
              email, 
              password, 
              name: email.split("@")[0],
              role: null,
            });
            return { data: { user: { id: userId } }, error: null };
          },
          deleteUser: async (userId) => ({ error: null }),
        },
        signInWithPassword: async ({ email, password }) => {
          const user = MOCK_DB.users.get(email);
          if (!user || user.password !== password) {
            return { data: null, error: { message: "Invalid credentials" } };
          }
          return {
            data: {
              user: { id: user.id, email: user.email },
              session: {
                access_token: generateFakeToken(),
                refresh_token: generateFakeToken(),
              },
            },
            error: null,
          };
        },
        getUser: async (token) => {
          // In mock mode, always authenticate (tokens are fake anyway)
          return { data: { user: { id: "mock-user", email: "test@example.com" } }, error: null };
        },
      },
      from: (table) => {
        if (table === "users") {
          return {
            insert: async (profile) => {
              const existing = MOCK_DB.users.get(profile.email);
              if (existing) {
                // Update existing user with all profile fields
                Object.assign(existing, profile);
              } else {
                MOCK_DB.users.set(profile.email, profile);
              }
              return { error: null };
            },
            select: (fields = "*") => ({
              eq: (field, value) => ({
                single: async () => {
                  if (field === "id") {
                    // Find by user id
                    for (let user of MOCK_DB.users.values()) {
                      if (user.id === value) {
                        return { data: user, error: null };
                      }
                    }
                    return { data: null, error: { message: "User not found" } };
                  }
                  return { data: null, error: { message: "Query not supported in mock" } };
                },
              }),
            }),
          };
        }
        // Other tables (documents, bookmarks, etc.) — just return success
        return { 
          insert: async () => ({ error: null }),
          select: () => ({ eq: () => ({ single: async () => ({ data: null, error: null }) }) }),
        };
      },
    };
  }
  
  // ✅ REAL MODE: Use actual Supabase
  return createClient(url, key, { auth: { persistSession: false } });
}

// Standard CORS headers — allow requests from any origin (Netlify frontend)
export const CORS = {
  "Access-Control-Allow-Origin":  "*",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
  "Access-Control-Allow-Methods": "GET, POST, PUT, PATCH, DELETE, OPTIONS",
};

export const json = (body, status = 200) => ({
  statusCode: status,
  headers: { ...CORS, "Content-Type": "application/json" },
  body: JSON.stringify(body),
});

export const err = (msg, status = 400) => json({ error: msg }, status);

// Verify JWT issued by this app (stored in Supabase auth.users via supabase.auth.signIn)
export async function getUser(event) {
  const auth = event.headers?.authorization || event.headers?.Authorization || "";
  const token = auth.replace("Bearer ", "").trim();
  if (!token) return null;
  const sb = getSupabase();
  const { data: { user }, error } = await sb.auth.getUser(token);
  if (error || !user) return null;
  // Fetch extra profile from our users table
  const { data: profile } = await sb.from("users").select("*").eq("id", user.id).single();
  return profile || user;
}
