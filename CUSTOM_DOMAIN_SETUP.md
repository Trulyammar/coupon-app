# Custom Domain Setup Guide

## 🌐 Using Your Own Domain

You can absolutely host your coupon app on your own domain! Here are your options:

---

## Option 1: Custom Domain with Vercel + Railway (Recommended)

This is the **easiest** option and works great with your existing setup.

### Frontend on Your Domain (e.g., www.yourdomain.com)

1. **Deploy to Vercel first** (follow QUICK_START_DEPLOY.md)

2. **Add Custom Domain in Vercel:**
   - Go to your project in Vercel
   - Click "Settings" → "Domains"
   - Enter your domain: `yourdomain.com` or `www.yourdomain.com`
   - Vercel will show you DNS records to add

3. **Update DNS Records** (in your domain registrar):
   
   **For root domain (yourdomain.com):**
   ```
   Type: A
   Name: @
   Value: 76.76.21.21
   ```
   
   **For www subdomain:**
   ```
   Type: CNAME
   Name: www
   Value: cname.vercel-dns.com
   ```

4. **Wait for DNS propagation** (5-60 minutes)
5. ✅ Your site will be live at `https://yourdomain.com`

### Backend on Subdomain (e.g., api.yourdomain.com)

1. **Deploy to Railway first**

2. **Add Custom Domain in Railway:**
   - Go to your backend service
   - Click "Settings" → "Networking" → "Custom Domain"
   - Enter: `api.yourdomain.com`
   - Railway will show you a CNAME record

3. **Add DNS Record:**
   ```
   Type: CNAME
   Name: api
   Value: [railway-provided-value].railway.app
   ```

4. **Update Frontend Environment Variable:**
   - In Vercel: Change `NEXT_PUBLIC_API_URL` to `https://api.yourdomain.com/api`
   - Redeploy

5. ✅ Your API will be at `https://api.yourdomain.com`

---

## Option 2: Deploy to Your cPanel Shared Hosting

If you want everything on your cPanel hosting, you have two approaches:

### Approach A: Static Export (Frontend Only)

**Limitations:** No server-side features, API calls to external backend

1. **Export Next.js as Static Site:**
   ```bash
   cd frontend
   npm run build
   npm run export
   ```

2. **Upload to cPanel:**
   - Upload contents of `frontend/out` folder to `public_html`
   - Your site will be at `https://yourdomain.com`

3. **Backend on Railway:**
   - Keep backend on Railway (free tier)
   - Use `api.yourdomain.com` pointing to Railway

**Pros:** Simple, uses your domain
**Cons:** Frontend is static, limited Next.js features

### Approach B: Full Stack on VPS (Not Shared Hosting)

**Note:** cPanel shared hosting typically doesn't support Node.js apps well.

If you have **VPS hosting** or **dedicated server**, you can deploy everything:

1. **Install Node.js** on your server
2. **Set up PM2** for process management
3. **Configure Nginx** as reverse proxy
4. **Deploy both frontend and backend**

**This requires:** VPS/Dedicated server, not shared hosting

---

## Option 3: Hybrid Approach (Best of Both Worlds)

Use Vercel/Railway for hosting but point your domain to them:

### Setup:
1. Deploy to Vercel (frontend) + Railway (backend)
2. Point your domain DNS to Vercel
3. Use subdomain for API pointing to Railway

### Result:
- `https://yourdomain.com` → Your app (via Vercel)
- `https://api.yourdomain.com` → Your API (via Railway)
- **Free hosting** + **Your domain** + **Full features**

---

## 🎯 Recommended Solution

For your cPanel shared hosting scenario, I recommend:

### **Option 3: Hybrid Approach**

**Why?**
- ✅ Uses your custom domain
- ✅ Free hosting (Vercel + Railway free tiers)
- ✅ All features work perfectly
- ✅ Auto-scaling and CDN included
- ✅ Automatic SSL certificates
- ✅ No server management needed

**Setup Time:** 15 minutes

---

## 📋 Step-by-Step: Custom Domain Setup

### Step 1: Deploy to Vercel & Railway
Follow `QUICK_START_DEPLOY.md` first

### Step 2: Add Domain to Vercel
1. Vercel Dashboard → Your Project → Settings → Domains
2. Add: `yourdomain.com` and `www.yourdomain.com`
3. Copy the DNS records shown

### Step 3: Update DNS (Your Domain Registrar)

**Example for Namecheap/GoDaddy/etc:**

| Type  | Host | Value                    | TTL  |
|-------|------|--------------------------|------|
| A     | @    | 76.76.21.21             | Auto |
| CNAME | www  | cname.vercel-dns.com    | Auto |
| CNAME | api  | your-app.railway.app    | Auto |

### Step 4: Wait & Verify
- DNS propagation: 5-60 minutes
- Check: https://dnschecker.org
- Once propagated, your site is live!

### Step 5: Update Environment Variables
- In Vercel: `NEXT_PUBLIC_API_URL=https://api.yourdomain.com/api`
- Redeploy frontend

---

## 🔒 SSL Certificates

**Good news:** Both Vercel and Railway provide **free automatic SSL certificates**!

Your site will automatically be:
- `https://yourdomain.com` ✅
- `https://api.yourdomain.com` ✅

---

## 💰 Cost Breakdown

| Service | Cost | What You Get |
|---------|------|--------------|
| Vercel | **FREE** | Frontend hosting, CDN, SSL |
| Railway | **FREE** ($5 credit/month) | Backend + Database |
| Your Domain | $10-15/year | Your custom domain |

**Total: ~$10-15/year** (just the domain cost!)

---

## 🆚 Comparison: Vercel vs cPanel

| Feature | Vercel + Railway | cPanel Shared |
|---------|------------------|---------------|
| Node.js Support | ✅ Full | ❌ Limited/None |
| Auto-scaling | ✅ Yes | ❌ No |
| CDN | ✅ Global | ❌ Single server |
| SSL | ✅ Free auto | ✅ Let's Encrypt |
| Database | ✅ PostgreSQL | ✅ MySQL |
| Cost | ✅ Free tier | 💰 $5-20/month |
| Setup | ✅ 15 min | ⏱️ Hours |

---

## 🎯 My Recommendation

**Use Vercel + Railway with your custom domain:**

1. Deploy app to Vercel/Railway (free)
2. Point your domain to Vercel
3. Point `api.yourdomain.com` to Railway
4. Enjoy free hosting with your domain!

**Your cPanel hosting?** 
- Use it for email hosting
- Or host other PHP/WordPress sites
- Keep this app on Vercel for better performance

---

## 📞 Need Help?

If you want to proceed with custom domain setup, let me know:
1. What's your domain name?
2. Where is it registered? (GoDaddy, Namecheap, etc.)
3. Do you have access to DNS settings?

I can provide specific DNS records for your setup!
