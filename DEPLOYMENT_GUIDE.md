# Complete Deployment Guide - Vercel + Render + Free Database

## Overview
- **Frontend:** Vercel (https://payoo.vercel.app)
- **Backend:** Render (https://payoo-api.onrender.com)
- **Database:** Supabase PostgreSQL (or Railway MySQL)

---

## 📦 Part 1: Setup Database (Choose Supabase - Recommended)

## 📦 Part 1: Setup Database (Choose Supabase - Recommended)

### Step 1: Create Supabase Account
1. Go to [Supabase.com](https://www.supabase.com)
2. Click "Start your project" → Sign up with GitHub
3. Authorize Supabase

### Step 2: Create Database
1. Click "New project"
2. Choose your organization (or create new)
3. Project settings:
   - **Name:** `payoo-db`
   - **Database Password:** Create a strong password (SAVE THIS!)
   - **Region:** Choose closest to you
4. Click "Create new project" (takes ~2 minutes)

### Step 3: Get Connection String
1. Go to Project Settings (⚙️ icon)
2. Go to "Database" section
3. Scroll to "Connection string"
4. Select "URI" tab
5. Copy the connection string - it looks like:
   ```
   postgresql://postgres:[YOUR-PASSWORD]@db.xxxxxx.supabase.co:5432/postgres
   ```
6. Replace `[YOUR-PASSWORD]` with your actual password

### Step 4: Import Database Schema (PostgreSQL version)
1. Click "SQL Editor" in the left sidebar
2. Click "New query"
3. Copy and paste this PostgreSQL schema:

```sql
-- Users table
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  mobile_number VARCHAR(20) UNIQUE NOT NULL,
  pin VARCHAR(255) NOT NULL,
  name VARCHAR(255),
  balance DECIMAL(10, 2) DEFAULT 0.00,
  status VARCHAR(20) DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Transactions table
CREATE TABLE IF NOT EXISTS transactions (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL,
  transaction_type VARCHAR(20) NOT NULL,
  amount DECIMAL(10, 2) NOT NULL,
  description VARCHAR(255),
  status VARCHAR(20) DEFAULT 'completed',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Add Money History table
CREATE TABLE IF NOT EXISTS add_money (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL,
  amount DECIMAL(10, 2) NOT NULL,
  agent_id INTEGER,
  commission DECIMAL(10, 2),
  status VARCHAR(20) DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Cashout History table
CREATE TABLE IF NOT EXISTS cashout (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL,
  amount DECIMAL(10, 2) NOT NULL,
  agent_id INTEGER,
  commission DECIMAL(10, 2),
  status VARCHAR(20) DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Agents table (ATM machines)
CREATE TABLE IF NOT EXISTS agents (
  id SERIAL PRIMARY KEY,
  agent_name VARCHAR(255) NOT NULL,
  mobile_number VARCHAR(20) UNIQUE NOT NULL,
  location VARCHAR(255),
  balance DECIMAL(10, 2) DEFAULT 0.00,
  status VARCHAR(20) DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better performance
CREATE INDEX idx_user_mobile ON users(mobile_number);
CREATE INDEX idx_transaction_user ON transactions(user_id);
CREATE INDEX idx_addmoney_user ON add_money(user_id);
CREATE INDEX idx_cashout_user ON cashout(user_id);
```

4. Click "Run" button
5. You should see "Success. No rows returned"

**Verify:** Go to "Table Editor" → You should see tables: users, transactions, add_money, cashout, agents

---

## 🚀 Part 2: Deploy Backend on Render

### Step 1: Prepare Backend

Your backend is already configured to work with both MySQL and PostgreSQL!

The `backend/db.js` file automatically detects the database type from the connection string.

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
   DATABASE_URL = [paste your Supabase connection string]
   PORT = 5000
   NODE_ENV = production
   ```

6. **CORS Configuration:**
   Your backend already has CORS enabled for all origins in `backend/server.js`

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
5. Verify data persists in Supabase database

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
- Verify Supabase DATABASE_URL in Render environment
- Check that schema was imported correctly in SQL Editor
- Test connection: Go to Supabase → Your project → Table Editor

### Database schema not found
- Go to Supabase → Your project → Table Editor
- Make sure tables exist (users, transactions, etc.)
- Re-run the PostgreSQL schema in SQL Editor if needed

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
Go to Supabase → Your project → SQL Editor → Execute new SQL

---

## 📊 Limitations (Free Tier)

| Service | Free Tier | Limits |
|---------|-----------|--------|
| **Vercel** | ✅ Unlimited | Bandwidth: 100GB/month |
| **Render** | ✅ Free instance | Sleeps after 15 min inactivity; 750 hours/month |
| **Supabase** | ✅ Free tier | 500MB database, unlimited requests |

---

## 🎯 Summary

Your app is now live with:
- ✅ Frontend hosted on Vercel
- ✅ Backend running on Render (Node.js/Express)
- ✅ Database on Supabase (PostgreSQL)
- ✅ All free, no credit card needed

**Total cost: $0/month** 🎉
