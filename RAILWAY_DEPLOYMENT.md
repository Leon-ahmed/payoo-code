# Railway Deployment Guide - Special Instructions

## 🚂 Railway-Specific Setup

Railway has a special feature where services can reference each other's variables using the syntax:
```
${{ ServiceName.VARIABLE_NAME }}
```

This is BETTER than copying the connection string manually because:
- ✅ Automatically updates if database credentials change
- ✅ More secure
- ✅ No copy-paste errors

---

## ⚠️ Important: Local npm Issues DON'T Affect Railway!

If you're getting errors like:
- "Could not determine Node.js install directory"
- "Cannot find module npm-prefix.js"
- npm not working on your PC

**Don't worry!** Railway uses its own Node.js installation. Your local npm problems won't affect deployment.

You can:
- ✅ Skip fixing local npm
- ✅ Deploy directly to Railway
- ✅ Railway will run `npm install` on their servers
- ✅ Everything will work!

**See `FIX_NPM_ERROR.md` if you want to fix local npm later.**

---

## Step-by-Step: Deploy on Railway

### Option 1: Deploy Everything on Railway (EASIEST)

#### Step 1: Create Railway Account
1. Go to [Railway.app](https://railway.app)
2. Click "Login" → Sign in with GitHub
3. Authorize Railway

#### Step 2: Create New Project
1. Click "New Project"
2. Select "Deploy from GitHub repo"
3. Connect your `payoo-code` repository
4. Railway will detect it's a Node.js project

#### Step 3: Add MySQL Database
1. In your project, click "New" → "Database" → "Add MySQL"
2. Railway creates a MySQL service with auto-generated credentials
3. The MySQL service will show variables like:
   - `MYSQL_URL`
   - `MYSQL_HOST`
   - `MYSQL_DATABASE`
   - `MYSQL_USER`
   - `MYSQL_PASSWORD`

#### Step 4: Configure Backend Service
1. Click on your backend service (the one from GitHub)
2. Go to "Variables" tab
3. Add environment variable:
   ```
   Key: DATABASE_URL
   Value: ${{ MySQL.MYSQL_URL }}
   ```
   
   **Important:** 
   - Replace `MySQL` with your actual MySQL service name (check the service name in Railway)
   - If your service is named differently (like `payoo-mysql`), use `${{ payoo-mysql.MYSQL_URL }}`

4. Add other variables:
   ```
   PORT = 5000
   NODE_ENV = production
   ```

5. Go to "Settings" tab:
   - **Root Directory:** `backend` (since your backend is in a subfolder)
   - **Build Command:** `npm install`
   - **Start Command:** `node server.js`

6. Click "Deploy"

#### Step 5: Import Database Schema
1. Click on your MySQL service
2. Click "Data" tab
3. Look for **"Query"** button (or **"Console"** / **"SQL"** tab)
4. Copy and paste your `backend/schema.sql` content
5. Click "Run" or "Execute"

⚠️ **Can't find Query button?** See `RAILWAY_SCHEMA_ALTERNATIVES.md` for 6 alternative methods (TablePlus recommended)!

#### Step 6: Get Backend URL
1. Click on your backend service
2. Go to "Settings" → "Networking"
3. Click "Generate Domain"
4. Copy the URL (e.g., `https://payoo-api-production.up.railway.app`)

---

## Variable Reference Syntax Explained

### What is `${{ MySQL.MYSQL_URL }}`?

This tells Railway:
- Look at the service named `MySQL`
- Get its variable called `MYSQL_URL`
- Use that value here

### How to Find Your Service Name:
1. Look at the top of each service card in Railway
2. The name is shown at the top (you can rename it by clicking)
3. Common names:
   - `MySQL` (default)
   - `postgres` (if PostgreSQL)
   - Custom name you gave it

### Example Configuration:

If your services are named:
- Backend service: `payoo-backend`
- Database service: `MySQL`

Then in `payoo-backend` environment variables:
```
DATABASE_URL = ${{ MySQL.MYSQL_URL }}
```

If you renamed your database to `payoo-db`:
```
DATABASE_URL = ${{ payoo-db.MYSQL_URL }}
```

---

## Alternative: Use Direct Connection String

If the `${{ }}` syntax doesn't work, you can copy the actual value:

1. Click on MySQL service
2. Go to "Variables" tab
3. Find `MYSQL_URL`
4. Click the 👁️ (eye) icon to reveal the value
5. Copy the full connection string
6. Paste it directly as `DATABASE_URL` in your backend service

Example:
```
mysql://root:password123@containers-us-west-123.railway.app:6379/railway
```

---

## Frontend on Vercel, Backend on Railway

If you want frontend on Vercel and backend on Railway:

### 1. Deploy Backend on Railway (follow steps above)

### 2. Get Railway Backend URL
- Click backend service → Settings → Generate Domain
- Copy URL: `https://payoo-api-production.up.railway.app`

### 3. Update Frontend Config
Edit `script/config.js`:
```javascript
const getAPIUrl = () => {
  if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    return 'http://localhost:5000/api';
  }
  return 'https://payoo-api-production.up.railway.app/api';
};
```

### 4. Push to GitHub
```bash
git add script/config.js
git commit -m "Update API URL for Railway"
git push
```

### 5. Deploy Frontend on Vercel
- Go to [Vercel.com](https://vercel.com)
- Import your GitHub repo
- Deploy!

---

## Troubleshooting Railway

### Error: "Could not determine Node.js install directory" (Local)
This is a **local npm problem** - your npm installation on Windows is broken.

**Good news:** This does NOT affect Railway deployment!
- Railway uses its own Node.js
- You can deploy without fixing local npm
- See `FIX_NPM_ERROR.md` for fixing locally (optional)

**To deploy anyway:**
- Just push to GitHub
- Railway will handle npm install on their servers
- Skip local testing for now

### Error: "Cannot find module 'mysql2'"
Your build is working in the root directory, not `backend/`:
- Go to Settings → Change **Root Directory** to `backend`
- Redeploy

### Error: "Cannot connect to database"
Check the reference syntax:
- Make sure service name matches exactly (case-sensitive)
- Try clicking MySQL service → Variables → Copy MYSQL_URL value directly

### Error: "Port already in use"
Railway assigns the PORT automatically:
- Remove `PORT=5000` from variables
- Use `process.env.PORT || 5000` in your server.js (already configured)

### Backend shows "Application failed to respond"
Check your start command:
- Should be: `node server.js` (not `npm start` if you're in backend folder)
- Root directory should be: `backend`

### Database tables not created
- Click MySQL service → Data tab → Query
- Paste and run your schema.sql
- Check for errors

---

## Cost (Railway)

**Free Tier:**
- $5 credit per month
- Good for small projects
- No credit card required initially
- Enough for your Payoo app if traffic is low

**After Free Credit:**
- Pay only for what you use
- Typical small app: $5-10/month
- Can always migrate to Render/Vercel if needed

---

## Summary: Best Setup

**Easiest (All Railway):**
- ✅ Frontend: Railway
- ✅ Backend: Railway  
- ✅ Database: Railway MySQL
- Cost: $5 credit/month (free)

**Best Performance (Hybrid):**
- ✅ Frontend: Vercel (better CDN)
- ✅ Backend: Railway or Render
- ✅ Database: Railway MySQL or Supabase
- Cost: 100% Free

---

**Need help?** Check `DEPLOYMENT_GUIDE.md` or `HOW_TO_GET_CONNECTION_STRING.md`
