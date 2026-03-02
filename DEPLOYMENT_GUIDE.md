# Complete Deployment Guide - Vercel + Render + PlanetScale

## Overview
- **Frontend:** Vercel (https://payoo.vercel.app)
- **Backend:** Render (https://payoo-api.onrender.com)
- **Database:** PlanetScale (MySQL)

---

## 📦 Part 1: Setup PlanetScale (Database)

### Step 1: Create PlanetScale Account
1. Go to [PlanetScale.com](https://www.planetscale.com)
2. Click "Sign up" → Create free account
3. Verify your email

### Step 2: Create Database
1. Click "Create a new database"
2. Name: `payoo_db`
3. Region: Choose closest to you
4. Click "Create database"

### Step 3: Get Connection String
1. Go to your database
2. Click "Connect" button
3. Select "Connect with:" → "NodeJS"
4. Copy the connection string (it looks like):
   ```
   mysql://xxxxxx:xxxxxx@aws.planet.scale.com/payoo_db?sslaccept=strict
   ```

### Step 4: Import Database Schema
1. Click "Branches" → Go to "main" branch
2. Click "Import SQL"
3. Copy the entire contents of `backend/schema.sql`
4. Paste into the import dialog
5. Execute

**Verify:** You should see tables like `users`, `transactions`, `add_money`, `cashout`

---

## 🚀 Part 2: Deploy Backend on Render

### Step 1: Prepare Backend
1. Ensure `backend/.env` exists with:
   ```env
   DB_HOST=
   DB_USER=
   DB_PASSWORD=
   DB_NAME=payoo_db
   DB_PORT=3306
   PORT=5000
   ```

2. Update your `backend/db.js` to support PlanetScale connection string:

```javascript
const mysql = require('mysql2/promise');
require('dotenv').config();

// Support both individual params and full connection string
let pool;

if (process.env.DATABASE_URL) {
  // For PlanetScale - parse connection string
  const url = new URL(process.env.DATABASE_URL);
  pool = mysql.createPool({
    host: url.hostname,
    user: url.username,
    password: url.password,
    database: url.pathname.slice(1),
    ssl: 'amazon',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
  });
} else {
  // For local development
  pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
  });
}

module.exports = pool;
```

### Step 2: Push Code to GitHub
1. If not done already, initialize git in your project:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```

2. Create a new GitHub repository
3. Push your code:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/payoo-code.git
   git branch -M main
   git push -u origin main
   ```

### Step 3: Create Render Account
1. Go to [Render.com](https://render.com)
2. Sign up with GitHub
3. Authorize Render to access your GitHub

### Step 4: Deploy Backend
1. Click "New" → "Web Service"
2. Connect to your GitHub repository
3. Select branch: `main`
4. Configuration:
   - **Name:** `payoo-api` (or your choice)
   - **Runtime:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `node server.js`
   - **Instance Type:** Free

5. **Add Environment Variables:**
   Click "Environment" and add:
   ```
   DATABASE_URL = [paste PlanetScale connection string]
   PORT = 5000
   ```

6. **CORS Configuration:**
   Update `backend/server.js` to accept Vercel domain:
   ```javascript
   app.use(cors({
     origin: ['http://localhost:3000', 'https://payoo.vercel.app'],
     credentials: true
   }));
   ```

7. Click "Deploy" → Wait for build to complete
8. Copy your Render URL: `https://payoo-api.onrender.com`

---

## 🌐 Part 3: Deploy Frontend on Vercel

### Step 1: Update API URL in Frontend
The `script/config.js` automatically detects:
- **Local:** Uses `http://localhost:5000/api`
- **Production:** Uses `https://payoo-api.onrender.com/api`

Update the hardcoded URL in `script/config.js`:
```javascript
// Replace this:
return 'https://payoo-api.onrender.com/api';

// With your actual Render URL
```

### Step 2: Create Vercel Account
1. Go to [Vercel.com](https://vercel.com)
2. Sign up with GitHub
3. Authorize Vercel to access your GitHub

### Step 3: Import Project
1. Click "Add New" → "Project"
2. Select your GitHub repository
3. Configuration:
   - **Framework Preset:** Other
   - **Build Command:** Leave empty (static site)
   - **Output Directory:** `.` (root)
   - **Install Command:** Leave empty

### Step 4: Add Environment Variables
1. Go to "Settings" → "Environment Variables"
2. Add: (not needed for vanilla JS, but good practice)
   ```
   NEXT_PUBLIC_API_URL = https://payoo-api.onrender.com/api
   ```

### Step 5: Deploy
1. Click "Deploy"
2. Wait for build to complete
3. Your site is live at: `https://payoo.vercel.app` (or custom domain)

---

## 🔗 Connect Frontend to Backend

### After Render deployment, update `script/config.js`:
```javascript
const getAPIUrl = () => {
  if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    return 'http://localhost:5000/api';
  }
  return 'https://payoo-api.onrender.com/api';  // ← Update with YOUR Render URL
};
```

Then commit and push. Vercel will auto-redeploy.

---

## ✅ Testing the Live App

1. Go to your Vercel URL
2. Test registration: Use Postman or the app
3. Test login with registered credentials
4. Test Add Money and Cashout
5. Verify data persists in PlanetScale database

### Test with Postman:
- **Register:** POST `https://payoo-api.onrender.com/api/auth/register`
  ```json
  {
    "mobile_number": "01700000000",
    "pin": "1234",
    "name": "Test User"
  }
  ```

- **Login:** POST `https://payoo-api.onrender.com/api/auth/login`
  ```json
  {
    "mobile_number": "01700000000",
    "pin": "1234"
  }
  ```

---

## 🐛 Troubleshooting

### Frontend shows "Connection error"
- Check that Render backend is running (go to Render dashboard)
- Verify API URL in `script/config.js`
- Check browser console (F12) for CORS errors
- Render free tier sleeps after 15 min inactivity - just reload

### Backend connection fails
- Verify PlanetScale DATABASE_URL in Render environment
- Check that schema.sql was imported correctly
- Test connection: Go to PlanetScale → Your DB → Test connection

### Database schema not found
- Go to PlanetScale → Select database → Find branches
- Make sure `main` branch has tables
- Run schema.sql import again if needed

### CORS errors
- Add your Vercel domain to CORS in `backend/server.js`:
  ```javascript
  cors({
    origin: 'https://payoo.vercel.app'
  })
  ```

---

## 💾 Updates After Deployment

### To update frontend:
```bash
git add .
git commit -m "Update changes"
git push
```
Vercel auto-deploys on push.

### To update backend:
```bash
cd backend
git add .
git commit -m "Backend update"
git push
```
Render auto-deploys on push.

### To update database:
Go to PlanetScale → Your DB → Execute new SQL

---

## 📊 Limitations (Free Tier)

| Service | Free Tier | Limits |
|---------|-----------|--------|
| **Vercel** | ✅ Unlimited | Bandwidth: 100GB/month |
| **Render** | ✅ Free instance | Sleeps after 15 min inactivity; 750 hours/month |
| **PlanetScale** | ✅ Free tier | 10GB storage, 100 million reads/month |

---

## 🎯 Summary

Your app is now live with:
- ✅ Frontend hosted on Vercel
- ✅ Backend running on Render (Node.js/Express)
- ✅ Database on PlanetScale (MySQL)
- ✅ All free, no credit card needed

**Total cost: $0/month** 🎉
