# VidhyaVault - Local Development Setup ✅

## What's Fixed

### 1. **Network Error Issue** 
**Problem**: Login/registration were failing with "network error" because the **Netlify Functions backend was never running**. The frontend was running on port 3000, but there was no backend to receive the API calls.

**Solution**: Set up a **mock in-memory backend** so you can test locally without Supabase, then switch to real Supabase later via Netlify extensions.

---

## What's Running Now

### Frontend: http://localhost:3000/
- React app with Vite bundler
- Hot reload enabled

### Backend Functions: http://localhost:3000/.netlify/functions/*
- **Auth functions**: `/auth-register`, `/auth-login`
- **Mock database**: Runs in-memory (persists while dev server runs)
- Uses `@supabase/supabase-js` library (but with mock instead of real Supabase)

---

## How to Test Authentication

1. **Register a new account**:
   - Email: `test@example.com`
   - Password: `password123` (min 6 chars)
   - Role: Student or Faculty

2. **Login with same credentials**:
   - The app will store your session tokens in localStorage
   - All API calls will automatically include your auth token

3. **Mock Database Features**:
   - Users are stored in-memory per session
   - Data persists across page reloads (as long as dev server runs)
   - Clears when you restart the server

---

## Files Modified

### 1. **netlify/functions/_supabase.js**
- Added mock backend that detects when Supabase env vars are missing
- Falls back to in-memory mock with fake JWT tokens
- Will automatically use real Supabase when you add env vars later

### 2. **netlify/functions/auth-register.js**
- Updated to work with both mock and real Supabase
- Supports student and faculty registration

### 3. **netlify.toml**
- Fixed redirect rules (removed invalid `.netlify/functions/*` redirect)
- Added dev configuration

### 4. **Created .env.local**
- Placeholder for future Supabase credentials
- Currently empty (triggers mock mode)

---

## Next Steps: Deploy to Netlify + Supabase

When ready to deploy:

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/yourname/yourrepo.git
   git push -u origin main
   ```

2. **Deploy to Netlify from GitHub**:
   - Connect your GitHub repo to Netlify
   - Netlify automatically runs `npm run build` command from netlify.toml
   - Deploys to your-site.netlify.app

3. **Add Supabase via Netlify Extensions**:
   - In Netlify Dashboard → Integrations → Add "Supabase"
   - It will automatically inject `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` into your functions
   - The code automatically switches to real Supabase when env vars exist
   - No code changes needed! ✨

---

## Troubleshooting

**Server not starting?**
```bash
# Kill any existing processes
Get-Process node -ErrorAction SilentlyContinue | Stop-Process -Force

# Restart
cd newproject
netlify dev --port 3000 --functions-port 8888
```

**Need to debug a function?**
- Add `console.log()` statements
- Check the netlify dev terminal output
- Functions reload automatically on save

**Want to switch to real Supabase?**
- Create `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` env vars
- Restart the dev server
- Mock automatically disables, real Supabase takes over

---

## Current Status
✅ Frontend server running  
✅ Backend functions running  
✅ Mock authentication working  
✅ Ready to test login/register  
✅ Ready to push to GitHub  

**You can now test the entire app locally, and when you deploy to Netlify, just add Supabase credentials and everything switches over seamlessly!**
