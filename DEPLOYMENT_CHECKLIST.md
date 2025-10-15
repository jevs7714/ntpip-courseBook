# ✅ Vercel Deployment Checklist for NTPIP Frontend

Quick checklist to deploy your React + Vite app to Vercel.

---

## 📋 Pre-Deployment Checklist

### Step 1: Test Build Locally (2 minutes)
- [ ] Open terminal in `ntpip-courseBook` folder
- [ ] Run `npm run build`
- [ ] Build completes without errors
- [ ] See `dist` folder created

### Step 2: Prepare Git Repository (5 minutes)

**If new repository:**
```bash
cd ntpip-courseBook
git init
git add .
git commit -m "Initial commit - Ready for Vercel"
```

**Then create on GitHub:**
- [ ] Go to https://github.com/new
- [ ] Repository name: `ntpip-frontend`
- [ ] Visibility: **Private** (recommended)
- [ ] Don't check "Initialize with README"
- [ ] Click **Create repository**

**Connect and push:**
```bash
git remote add origin https://github.com/YOUR-USERNAME/ntpip-frontend.git
git branch -M main
git push -u origin main
```

- [ ] Code successfully pushed to GitHub
- [ ] Repository URL: _______________________

---

## 🌐 Vercel Deployment (10 minutes)

### Step 3: Create Vercel Account
- [ ] Go to https://vercel.com
- [ ] Click **Sign Up**
- [ ] Choose **Continue with GitHub**
- [ ] Authorize Vercel

### Step 4: Import Project
- [ ] Click **"Add New..."** → **"Project"**
- [ ] Find your repository (`ntpip-frontend`)
- [ ] Click **"Import"**

### Step 5: Configure Settings

**Project Settings:**
```
✓ Framework: Vite (auto-detected)
✓ Build Command: npm run build
✓ Output Directory: dist
✓ Install Command: npm install
```

- [ ] Settings are correct

### Step 6: Add Environment Variables

Click **"Environment Variables"** and add:

**Required:**
- [ ] `VITE_API_URL` = `https://ntpip-backend.onrender.com`

**If using Firebase (optional):**
- [ ] `VITE_FIREBASE_API_KEY` = (from Firebase Console)
- [ ] `VITE_FIREBASE_AUTH_DOMAIN` = `your-project.firebaseapp.com`
- [ ] `VITE_FIREBASE_PROJECT_ID` = (your project ID)
- [ ] `VITE_FIREBASE_STORAGE_BUCKET` = `your-project.appspot.com`
- [ ] `VITE_FIREBASE_MESSAGING_SENDER_ID` = (your sender ID)
- [ ] `VITE_FIREBASE_APP_ID` = (your app ID)

### Step 7: Deploy!
- [ ] Click **"Deploy"**
- [ ] Wait 2-3 minutes for build
- [ ] Build successful! ✅

**Your Vercel URL:** https://_________________________.vercel.app

---

## 🔄 Update Backend CORS (5 minutes)

### Step 8: Update Render Backend

- [ ] Go to https://dashboard.render.com
- [ ] Click **ntpip-backend** service
- [ ] Click **"Environment"** tab
- [ ] Add or update:
  - **Key:** `FRONTEND_URL`
  - **Value:** (paste your Vercel URL from above)
- [ ] Click **"Save Changes"**
- [ ] Wait ~2 minutes for backend to redeploy

---

## ✅ Testing (5 minutes)

### Step 9: Test Your Deployed App

Open your Vercel URL and test:

- [ ] Homepage loads correctly
- [ ] Login page works
- [ ] Can create account (signup)
- [ ] Can login with credentials
- [ ] Can view courses
- [ ] Can enroll in course
- [ ] Can take quiz
- [ ] Progress is saved
- [ ] No CORS errors in console (F12)

### Step 10: Check Browser Console
- [ ] Open DevTools (F12)
- [ ] Check Console tab - no red errors
- [ ] Check Network tab - requests go to Render backend
- [ ] All API calls return 200 OK

---

## 🎉 Post-Deployment

### Step 11: Document Your URLs

**Frontend (Vercel):** https://_________________________.vercel.app

**Backend (Render):** https://ntpip-backend.onrender.com

**GitHub Repo:** https://github.com/____________/___________

### Step 12: Optional Enhancements

- [ ] Add custom domain to Vercel
- [ ] Enable Vercel Analytics
- [ ] Set up status monitoring (UptimeRobot)
- [ ] Add deployment badge to README

---

## 🔄 Future Updates

**Automatic Deployment:**
Every time you push to GitHub, Vercel automatically:
1. Builds your app
2. Deploys to production
3. Updates your URL

```bash
# Make changes
git add .
git commit -m "Your update message"
git push origin main
# Vercel deploys automatically! ✨
```

---

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| Build fails | Run `npm run build` locally, fix errors |
| CORS error | Add Vercel URL to backend `FRONTEND_URL` |
| 404 on page refresh | Already fixed with `vercel.json` |
| Env vars not working | Must start with `VITE_`, redeploy |
| Backend timeout | Render sleeping, wait 30s, retry |

---

## 📞 Support

- **Vercel Docs:** https://vercel.com/docs
- **Vercel Dashboard:** https://vercel.com/dashboard
- **Build Logs:** Click deployment → "View Logs"

---

## ✨ Summary

**What You Deployed:**
- ✅ React + Vite frontend on Vercel
- ✅ Connected to NestJS backend on Render
- ✅ Environment variables configured
- ✅ Auto-deploy on git push
- ✅ Free HTTPS with global CDN

**Total Time:** ~25-30 minutes

🎊 **Congratulations! Your NTPIP Coursebook is now live!** 🎊

