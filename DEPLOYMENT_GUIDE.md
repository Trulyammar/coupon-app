# Vercel Deployment Guide for Coupon App

## 🚀 Quick Deployment Steps

### Part 1: Deploy Frontend to Vercel (5 minutes)

1. **Create Vercel Account**
   - Go to https://vercel.com
   - Sign up with GitHub (recommended)

2. **Install Vercel CLI** (Optional - can also deploy via web)
   ```bash
   npm install -g vercel
   ```

3. **Deploy Frontend**
   
   **Option A: Via Vercel Dashboard (Easiest)**
   - Go to https://vercel.com/new
   - Import your Git repository OR upload the `frontend` folder
   - Vercel will auto-detect Next.js
   - Click "Deploy"
   - Done! ✅

   **Option B: Via CLI**
   ```bash
   cd frontend
   vercel
   ```
   - Follow the prompts
   - Select "yes" for Next.js project
   - Deploy!

### Part 2: Deploy Backend to Railway (5 minutes)

1. **Create Railway Account**
   - Go to https://railway.app
   - Sign up with GitHub

2. **Deploy Backend**
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Choose your repository
   - Railway will auto-detect Node.js
   - Add PostgreSQL database:
     - Click "New" → "Database" → "PostgreSQL"
     - Railway will auto-connect it

3. **Set Environment Variables**
   In Railway dashboard, add:
   ```
   DATABASE_URL=(auto-filled by Railway)
   PORT=3001
   NODE_ENV=production
   ```

4. **Get Your Backend URL**
   - Railway will give you a URL like: `https://your-app.railway.app`
   - Copy this URL

### Part 3: Connect Frontend to Backend

1. **Update Frontend Environment Variables**
   - In Vercel dashboard, go to your project
   - Settings → Environment Variables
   - Add:
     ```
     NEXT_PUBLIC_API_URL=https://your-backend-url.railway.app/api
     ```
   - Redeploy frontend

2. **Update Backend CORS**
   - In your backend code, update CORS to allow your Vercel domain
   - Railway will auto-redeploy

### Part 4: Database Setup

1. **Run Migrations**
   - In Railway, go to your backend service
   - Click "Deploy" → "Custom Start Command"
   - Add: `npm run migrate && npm start`
   
   OR manually via Railway CLI:
   ```bash
   railway run npx prisma migrate deploy
   railway run npx prisma db seed
   ```

## 🎉 You're Live!

Your app will be accessible at:
- **Frontend**: `https://your-app.vercel.app`
- **Backend**: `https://your-app.railway.app`

## 📝 Quick Checklist

- [ ] Vercel account created
- [ ] Frontend deployed to Vercel
- [ ] Railway account created
- [ ] Backend deployed to Railway
- [ ] PostgreSQL database added
- [ ] Environment variables configured
- [ ] Database migrations run
- [ ] Frontend connected to backend
- [ ] Test the live site!

## 🔧 Troubleshooting

**Frontend can't connect to backend?**
- Check NEXT_PUBLIC_API_URL is correct
- Ensure backend CORS allows your Vercel domain

**Database errors?**
- Run migrations: `railway run npx prisma migrate deploy`
- Check DATABASE_URL is set correctly

**Build fails?**
- Check all dependencies are in package.json
- Ensure Node version compatibility

## 💡 Pro Tips

1. **Custom Domain**: Both Vercel and Railway support custom domains for free
2. **Auto-Deploy**: Connect your GitHub repo for automatic deployments on push
3. **Environment Variables**: Keep them in Vercel/Railway dashboards, not in code
4. **Monitoring**: Both platforms provide logs and analytics

## 🆓 Free Tier Limits

**Vercel:**
- Unlimited deployments
- 100GB bandwidth/month
- Perfect for this app!

**Railway:**
- $5 free credit/month
- Should be enough for moderate traffic
- Upgrade if needed

---

## Alternative: Deploy Backend to Vercel Too

You can also deploy the backend to Vercel as serverless functions:

1. Move backend code to `frontend/api` folder
2. Convert Express routes to Vercel serverless functions
3. Deploy everything together

Let me know if you want help with this approach!
