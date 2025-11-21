# Troubleshooting: "Failed to fetch" Error

## The Issue
You're getting "Failed to save store. Network/Client Error: Failed to fetch"

This means the frontend can't connect to the backend API.

## Solution Steps

### Step 1: Check if Backend is Running

Open a terminal and run:
```bash
cd C:\Users\Ammar H Khan\.gemini\antigravity\scratch\coupon-app\backend
npm run dev
```

You should see:
```
Server running on port 3001
```

### Step 2: If Backend Won't Start

You might see errors about Prisma. If so, run these commands:

```bash
# Generate Prisma Client
npx prisma generate

# Run migrations
npx prisma migrate dev --name add_cms_features

# Try starting again
npm run dev
```

### Step 3: If You See "npx is not recognized"

Node.js might not be in your PATH. Try:

```bash
# Check if Node is installed
node --version

# If not installed, download from: https://nodejs.org/

# If installed but npx doesn't work, use:
npm exec prisma generate
npm exec prisma migrate dev -- --name add_cms_features
```

### Step 4: Check Database File

Make sure the SQLite database exists:
```bash
# Should be at:
C:\Users\Ammar H Khan\.gemini\antigravity\scratch\coupon-app\backend\prisma\dev.db
```

If it doesn't exist, run:
```bash
npx prisma migrate dev --name init
npx prisma db seed
```

### Step 5: Verify Backend is Accessible

Open your browser and go to:
```
http://localhost:3001
```

You should see: "Coupon API is running"

### Step 6: Check Frontend API URL

The frontend should be calling `http://localhost:3001/api/...`

If your backend is running on a different port, update the frontend API calls.

## Common Issues

### Issue 1: Port 3001 Already in Use
```bash
# Kill the process using port 3001
# On Windows:
netstat -ano | findstr :3001
taskkill /PID <PID_NUMBER> /F
```

### Issue 2: CORS Error
The backend has CORS enabled, but if you see CORS errors, check `backend/src/index.ts`:
```typescript
app.use(cors()); // This should be present
```

### Issue 3: TypeScript Errors
If you see TypeScript compilation errors:
```bash
# Regenerate Prisma client
npx prisma generate

# This will fix all the "Property does not exist" errors
```

## Quick Test

1. **Terminal 1** (Backend):
   ```bash
   cd backend
   npm run dev
   ```

2. **Terminal 2** (Frontend):
   ```bash
   cd frontend
   npm run dev
   ```

3. **Browser**:
   - Go to `http://localhost:3000`
   - Try to add a store
   - Should work now!

## Still Not Working?

Check the browser console (F12) for the exact error message and share it.
