# Free Database Options for Payoo App

## 🎯 Best Free Database Options (2026)

### Option 1: Supabase (PostgreSQL) - MOST RECOMMENDED ⭐

**Why:** Most generous free tier, reliable, easy to use

**Free Tier:**
- 500 MB database
- Unlimited API requests
- 50,000 monthly active users
- No credit card required

**Setup:**
1. Go to [Supabase.com](https://supabase.com)
2. Sign up with GitHub
3. Create new project
   - Name: `payoo-db`
   - Password: [create strong password]
   - Region: Choose closest
4. Wait for project to initialize (~2 min)
5. Go to Settings → Database
6. Copy connection string (under "Connection String" → "URI")
   ```
   postgresql://postgres:[password]@db.[project-id].supabase.co:5432/postgres
   ```
7. Go to SQL Editor
8. Paste the PostgreSQL version of schema (provided below)
9. Click Run

**PostgreSQL Schema for Supabase:**
```sql
-- Create tables for Payoo app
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

CREATE TABLE IF NOT EXISTS agents (
  id SERIAL PRIMARY KEY,
  agent_name VARCHAR(255) NOT NULL,
  mobile_number VARCHAR(20) UNIQUE NOT NULL,
  location VARCHAR(255),
  balance DECIMAL(10, 2) DEFAULT 0.00,
  status VARCHAR(20) DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes
CREATE INDEX idx_user_mobile ON users(mobile_number);
CREATE INDEX idx_transaction_user ON transactions(user_id);
CREATE INDEX idx_addmoney_user ON add_money(user_id);
CREATE INDEX idx_cashout_user ON cashout(user_id);
```

**Use in Render:**
Add environment variable:
```
DATABASE_URL=postgresql://postgres:[password]@db.[project-id].supabase.co:5432/postgres
```

---

### Option 2: Railway (MySQL/PostgreSQL)

**Why:** Easy setup, can use MySQL or PostgreSQL

**Free Tier:**
- $5 credit per month
- Good for low traffic apps

**Setup:**
1. Go to [Railway.app](https://railway.app)
2. Sign up with GitHub
3. New Project → Add MySQL (or PostgreSQL)
4. Click on MySQL service
5. Go to "Connect" tab
6. Copy the Database URL
7. Use TablePlus or MySQL Workbench to connect
8. Import `backend/schema.sql`

**Use in Render:**
```
DATABASE_URL=[Railway database URL]
```

---

### Option 3: Clever Cloud (MySQL)

**Why:** Actual MySQL, European-based

**Free Tier:**
- Small instance
- Limited to 256MB storage

**Setup:**
1. Go to [Clever-Cloud.com](https://www.clever-cloud.com)
2. Create account
3. Create → Add-on → MySQL
4. Note connection details
5. Use MySQL client to import schema
6. Get connection string

---

### Option 4: Render PostgreSQL (If using Render for backend)

**Why:** Everything in one place

**Free Tier:**
- 90 days free then expires

**Setup:**
1. In Render dashboard (where your backend is)
2. New → PostgreSQL
3. Name: `payoo-db`
4. Use free tier
5. Create
6. Copy Internal Database URL
7. Use Render's built-in SQL runner to execute PostgreSQL schema

---

## 🔧 Update Backend for PostgreSQL (if using Supabase/Render PostgreSQL)

If you choose PostgreSQL instead of MySQL, update `backend/package.json`:

```json
{
  "dependencies": {
    "express": "^4.18.2",
    "pg": "^8.11.3",
    "dotenv": "^16.3.1",
    "bcryptjs": "^2.4.3",
    "cors": "^2.8.5",
    "body-parser": "^1.20.2"
  }
}
```

And update `backend/db.js`:

```javascript
const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false
});

module.exports = {
  query: (text, params) => pool.query(text, params),
  getConnection: () => pool.connect()
};
```

---

## 📊 Comparison Table

| Provider | Database | Free Tier | Setup | Reliability |
|----------|----------|-----------|-------|-------------|
| **Supabase** | PostgreSQL | 500MB, unlimited requests | ⭐⭐⭐⭐⭐ Easy | ⭐⭐⭐⭐⭐ |
| **Railway** | MySQL/PostgreSQL | $5/month credit | ⭐⭐⭐⭐ Easy | ⭐⭐⭐⭐ |
| **Clever Cloud** | MySQL | 256MB | ⭐⭐⭐ Medium | ⭐⭐⭐ |
| **Render PostgreSQL** | PostgreSQL | 90 days | ⭐⭐⭐⭐ Easy | ⭐⭐⭐⭐ |

---

## 🎯 My Recommendation

**Use Supabase** - It's the most generous, most reliable, and easiest to set up. PostgreSQL is very similar to MySQL and your app will work with minimal changes.

1. Sign up for Supabase
2. Create project
3. Run the PostgreSQL schema (provided above)
4. Copy DATABASE_URL
5. Add to Render environment variables
6. Deploy!

That's it! 🎉
