# 🚀 Vercel Deployment Guide for NTPIP Frontend

This guide will walk you through deploying your React + Vite frontend to Vercel.

## 📋 Prerequisites

1. **GitHub Account** - Your code must be in a GitHub repository
2. **Vercel Account** - Sign up at [vercel.com](https://vercel.com) (free)
3. **Backend URL** - Your deployed backend: `https://ntpip-backend.onrender.com`

---

## 🔧 Step 1: Prepare Your Code

### 1.1 Verify Build Works Locally

```bash
cd ntpip-courseBook
npm run build
```

If successful, you should see:
```
✓ built in X seconds
dist/index.html
dist/assets/...
```

If it fails, fix any TypeScript/build errors before proceeding.

---

## 📦 Step 2: Push to GitHub

### If NOT already a git repository:

```bash
cd ntpip-courseBook
git init
git add .
git commit -m "Initial commit - Ready for Vercel deployment"
```

Then:
1. Go to [GitHub](https://github.com/new)
2. Create repository: `ntpip-frontend` or `ntpip-coursebook`
3. **Make it Private** (recommended - contains Firebase config)
4. Don't initialize with README
5. Copy the commands shown

```bash
git remote add origin https://github.com/YOUR-USERNAME/ntpip-frontend.git
git branch -M main
git push -u origin main
```

### If already in a git repository:
```bash
git add .
git commit -m "Prepare for Vercel deployment"
git push origin main
```

---

## 🌐 Step 3: Deploy to Vercel

### 3.1 Create Vercel Account

1. Go to [vercel.com](https://vercel.com)
2. Click **"Sign Up"**
3. Choose **"Continue with GitHub"** (recommended)
4. Authorize Vercel to access your GitHub

### 3.2 Import Your Repository

1. On Vercel Dashboard, click **"Add New..."** → **"Project"**
2. You'll see **"Import Git Repository"**
3. Find your repository (e.g., `ntpip-frontend`)
   - If you don't see it, click **"Adjust GitHub App Permissions"**
   - Grant access to your repository
4. Click **"Import"** next to your repository

### 3.3 Configure Project Settings

Vercel will auto-detect Vite. Verify these settings:

```
Project Name:         ntpip-coursebook  (or your preferred name)
Framework Preset:     Vite  ✓ (auto-detected)
Root Directory:       ./  (leave as default)
Build Command:        npm run build  ✓ (auto-filled)
Output Directory:     dist  ✓ (auto-filled)
Install Command:      npm install  ✓ (auto-filled)
```

### 3.4 Add Environment Variables

**IMPORTANT:** Click **"Environment Variables"** and add:

| Name | Value |
|------|-------|
| `VITE_API_URL` | `https://ntpip-backend.onrender.com` |

**If you're using Firebase on the frontend, also add these:**
(Get from Firebase Console > Project Settings > General)

| Name | Value |
|------|-------|
| `VITE_FIREBASE_API_KEY` | Your Firebase API key |
| `VITE_FIREBASE_AUTH_DOMAIN` | `your-project.firebaseapp.com` |
| `VITE_FIREBASE_PROJECT_ID` | Your project ID |
| `VITE_FIREBASE_STORAGE_BUCKET` | `your-project.appspot.com` |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | Your sender ID |
| `VITE_FIREBASE_APP_ID` | Your app ID |

### 3.5 Deploy!

1. Click **"Deploy"**
2. Wait 1-3 minutes for build to complete
3. 🎉 Your app is live!

You'll get a URL like: `https://ntpip-coursebook.vercel.app`

---

## 🔄 Step 4: Update Backend CORS

Your backend needs to allow requests from your new Vercel URL.

### 4.1 Add to Render Environment Variables

1. Go to [Render Dashboard](https://dashboard.render.com)
2. Click your **ntpip-backend** service
3. Click **"Environment"** in left sidebar
4. Find `FRONTEND_URL` or add new variable:
   - **Key:** `FRONTEND_URL`
   - **Value:** `https://ntpip-coursebook.vercel.app` (use YOUR actual Vercel URL)
5. Click **"Save Changes"**
6. Wait for auto-deploy (~2 minutes)

**Alternative: Add multiple origins**

If you want to support both localhost AND production:
- Keep `FRONTEND_URL` as your Vercel URL
- The backend already supports `localhost:5173` by default

---

## ✅ Step 5: Test Your Deployment

1. **Open your Vercel URL:** `https://your-app.vercel.app`
2. **Test features:**
   - ✅ Login/Signup works
   - ✅ Course enrollment works
   - ✅ Quiz submission works
   - ✅ Progress tracking works

3. **Check for errors:**
   - Open Browser DevTools (F12) → Console
   - Look for CORS errors
   - Check Network tab for failed requests

4. **First backend request might be slow:**
   - Render free tier sleeps after 15 min
   - First request wakes it up (~30 seconds)
   - Subsequent requests are fast

---

## 🔄 Future Deployments (Auto-Deploy)

**Vercel automatically deploys when you push to GitHub!**

```bash
# Make changes to your code
git add .
git commit -m "Update feature"
git push origin main

# Vercel automatically:
# 1. Detects the push
# 2. Builds your app
# 3. Deploys to production
# 4. Updates your URL
```

You'll get notifications on:
- Email
- Vercel dashboard
- GitHub (as commit status)

---

## 🌍 Step 6: Custom Domain (Optional)

### Add Your Own Domain

1. In Vercel Dashboard → Your Project → **"Settings"** → **"Domains"**
2. Click **"Add Domain"**
3. Enter your domain (e.g., `ntpip.example.com`)
4. Follow DNS configuration instructions
5. Vercel automatically provides HTTPS!

---

## 📊 Monitoring & Analytics

### View Deployment Logs
1. Vercel Dashboard → Your Project
2. Click on any deployment
3. View build logs, function logs, etc.

### Analytics (Optional - Free)
1. Enable Vercel Analytics in project settings
2. See page views, performance, etc.

---

## 🐛 Troubleshooting

### Build Failed

**Error:** TypeScript errors
- **Solution:** Run `npm run build` locally, fix errors

**Error:** Missing dependencies
- **Solution:** Check `package.json`, run `npm install`

### CORS Errors After Deployment

**Error:** "CORS policy blocked"
- **Solution:** Add Vercel URL to backend `FRONTEND_URL` env variable

### Environment Variables Not Working

**Error:** `undefined` API URL
- **Solution:** 
  1. Make sure env vars start with `VITE_`
  2. Redeploy from Vercel dashboard
  3. Clear browser cache

### App Shows 404 on Refresh

- **Solution:** Already fixed! The `vercel.json` file handles this

### Backend Connection Timeout

- **Error:** Request timeout
- **Solution:** Your Render backend is sleeping. Wait 30s and retry.

---

## 🔐 Security Best Practices

1. ✅ Never commit `.env` file to Git
2. ✅ Use environment variables for all secrets
3. ✅ Make GitHub repository private if it contains sensitive data
4. ✅ Enable Vercel authentication for preview deployments
5. ✅ Keep Firebase config secure (API keys are OK to expose for web)

---

## 📈 Performance Optimization

### After Deployment, Consider:

1. **Enable Vercel Speed Insights** (free)
2. **Add caching headers** (already in vercel.json)
3. **Optimize images** - use WebP format
4. **Code splitting** - Vite does this automatically
5. **Use Vercel Analytics** to monitor performance

---

## 💰 Vercel Free Tier Limits

| Feature | Free Tier |
|---------|-----------|
| **Bandwidth** | 100 GB/month |
| **Builds** | 6,000 minutes/month |
| **Serverless Function Executions** | 100k/month |
| **Edge Network** | Global CDN ✓ |
| **Automatic HTTPS** | ✓ |
| **Custom Domains** | Unlimited |

**This is more than enough for development and small-to-medium production apps!**

---

## 🎉 Success Checklist

- [x] Code pushed to GitHub
- [x] Vercel account created
- [x] Repository imported to Vercel
- [x] Environment variables configured
- [x] App successfully deployed
- [x] Backend CORS updated with Vercel URL
- [x] Tested login/signup
- [x] Tested all major features
- [x] No console errors

---

## 📚 Useful Resources

- [Vercel Documentation](https://vercel.com/docs)
- [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html)
- [Vercel CLI](https://vercel.com/docs/cli) - Deploy from terminal

---

## 🚀 Quick Commands Reference

```bash
# Local development
npm run dev

# Build for production (test locally)
npm run build

# Preview production build locally
npm run preview

# Deploy from terminal (optional)
npx vercel --prod
```

---

## 🆘 Need Help?

- Check [Vercel Status](https://www.vercel-status.com)
- Visit [Vercel Community](https://github.com/vercel/vercel/discussions)
- Check deployment logs in Vercel Dashboard

---

**Your Frontend URLs:**
- **Vercel Production:** `https://YOUR-APP.vercel.app`
- **Your Backend:** `https://ntpip-backend.onrender.com`

**🎊 Congratulations on deploying your frontend!**

