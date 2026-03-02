# How to Import Database Schema in Railway

## 🚂 Complete Step-by-Step Guide

### Method 1: Using Railway's Query Editor (EASIEST)

#### Step 1: Go to Your Database Service
1. In Railway dashboard, click on your **MySQL** service (the database)
2. You should see a card with the database icon

#### Step 2: Click the "Data" Tab
- At the top of the MySQL service, click **"Data"** tab
- You'll see your database explorer

#### Step 3: Open Query Editor
- Look for **"Query"** button (usually top right)
- Click it
- A SQL editor window opens

#### Step 4: Copy Your Schema
The schema is in `backend/schema.sql` in your project:

```sql
-- Create database
CREATE DATABASE IF NOT EXISTS payoo_db;
USE payoo_db;

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  mobile_number VARCHAR(20) UNIQUE NOT NULL,
  pin VARCHAR(255) NOT NULL,
  name VARCHAR(255),
  balance DECIMAL(10, 2) DEFAULT 0.00,
  status ENUM('active', 'inactive') DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Transactions table
CREATE TABLE IF NOT EXISTS transactions (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  transaction_type ENUM('add_money', 'cashout', 'transfer') NOT NULL,
  amount DECIMAL(10, 2) NOT NULL,
  description VARCHAR(255),
  status ENUM('completed', 'pending', 'failed') DEFAULT 'completed',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Add Money History table
CREATE TABLE IF NOT EXISTS add_money (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  amount DECIMAL(10, 2) NOT NULL,
  agent_id INT,
  commission DECIMAL(10, 2),
  status ENUM('completed', 'pending', 'failed') DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Cashout History table
CREATE TABLE IF NOT EXISTS cashout (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  amount DECIMAL(10, 2) NOT NULL,
  agent_id INT,
  commission DECIMAL(10, 2),
  status ENUM('completed', 'pending', 'failed') DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Agents table (ATM machines)
CREATE TABLE IF NOT EXISTS agents (
  id INT PRIMARY KEY AUTO_INCREMENT,
  agent_name VARCHAR(255) NOT NULL,
  mobile_number VARCHAR(20) UNIQUE NOT NULL,
  location VARCHAR(255),
  balance DECIMAL(10, 2) DEFAULT 0.00,
  status ENUM('active', 'inactive') DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better performance
CREATE INDEX idx_user_mobile ON users(mobile_number);
CREATE INDEX idx_transaction_user ON transactions(user_id);
CREATE INDEX idx_addmoney_user ON add_money(user_id);
CREATE INDEX idx_cashout_user ON cashout(user_id);
```

#### Step 5: Paste Schema into Query Editor
1. In Railway's query editor, paste the entire schema above
2. You should see all the SQL statements

#### Step 6: Execute the Query
1. Look for **"Execute"** or **"Run"** button (usually top right of query editor)
2. Click it
3. Wait for it to complete

#### Step 7: Verify Success
You should see:
- ✅ "Query executed successfully"
- Or ✅ "0 rows affected" (for CREATE statements)

---

### Step-by-Step with Screenshots

#### **Before clicking Query:**
```
Railway Dashboard
├── Your Project
│   ├── payoo-backend (service)
│   └── MySQL (database service) ← Click this
│       └── Click "Data" tab
│           └── Click "Query" button
```

#### **Query Editor Screen:**
```
┌─────────────────────────────────────┐
│ Query Editor                [Execute] │
├─────────────────────────────────────┤
│ Paste your SQL here                 │
│                                     │
│ CREATE TABLE users (                │
│   id INT PRIMARY KEY AUTO_INCREMENT │
│   ...                               │
│ )                                   │
└─────────────────────────────────────┘
```

---

## Method 2: Using MySQL Client Tool (Alternative)

If Railway's editor doesn't work, use your own MySQL client:

### Using MySQL Command Line:

1. **Get Connection String**
   - In Railway, click MySQL service
   - Go to "Variables"
   - Find `MYSQL_URL` and copy it
   - Example: `mysql://root:password@host:port/railway`

2. **Use MySQL Client**
   ```bash
   # Connect to database
   mysql -h host -u root -p < backend/schema.sql
   
   # Or interactively:
   mysql -h host -u root -p
   # Then paste schema and run
   ```

### Using TablePlus (GUI):

1. Download [TablePlus](https://tableplus.com) (free)
2. Create new connection → MySQL
3. Enter Railway database details
4. Tools → Run Query
5. Paste schema and execute

### Using DBeaver (GUI):

1. Download [DBeaver](https://dbeaver.io) (free)
2. New Database Connection → MySQL
3. Enter Railway database details
4. Open SQL Editor
5. Paste schema
6. Execute

---

## ✅ How to Verify Schema Was Imported

### Method 1: Using Railway Data Tab

1. Go to MySQL service → "Data" tab
2. You should see tables listed:
   - ✅ `users`
   - ✅ `transactions`
   - ✅ `add_money`
   - ✅ `cashout`
   - ✅ `agents`

3. Click on each table to verify structure

### Method 2: Run Verification Query

In Railway Query Editor, run:

```sql
SHOW TABLES;
```

You should see:
```
+------------------+
| Tables_in_railway|
+------------------+
| add_money        |
| agents           |
| cashout          |
| transactions     |
| users            |
+------------------+
```

### Method 3: Check Table Structure

```sql
DESCRIBE users;
```

Should show columns: `id`, `mobile_number`, `pin`, `name`, `balance`, `status`, `created_at`, `updated_at`

---

## 🐛 Troubleshooting

### "Access denied" Error
- Check MySQL username/password
- Verify you're using the correct Railway database connection string
- Try copying MYSQL_URL directly instead of using service reference

### "Syntax error" in Query
- Check for special characters in the pasted SQL
- Make sure you copied the entire schema (all statements)
- Try copying smaller sections at a time

### "Table already exists"
- The schema was already imported!
- You can safely ignore or delete tables first:
  ```sql
  DROP TABLE IF EXISTS cashout;
  DROP TABLE IF EXISTS add_money;
  DROP TABLE IF EXISTS transactions;
  DROP TABLE IF EXISTS users;
  DROP TABLE IF EXISTS agents;
  ```
- Then run schema again

### "Cannot execute query"
- Make sure database name is correct (usually `railway`)
- Check if Railway MySQL service is actually running
- Wait a moment, Railway sometimes needs a moment to initialize

### Query Editor not appearing
1. Refresh the page (F5)
2. Go back to MySQL service
3. Click "Data" tab again
4. Click query button

---

## Quick Verification Test

After importing, test with a simple query:

```sql
-- Insert test user
INSERT INTO users (mobile_number, pin, name, balance) 
VALUES ('01700000000', 'hashed_pin_here', 'Test User', 1000);

-- Verify
SELECT * FROM users;
```

You should see your test user in the results!

---

## 🎯 Next Steps After Schema Import

1. ✅ Schema imported? Good!
2. Configure backend service variables in Railway
3. Deploy backend
4. Test with Postman or the app
5. Register real users

---

## Common Issues & Solutions

| Problem | Solution |
|---------|----------|
| Query editor won't appear | Refresh page, try different browser |
| "Syntax error near ..." | Check for special characters, paste smaller chunks |
| Tables not showing | Click refresh, wait 5 seconds, check again |
| Connection refused | Wait for MySQL service to fully initialize |
| No results after import | Make sure you clicked Execute/Run button |

---

## 📝 Tips

- 💡 You can run queries multiple times - they're safe (CREATE IF NOT EXISTS)
- 💡 Each table should have auto-incrementing ID - verify with DESCRIBE
- 💡 Keep this guide handy for later schema updates
- 💡 Test connections before asking for help

Good luck! 🚀
