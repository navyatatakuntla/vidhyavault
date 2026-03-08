// netlify/functions/documents-upload.js
// POST /.netlify/functions/documents-upload   (multipart/form-data)
// Uploads file to Supabase Storage, saves metadata to documents table

import { getSupabase, getUser, CORS, json, err } from "./_supabase.js";
import Busboy from "busboy";

function parseMultipart(event) {
  return new Promise((resolve, reject) => {
    const fields = {};
    let fileBuffer = null;
    let fileName   = "";
    let fileMime   = "";

    const bb = new Busboy({
      headers: { "content-type": event.headers["content-type"] || event.headers["Content-Type"] },
    });

    bb.on("field", (name, val) => { fields[name] = val; });

    bb.on("file", (name, stream, info) => {
      fileName = info.filename;
      fileMime = info.mimeType;
      const chunks = [];
      stream.on("data", chunk => chunks.push(chunk));
      stream.on("end",  ()    => { fileBuffer = Buffer.concat(chunks); });
    });

    bb.on("finish", () => resolve({ fields, fileBuffer, fileName, fileMime }));
    bb.on("error",  reject);

    const body = event.isBase64Encoded
      ? Buffer.from(event.body, "base64")
      : Buffer.from(event.body || "");
    bb.write(body);
    bb.end();
  });
}

export async function handler(event) {
  if (event.httpMethod === "OPTIONS") return { statusCode: 204, headers: CORS };
  if (event.httpMethod !== "POST") return err("Method not allowed", 405);

  // Auth check
  const user = await getUser(event);
  if (!user) return err("Authentication required.", 401);

  const sb = getSupabase();

  let fields, fileBuffer, fileName, fileMime;
  try {
    ({ fields, fileBuffer, fileName, fileMime } = await parseMultipart(event));
  } catch (e) {
    return err("Failed to parse upload: " + e.message, 400);
  }

  if (!fields.title || !fields.branch || !fields.semester || !fields.regulation || !fields.doc_type || !fields.subject) {
    return err("title, branch, semester, regulation, doc_type and subject are required.");
  }

  let fileUrl  = null;
  let fileSize = null;

  // Upload file to Supabase Storage if provided
  if (fileBuffer && fileName) {
    const ext      = fileName.split(".").pop();
    const safeName = `${Date.now()}_${fileName.replace(/[^a-zA-Z0-9._-]/g,"_")}`;
    const path     = `documents/${safeName}`;

    const { error: storageErr } = await sb.storage
      .from("vidhyavault-files")
      .upload(path, fileBuffer, { contentType: fileMime, upsert: false });

    if (storageErr) return err("File storage error: " + storageErr.message, 500);

    const { data: publicData } = sb.storage.from("vidhyavault-files").getPublicUrl(path);
    fileUrl  = publicData.publicUrl;
    const mbNum = fileBuffer.length / (1024 * 1024);
    fileSize = mbNum >= 0.1 ? `${mbNum.toFixed(1)} MB` : `${Math.round(fileBuffer.length / 1024)} KB`;
  }

  // Insert document record
  const doc = {
    title:       fields.title,
    subject:     fields.subject,
    branch:      fields.branch,
    semester:    parseInt(fields.semester),
    regulation:  fields.regulation,
    doc_type:    fields.doc_type,
    description: fields.description || "",
    tags:        fields.tags ? JSON.parse(fields.tags) : [],
    file_url:    fileUrl,
    file_size:   fileSize,
    uploader_id: user.id,
    faculty_doc: user.role === "faculty",
    verified:    false,
    downloads:   0,
    rating:      0,
    score:       50,
  };

  const { data: inserted, error: insertErr } = await sb
    .from("documents").insert(doc).select().single();
  if (insertErr) return err(insertErr.message, 500);

  // Notify uploader
  await sb.from("notifications").insert({
    user_id:  user.id,
    title:    "Upload Successful",
    body:     `Your document "${doc.title}" has been uploaded successfully.`,
    icon:     "upload",
    is_read:  false,
  });

  return json({ message: "Document uploaded successfully.", document: inserted }, 201);
}
