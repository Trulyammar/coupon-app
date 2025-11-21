# Deployment Checklist ✅

## Pre-Deployment
- [ ] Code is working locally (frontend on :3000, backend on :3001)
- [ ] All features tested
- [ ] Database has sample data

## Accounts Setup
- [ ] Created Vercel account (https://vercel.com/signup)
- [ ] Created Railway account (https://railway.app)
- [ ] Created GitHub account (if needed)

## GitHub Setup
- [ ] Created new GitHub repository
- [ ] Pushed code to GitHub
- [ ] Repository is public or connected to Vercel/Railway

## Frontend Deployment (Vercel)
- [ ] Imported repository to Vercel
- [ ] Set root directory to `frontend`
- [ ] Deployment successful
- [ ] Copied Vercel URL: ___________________________

## Backend Deployment (Railway)
- [ ] Imported repository to Railway
- [ ] Set root directory to `backend`
- [ ] Added PostgreSQL database
- [ ] DATABASE_URL environment variable auto-set
- [ ] Deployment successful
- [ ] Copied Railway URL: ___________________________

## Environment Variables
- [ ] Added NEXT_PUBLIC_API_URL to Vercel
- [ ] Value: https://[your-railway-url].railway.app/api
- [ ] Redeployed frontend after adding env var

## Database Setup
- [ ] Ran migrations: `npx prisma migrate deploy`
- [ ] Ran seed: `npx prisma db seed`
- [ ] Database has tables and data

## Testing
- [ ] Visited frontend URL
- [ ] Homepage loads correctly
- [ ] Coupons are displayed
- [ ] Can click "Show Code" button
- [ ] Admin panel accessible
- [ ] Can login to admin
- [ ] Can create/edit stores
- [ ] Can create/edit coupons

## Optional Enhancements
- [ ] Added custom domain to Vercel
- [ ] Added custom domain to Railway
- [ ] Set up monitoring/analytics
- [ ] Configured email notifications

## Post-Deployment
- [ ] Shared live URL with stakeholders
- [ ] Documented admin credentials
- [ ] Set up backup strategy
- [ ] Planned content updates

---

## 🎉 Deployment Complete!

**Live URLs:**
- Frontend: _________________________________
- Backend: __________________________________
- Admin: ___________________________________/admin

**Admin Credentials:**
- Email: ____________________________________
- Password: _________________________________

**Deployment Date:** _________________________

---

## 📝 Notes

(Add any deployment notes, issues encountered, or future improvements here)

