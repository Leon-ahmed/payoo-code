# Quick Start Guide - 5 Minutes Setup

## Prerequisites
- MySQL Server installed and running
- Node.js installed

## Step 1: Setup Database (1 min)
```bash
mysql -u root -p < backend/schema.sql
```

## Step 2: Start Backend (1 min)
```bash
cd backend
npm install
npm start
```
Expected output: `Server running on port 5000`

## Step 3: Update .env (1 min)
In `backend/.env`, update your MySQL password:
```env
DB_PASSWORD=your_password
```

## Step 4: Open Frontend (1 min)
Open `index.html` in your browser

## Step 5: Test Login (1 min)

**Option A: Register a test user via Postman**
- POST to: `http://localhost:5000/api/auth/register`
- Body:
```json
{
  "mobile_number": "01700000000",
  "pin": "1234",
  "name": "Test User"
}
```

**Option B: Insert directly into MySQL**
```sql
USE payoo_db;
INSERT INTO users (mobile_number, pin, name, balance) 
VALUES ('01700000000', '$2a$10$K4YHx7qGfwhQc3x5J8K.h.GzPIqaKPm2GJ8Lr5OkPq0PU5HmCMy/e', 'Test', 1000);
```

Then login with:
- Mobile: 01700000000
- PIN: 1234

---

## What Changed?

### Frontend Files Updated ✅
- `script/login.js` - Now connects to backend API
- `script/addMoney.js` - Now uses backend API
- `script/cashout.js` - Now uses backend API
- `script/machine.js` - Added initialization & checks

### New Backend Added ✅
- `backend/server.js` - Express server
- `backend/db.js` - MySQL connection
- `backend/.env` - Configuration
- `backend/routes/auth.js` - Login/Register API
- `backend/routes/transactions.js` - Add Money/Cashout API
- `backend/package.json` - Dependencies
- `backend/schema.sql` - Database tables

---

## Start Development

```bash
# Terminal 1: Start backend
cd backend
npm run dev    # auto-reload on changes

# Terminal 2: Open frontend
# Open index.html in browser
```

All data is now saved in MySQL database! 🎉
