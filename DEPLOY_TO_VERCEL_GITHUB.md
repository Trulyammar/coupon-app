# 🚀 Deploy to Vercel via GitHub - Simple Steps

Vercel requires GitHub, so we'll do this in 2 easy steps:
1. Push your code to GitHub (5 min)
2. Deploy from GitHub to Vercel (2 min)

---

## Step 1: Push to GitHub (First Time)

### A. Create GitHub Account (if you don't have one)
1. Go to: **https://github.com/signup**
2. Enter email, create password
3. Verify email
4. ✅ Done!

### B. Create New Repository
1. Go to: **https://github.com/new**
2. Repository name: `coupon-app`
3. Keep it **Public** (free)
4. **Don't check** any boxes (no README, no .gitignore)
5. Click **"Create repository"**
6. **Keep this page open** - you'll need the URL!

### C. Push Your Code

**Open PowerShell** and run these commands one by one:

```powershell
# 1. Navigate to your project
cd "C:\Users\Ammar H Khan\.gemini\antigravity\scratch\coupon-app"

# 2. Initialize git (if not already done)
git init

# 3. Add all files
git add .

# 4. Commit
git commit -m "Initial commit"

# 5. Connect to GitHub (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/coupon-app.git

# 6. Push to GitHub
git branch -M main
git push -u origin main
```

**Important:** Replace `YOUR_USERNAME` with your actual GitHub username!

### D. Enter GitHub Credentials
When prompted:
- **Username:** Your GitHub username
- **Password:** Use a **Personal Access Token** (not your password)

**How to create a token:**
1. Go to: https://github.com/settings/tokens
2. Click "Generate new token" → "Generate new token (classic)"
3. Give it a name: "Vercel Deploy"
4. Check: `repo` (all repo permissions)
5. Click "Generate token"
6. **Copy the token** (you won't see it again!)
7. Use this token as your password

---

## Step 2: Deploy to Vercel

### A. Sign Up for Vercel
1. Go to: **https://vercel.com/signup**
2. Click **"Continue with GitHub"**
3. Authorize Vercel to access your GitHub
4. ✅ You're in!

### B. Import Your Repository
1. You'll see: "Let's build something new"
2. Click **"Import Git Repository"**
3. Find your `coupon-app` repository
4. Click **"Import"**

### C. Configure Project
Vercel will show configuration:

**IMPORTANT:** Set these values:
- **Project Name:** `coupon-app` (or whatever you want)
- **Framework Preset:** Next.js ✅ (auto-detected)
- **Root Directory:** Click "Edit" → Enter: `frontend`
- **Build Command:** `npm run build` (auto-filled)
- **Output Directory:** `.next` (auto-filled)

Click **"Deploy"**!

### D. Wait for Deployment
- Vercel will build your app (~2 minutes)
- You'll see a progress screen
- ✅ Success! Your app is live!

### E. Get Your URL
- Copy your deployment URL: `https://coupon-app-xyz.vercel.app`
- Click "Visit" to see your live site!

---

## ✅ You're Live!

**Your app is now deployed at:**
`https://your-app-xyz.vercel.app`

---

## 🔄 Future Updates (Super Easy!)

When you make changes to your code:

```powershell
cd "C:\Users\Ammar H Khan\.gemini\antigravity\scratch\coupon-app"
git add .
git commit -m "Updated features"
git push
```

**Vercel automatically redeploys!** ✨ No need to do anything else!

---

## 🆘 Troubleshooting

### "git is not recognized"
**Solution:**
1. Install Git: https://git-scm.com/download/win
2. Restart PowerShell
3. Try again

### "Permission denied" or "Authentication failed"
**Solution:**
- Use a Personal Access Token instead of password
- Create one at: https://github.com/settings/tokens
- Use the token when prompted for password

### "Build failed on Vercel"
**Solution:**
- Make sure Root Directory is set to `frontend`
- Check Vercel build logs for specific error
- Verify `package.json` exists in frontend folder

### "Can't find repository in Vercel"
**Solution:**
- Make sure repository is Public
- Or grant Vercel access in GitHub settings
- Refresh the Vercel import page

---

## 📋 Quick Checklist

- [ ] Created GitHub account
- [ ] Created new repository
- [ ] Installed Git (if needed)
- [ ] Pushed code to GitHub
- [ ] Created Vercel account
- [ ] Imported repository to Vercel
- [ ] Set Root Directory to `frontend`
- [ ] Deployment successful
- [ ] Copied live URL: ___________________________

---

## 🎯 Next Steps

1. ✅ Frontend is live on Vercel
2. ⏭️ Deploy backend to Railway
3. 🔗 Connect frontend to backend
4. 🌐 Add custom domain (optional)

See: `QUICK_START_DEPLOY.md` for backend deployment!

---

## 💡 Pro Tips

1. **Automatic Deployments:** Every time you push to GitHub, Vercel auto-deploys!
2. **Preview Deployments:** Create branches for testing before going live
3. **Environment Variables:** Add them in Vercel dashboard → Settings
4. **Custom Domain:** Add in Vercel → Settings → Domains

---

## 📞 Still Stuck?

Common issues:
1. **Git not installed** → Download from git-scm.com
2. **GitHub authentication** → Use Personal Access Token
3. **Vercel build fails** → Check Root Directory is `frontend`

**Need help?** Share the error message and I'll help you fix it!
