# Alternative Methods to Import Schema in Railway

## 🚂 If You Can't Find "Query" Button

Railway's interface may have changed. Here are all the ways to import your schema:

---

## Method 1: Use Railway's Built-In Query Tool (Alternative Location)

If you don't see "Query" button in the Data tab:

1. **Look for these buttons/options:**
   - Click on MySQL service card
   - Look at the top - you might see: **"Browser"**, **"Console"**, **"Metrics"**, etc.
   - Click **"Console"** or look for **"SQL"** tab
   - This opens an SQL editor

2. **Alternative:** Right-click on the MySQL service → Select **"Query"** or **"Open SQL"**

3. **If still not there:** The interface may have changed
   - Check Railway's documentation: [docs.railway.app](https://docs.railway.app)
   - Or use Method 2 below (MySQL Workbench)

---

## Method 2: Use MySQL Workbench (EASIEST ALTERNATIVE)

MySQL Workbench is a free tool to manage MySQL databases.

### Step 1: Download MySQL Workbench
- Go to [MySQL Workbench Download](https://www.mysql.com/products/workbench/)
- Click "Download"
- Choose your OS (Windows)
- Install it

### Step 2: Get Railway Database Connection Details

1. In Railway, click your MySQL service
2. Click **"Variables"** tab
3. You'll see:
   ```
   MYSQL_HOST=containers-us-west-xxx.railway.app
   MYSQL_PORT=5432
   MYSQL_USER=root
   MYSQL_PASSWORD=xxxxx
   MYSQL_DATABASE=railway
   ```
4. Or find `MYSQL_URL` and click 👁️ icon to reveal:
   ```
   mysql://root:password@host:port/database
   ```

### Step 3: Create Connection in MySQL Workbench

1. Open MySQL Workbench
2. Click **"+"** button next to "MySQL Connections"
3. **Connection Name:** `Railway-Payoo`
4. **Connection Method:** Standard (TCP/IP)
5. Fill in:
   ```
   Hostname: containers-us-west-xxx.railway.app
   Port: 5432
   Username: root
   Password: [your Railway password]
   ```
6. Click **"Test Connection"** (should show ✅)
7. Click **"OK"**

### Step 4: Execute Schema

1. Double-click your new connection to open it
2. Click **"File"** → **"Open SQL Script"**
3. Select `backend/schema.sql` from your project
4. Click **"Execute"** (lightning bolt icon)
5. Wait for completion - should see ✅ "Execution successful"

---

## Method 3: Use TablePlus (Free GUI - SIMPLEST)

TablePlus is easier than MySQL Workbench.

### Step 1: Download TablePlus
- Go to [tableplus.com](https://tableplus.com)
- Download for Windows
- Install

### Step 2: Create Connection

1. Open TablePlus
2. Click **"Create..."** → **"MySQL"**
3. Fill in details:
   ```
   Name: Railway-Payoo
   Host: containers-us-west-xxx.railway.app
   Port: 5432
   User: root
   Password: [Railway password]
   Database: railway
   ```
4. Click **"Test"** (should show ✅)
5. Click **"Save"**

### Step 3: Run Schema

1. Double-click your connection
2. At bottom, click **"SQL"** tab
3. Click **"File"** → **"Open..."**
4. Select `backend/schema.sql`
5. Press **Cmd+Enter** (or right-click → Execute)
6. Success! ✅

---

## Method 4: Use DBeaver (Free, Powered by Jetbrains)

### Step 1: Download DBeaver
- Go to [dbeaver.io](https://dbeaver.io)
- Download Community Edition for Windows
- Install

### Step 2: Create MySQL Connection

1. Open DBeaver
2. Click **"Database"** menu → **"New Database Connection"**
3. Select **"MySQL"**
4. Click **"Next"**
5. Fill in:
   ```
   Server Host: containers-us-west-xxx.railway.app
   Port: 5432
   Database: railway
   Username: root
   Password: [Railway password]
   ```
6. Click **"Test Connection"** ✅
7. Click **"Finish"**

### Step 3: Execute Schema

1. Right-click on your connection → **"SQL Editor"** → **"New SQL Editor"**
2. **File** → **"Open..."**
3. Select `backend/schema.sql`
4. Highlight all text (Ctrl+A)
5. Execute (orange arrow icon or Ctrl+Enter)
6. Done! ✅

---

## Method 5: Use Railway CLI (Terminal - Advanced)

If you're comfortable with terminal:

### Step 1: Install Railway CLI
```powershell
npm install -g @railway/cli
```

### Step 2: Login to Railway
```powershell
railway login
```

### Step 3: Execute Schema
```powershell
# Navigate to your project
cd c:\Users\User\Desktop\MFC\payoo-code

# Execute schema against Railway database
railway exec mysql < backend/schema.sql
```

### Step 4: Verify
```powershell
railway exec mysql -e "SHOW TABLES;"
```

---

## Method 6: Direct SQL File Upload (If Railway supports it)

1. In Railway, click MySQL service
2. Look for **"Files"** or **"Upload"** section
3. Upload `backend/schema.sql`
4. Click execute/run
5. Done!

---

## Which Method Should I Use?

| Method | Difficulty | Speed | Best For |
|--------|-----------|-------|----------|
| **Method 1 (Railway UI)** | Easy | Fast | If you find Query button |
| **Method 2 (MySQL Workbench)** | Medium | Medium | Professional use |
| **Method 3 (TablePlus)** | Easy | Fast | ⭐ Recommended - easiest |
| **Method 4 (DBeaver)** | Easy | Medium | Feature-rich alternative |
| **Method 5 (Railway CLI)** | Hard | Fast | Terminal lovers |
| **Method 6 (Upload)** | Easy | Very fast | If available |

**👉 I recommend: Method 3 (TablePlus)** - It's the simplest and fastest!

---

## Getting Railway Database Connection Details

Wherever you see `containers-us-west-xxx.railway.app`:

1. Go to Railway dashboard
2. Click your MySQL service
3. Click **"Variables"** tab
4. Look for:
   - `MYSQL_HOST` = your server address
   - `MYSQL_PORT` = usually 5432 or 3306
   - `MYSQL_USER` = usually `root`
   - `MYSQL_PASSWORD` = your password
   - `MYSQL_PRIVATE_URL` = full connection string

Copy these exact values when setting up your connection tool.

---

## ✅ After Schema Is Imported

Verify in any of these tools:

```sql
-- List all tables
SHOW TABLES;

-- Describe users table
DESCRIBE users;

-- Count tables
SELECT COUNT(*) FROM information_schema.tables WHERE table_schema = 'railway';
```

Should show:
- ✅ 5 tables (users, transactions, add_money, cashout, agents)
- ✅ Proper columns in each table
- ✅ Foreign keys set up correctly

---

## 🐛 Common Connection Errors

| Error | Fix |
|-------|-----|
| "Connection refused" | Wrong host/port - copy from Railway Variables |
| "Authentication failed" | Wrong password - check Railway MySQL password |
| "Unknown database" | Use database name "railway" (default) |
| "Port already in use" | Railway uses random ports - just use the given port |
| "SSL error" | Some tools need SSL disabled - uncheck "Require SSL" |

---

## Next Steps

1. ✅ Import schema using one of the methods above
2. ✅ Verify tables exist
3. ✅ Configure backend service in Railway (DATABASE_URL variable)
4. ✅ Deploy backend
5. ✅ Test the app

---

**Stuck?** Try TablePlus (Method 3) - it's the easiest! 🚀
