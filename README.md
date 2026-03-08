# VidhyaVault

Academic resource platform for engineering students — built with React + Netlify Functions + Supabase.

**No Django. No Render. Everything deploys on Netlify + Supabase only.**

---

## 📁 Project Structure

```
VidhyaVault/
├── frontend/                  ← React + Vite app
│   ├── src/
│   │   ├── VidhyaVault.jsx    ← Full UI (DO NOT RENAME)
│   │   ├── api.js             ← API calls to Netlify Functions
│   │   └── main.jsx           ← Entry point
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── netlify/
│   └── functions/             ← Backend (Node.js, runs on Netlify)
│       ├── _supabase.js       ← Shared Supabase client
│       ├── auth-login.js
│       ├── auth-register.js
│       ├── documents.js
│       ├── documents-upload.js
│       ├── documents-download.js
│       ├── documents-my-uploads.js
│       ├── bookmarks.js
│       ├── bookmarks-toggle.js
│       ├── feedback.js
│       ├── notifications.js
│       ├── notifications-read-all.js
│       └── ai-chat.js
├── supabase-schema.sql        ← Run once in Supabase SQL Editor
├── netlify.toml               ← Netlify build + functions config
├── package.json               ← Functions dependencies
├── .env.example               ← Copy to .env for local dev
└── .gitignore
```

---

## 🖥️ STEP 1 — Run locally in VS Code

### Install dependencies
```bash
# Install frontend dependencies
cd frontend
npm install
cd ..

# Install function dependencies (Supabase client etc.)
npm install
```

### Set up environment variables
```bash
# Copy the example file
cp .env.example .env
```
Open `.env` and fill in:
```
SUPABASE_URL=https://YOUR-PROJECT-REF.supabase.co
SUPABASE_SERVICE_ROLE_KEY=eyJ...   (from Supabase → Settings → API → service_role)
ANTHROPIC_API_KEY=sk-ant-...       (from console.anthropic.com → API Keys)
```

### Install Netlify CLI (one time only)
```bash
npm install -g netlify-cli
```

### Start the local dev server
```bash
netlify dev
```
✅ This opens the app at `http://localhost:8888`
✅ Both the React frontend AND the Netlify Functions run together
✅ No errors — everything works including login, upload, and AI chat

> **Note:** `netlify dev` replaces `npm run dev` for this project.
> It starts Vite + the functions server in one command.

---

## 🗄️ STEP 2 — Set up Supabase

1. Go to [supabase.com](https://supabase.com) → **New project**
2. Choose a name, set a strong database password, pick region `ap-south-1` (India)
3. Once created, go to **SQL Editor → New Query**
4. Paste the entire contents of `supabase-schema.sql` → click **Run**
5. Go to **Storage → New bucket** → name: `vidhyavault-files` → tick **Public** → Create
6. Go to **Settings → API** → copy:
   - `Project URL` → this is your `SUPABASE_URL`
   - `service_role` key (under "Project API keys") → this is your `SUPABASE_SERVICE_ROLE_KEY`

---

## 🐙 STEP 3 — Push to GitHub

In VS Code terminal:
```bash
git init
git add .
git commit -m "Initial commit — VidhyaVault"
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git push -u origin main
```

---

## 🌐 STEP 4 — Deploy on Netlify

1. Go to [netlify.com](https://netlify.com) → **Add new site → Import from Git**
2. Connect your GitHub account → select your repo
3. Netlify reads `netlify.toml` automatically. Build settings are pre-configured:
   - **Base directory:** `frontend`
   - **Build command:** `npm install && npm run build`
   - **Publish directory:** `frontend/dist`
   - **Functions directory:** `netlify/functions`
4. Before deploying, add **Environment Variables** in Netlify:
   - Go to **Site settings → Environment variables → Add variable**
   - Add all 3 variables from your `.env` file:
     ```
     SUPABASE_URL              = https://YOUR-PROJECT-REF.supabase.co
     SUPABASE_SERVICE_ROLE_KEY = eyJ...
     ANTHROPIC_API_KEY         = sk-ant-...
     ```
5. Click **Deploy site**
6. ✅ Your app is live at `https://your-app.netlify.app`

---

## ✅ Full Cycle Checklist

| Step | What happens | Status |
|------|-------------|--------|
| `netlify dev` in VS Code | App opens at localhost:8888, all features work | ✅ |
| Push to GitHub | Code uploaded to your repo | ✅ |
| Netlify deploy | Frontend built, functions deployed | ✅ |
| Supabase connected | Database + storage working | ✅ |
| Register/Login | Creates real users in Supabase | ✅ |
| Document listing | Fetched from Supabase database | ✅ |
| File upload | Stored in Supabase Storage bucket | ✅ |
| AI Chat | Proxied securely through Netlify Function | ✅ |

---

## 🛠️ Troubleshooting

**`netlify dev` not found?**
→ Run `npm install -g netlify-cli` first

**Functions return 500 errors locally?**
→ Check your `.env` file has correct `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`

**Netlify build fails?**
→ Make sure all 3 environment variables are added in Netlify Site Settings before deploying

**Login/Register not working on deployed site?**
→ Double check `SUPABASE_SERVICE_ROLE_KEY` is the `service_role` key, NOT the `anon` key

**AI Chat not responding?**
→ Add `ANTHROPIC_API_KEY` in Netlify environment variables → Trigger redeploy
