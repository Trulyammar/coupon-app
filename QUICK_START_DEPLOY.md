# 🚀 Vercel Deployment - Quick Start

## ✅ Your App is Ready to Deploy!

I've prepared everything you need. Follow these simple steps:

---

## 📋 Step-by-Step Deployment

### Step 1: Create Accounts (2 minutes)

1. **Vercel Account** (for frontend)
   - Go to: https://vercel.com/signup
   - Sign up with GitHub (recommended)
   
2. **Railway Account** (for backend + database)
   - Go to: https://railway.app
   - Sign up with GitHub

### Step 2: Push to GitHub (3 minutes)

```bash
cd c:\Users\Ammar H Khan\.gemini\antigravity\scratch\coupon-app
git init
git add .
git commit -m "Initial commit - Coupon App"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/coupon-app.git
git push -u origin main
```

**Don't have a GitHub repo yet?**
1. Go to https://github.com/new
2. Create a new repository called "coupon-app"
3. Don't initialize with README (we already have one)
4. Copy the remote URL and use it above

### Step 3: Deploy Frontend to Vercel (2 minutes)

1. Go to https://vercel.com/new
2. Click "Import Git Repository"
3. Select your `coupon-app` repository
4. **Root Directory**: Set to `frontend`
5. Click "Deploy"
6. ✅ Done! Copy your Vercel URL (e.g., `https://coupon-app-xyz.vercel.app`)

### Step 4: Deploy Backend to Railway (3 minutes)

1. Go to https://railway.app/new
2. Click "Deploy from GitHub repo"
3. Select your `coupon-app` repository
4. **Root Directory**: Set to `backend`
5. Click "Add PostgreSQL Database"
6. Railway will auto-connect the database
7. ✅ Done! Copy your Railway URL (e.g., `https://coupon-app.railway.app`)

### Step 5: Connect Frontend to Backend (2 minutes)

1. In **Vercel Dashboard**:
   - Go to your project → Settings → Environment Variables
   - Add variable:
     ```
     Name: NEXT_PUBLIC_API_URL
     Value: https://YOUR-RAILWAY-URL.railway.app/api
     ```
   - Click "Save"
   - Go to Deployments tab → Click "Redeploy"

2. In **Railway Dashboard**:
   - Go to your backend service → Variables
   - Verify `DATABASE_URL` is set (auto-added)
   - Add if missing:
     ```
     PORT=3001
     NODE_ENV=production
     ```

### Step 6: Run Database Migrations (1 minute)

In Railway dashboard:
1. Click on your backend service
2. Go to "Settings" → "Deploy"
3. Under "Custom Start Command", enter:
   ```
   npx prisma migrate deploy && npx prisma db seed && npm start
   ```
4. Redeploy

---

## 🎉 You're Live!

Your app is now deployed at:
- **Frontend**: `https://your-app.vercel.app`
- **Backend**: `https://your-app.railway.app`

---

## 🔧 Troubleshooting

**Build fails on Vercel?**
- Make sure Root Directory is set to `frontend`
- Check all dependencies are in package.json

**Backend not connecting?**
- Verify DATABASE_URL is set in Railway
- Check CORS settings allow your Vercel domain

**Database empty?**
- Run the seed command: `npx prisma db seed`

---

## 💡 Next Steps

1. **Add Custom Domain** (optional)
   - Vercel: Settings → Domains
   - Railway: Settings → Domains

2. **Set up Auto-Deploy**
   - Already configured! Push to GitHub = auto-deploy

3. **Monitor Your App**
   - Vercel: Analytics tab
   - Railway: Metrics tab

---

## 📞 Need Help?

If you encounter any issues:
1. Check the deployment logs in Vercel/Railway
2. Verify environment variables are correct
3. Ensure database migrations ran successfully

---

**Estimated Total Time: 10-15 minutes** ⏱️

Good luck with your deployment! 🚀
