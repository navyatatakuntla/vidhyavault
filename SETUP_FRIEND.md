# VidhyaVault - Setup Instructions for Friend

## ✅ What's Fixed in This Version

All network errors have been resolved! This folder includes:

1. **✅ Mock Backend** - Works without Supabase (in-memory database)
2. **✅ Mock AI Chat** - Responds to questions without API keys
3. **✅ Fresh Dependencies** - No old node_modules conflicts
4. **✅ All Code Updates** - Authentication, chat, everything fixed
5. **✅ Clean Configuration** - `.env.local` is empty (enables mock mode)

---

## 🚀 Quick Start (5 minutes)

### **Step 1: Install Dependencies**
```bash
# Install root dependencies
npm install

# Install frontend dependencies
cd frontend
npm install
cd ..
```

### **Step 2: Start the Development Server**
```bash
# Requires Netlify CLI (install once)
npm install -g netlify-cli

# Start dev server with both frontend and backend
netlify dev --port 3000 --functions-port 8888
```

### **Step 3: Open in Browser**
- Go to: **http://localhost:3000/**
- ✅ No network errors!
- Login/register works perfectly
- AI chat responds to questions

---

## 🧪 Test It Out

### **Login (Pre-seeded Accounts)**
- Email: `student@test.com` | Password: `password123`
- Email: `faculty@test.com` | Password: `password123`

### **Or Register New Account**
- Click "Register"
- Enter any email, password (min 6 chars)
- Choose Student or Faculty
- Login with same credentials

### **Test AI Chat**
- Ask: "What is a list?" 
- Ask: "How do I study?"
- Ask: "Explain databases"
- Get smart mock responses instantly!

---

## ❓ If You Get Errors

### **"npm command not found"**
- Install Node.js from https://nodejs.org
- Restart terminal after installation

### **"netlify command not found"**
```bash
npm install -g netlify-cli
```

### **"Address already in use"**
- Kill any existing processes:
```bash
npx kill-port 3000 8888
# Then try again
```

### **Still showing network error?**
- Make sure `.env.local` file is EMPTY (no credentials)
- Check that `netlify dev` is running (not `npm run dev`)
- Both frontend AND functions must be running

---

## 📚 What's in This Folder

```
newproject/
├── frontend/              # React app (Vite)
│   ├── src/
│   │   ├── VidhyaVault.jsx     ← Main app
│   │   ├── api.js              ← API calls (works with mock)
│   │   └── main.jsx
│   └── package.json
├── netlify/functions/     # Backend functions
│   ├── _supabase.js       ← Mock backend magic!
│   ├── auth-login.js      ← Login (works with mock)
│   ├── auth-register.js   ← Register (works with mock)
│   ├── ai-chat.js         ← AI chat (mock responses)
│   └── other functions...
├── netlify.toml           # Netlify config (handles frontend + backend)
├── .env.local             # ← MUST BE EMPTY for mock mode!
├── .gitignore             # Excludes node_modules
└── package.json           # Dependencies
```

---

## 🎯 How It Works (The Magic)

The backend code automatically detects:

**If `.env.local` is empty:**
- ✅ Uses MOCK backend (in-memory database)
- ✅ Mock AI responds to questions
- ✅ Perfect for testing locally

**If `.env.local` has Supabase credentials:**
- ✅ Switches to REAL Supabase
- ✅ Switches to REAL Anthropic AI (if API key added)

**NO CODE CHANGES NEEDED!** Everything is automatic.

---

## 🚀 After Testing

When you want real data persistence:

1. **Deploy to Netlify** from GitHub
2. **Add Supabase** via Netlify Extensions
3. Everything switches to real database automatically!

---

## 📞 Troubleshooting

**Make sure you have:**
- ✅ Node.js 18+ installed
- ✅ Netlify CLI installed globally
- ✅ `.env.local` file is EMPTY
- ✅ Running `netlify dev` (not `npm run dev`)

**Should work perfectly now! No network errors!** 🎉
