// netlify/functions/documents.js
// GET /.netlify/functions/documents?q=&branch=&regulation=&semester=&doc_type=&subject=&sort=

import { getSupabase, CORS, json, err } from "./_supabase.js";

export async function handler(event) {
  if (event.httpMethod === "OPTIONS") return { statusCode: 204, headers: CORS };
  if (event.httpMethod !== "GET") return err("Method not allowed", 405);

  const p = event.queryStringParameters || {};
  const sb = getSupabase();

  let query = sb
    .from("documents")
    .select(`*, users!documents_uploader_id_fkey(name, role, teaching_role)`);

  if (p.q) {
    query = query.or(`title.ilike.%${p.q}%,subject.ilike.%${p.q}%`);
  }
  if (p.branch)     query = query.eq("branch",     p.branch);
  if (p.regulation) query = query.eq("regulation", p.regulation);
  if (p.semester)   query = query.eq("semester",   parseInt(p.semester));
  if (p.doc_type)   query = query.eq("doc_type",   p.doc_type);
  if (p.subject)    query = query.ilike("subject",  p.subject);

  const sortMap = { score:"-score", downloads:"-downloads", rating:"-rating", date:"-created_at" };
  const sortCol = sortMap[p.sort] || "-score";
  const asc = !sortCol.startsWith("-");
  query = query.order(sortCol.replace("-",""), { ascending: asc });

  const { data, error } = await query.limit(100);
  if (error) return err(error.message, 500);

  // Normalise shape to match what VidhyaVault.jsx expects
  const results = (data || []).map(d => ({
    id:            d.id,
    title:         d.title,
    subject:       d.subject,
    branch:        d.branch,
    semester:      d.semester,
    regulation:    d.regulation,
    doc_type:      d.doc_type,
    tags:          Array.isArray(d.tags) ? d.tags : [],
    file_size:     d.file_size || "—",
    pages:         d.pages    || 0,
    uploader_name: d.users?.name           || "Anonymous",
    uploader_role: d.users?.teaching_role  || d.users?.role || "Student",
    verified:      d.verified    || false,
    faculty_doc:   d.faculty_doc || false,
    rating:        d.rating      || 0,
    downloads:     d.downloads   || 0,
    score:         d.score       || 50,
    created_at:    d.created_at,
    file_url:      d.file_url    || null,
    is_bookmarked: false,
  }));

  return json({ results, count: results.length });
}
