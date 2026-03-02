# How to Get Database Connection String

## 🎯 For Supabase (PostgreSQL) - RECOMMENDED

### Step-by-Step:

1. **Login to Supabase**
   - Go to [app.supabase.com](https://app.supabase.com)
   - Click on your project (`payoo-db`)

2. **Navigate to Database Settings**
   - Click the ⚙️ **Settings** icon in the left sidebar (at the bottom)
   - Click **Database** from the settings menu

3. **Find Connection String**
   - Scroll down to the **"Connection string"** section
   - You'll see different options (tabs):
     - **Prisma**
     - **JDBC**
     - **URI** ← **SELECT THIS ONE**
     - **Session pooler**

4. **Copy the URI Connection String**
   ```
   postgresql://postgres.[PROJECT-REF]:[YOUR-PASSWORD]@aws-0-us-west-1.pooler.supabase.com:6543/postgres
   ```
   
5. **Replace the Password**
   - The string shows `[YOUR-PASSWORD]`
   - Replace it with the database password you created when setting up the project
   - **Example:**
     ```
     Before: postgresql://postgres.abc123:[YOUR-PASSWORD]@aws.supabase.com:5432/postgres
     After:  postgresql://postgres.abc123:MyP@ssw0rd123@aws.supabase.com:5432/postgres
     ```

6. **Copy Complete String**
   - Copy the entire modified string
   - This is what you'll use as `DATABASE_URL` in Render

### 💡 Can't Find Your Password?
If you forgot your database password:
1. Go to Settings → Database
2. Scroll to "Reset database password"
3. Enter a new password
4. Click "Reset password"
5. Use this new password in your connection string

---

## 🎯 For Railway (MySQL or PostgreSQL)

### Method 1: Using Railway Variable Reference (RECOMMENDED) ⭐

Railway has a special feature to reference variables between services:

1. **In Railway Dashboard**
   - You should have TWO services:
     - Your backend service (from GitHub)
     - MySQL database service

2. **Find Your Database Service Name**
   - Look at the MySQL service card
   - The name is at the top (default: `MySQL`)
   - You can rename it by clicking on the name

3. **In Your Backend Service**
   - Click on your backend service
   - Go to **"Variables"** tab
   - Add new variable:
     ```
     Key: DATABASE_URL
     Value: ${{ MySQL.MYSQL_URL }}
     ```
   - Replace `MySQL` with your actual service name if different

4. **That's it!**
   - Railway automatically uses the MySQL connection string
   - No need to copy anything manually
   - Updates automatically if database credentials change

### Method 2: Copy the Actual Connection String

If the `${{ }}` syntax doesn't work for some reason:

### Method 2: Copy the Actual Connection String

If the `${{ }}` syntax doesn't work for some reason:

1. **Login to Railway**
   - Go to [railway.app](https://railway.app)
   - Open your project

2. **Click on Your Database**
   - You'll see your database service (MySQL or PostgreSQL icon)
   - Click on it

3. **Go to Variables Tab**
   - Click the **"Variables"** tab at the top
   - Look for section called **"Available Variables"**
   - Find `MYSQL_URL` (for MySQL) or `DATABASE_URL` (for PostgreSQL)

4. **Reveal and Copy Connection String**
   - Click the 👁️ (eye) icon to reveal the value
   - Click the **📋 Copy** button next to it
   
   **MySQL Example:**
   ```
   mysql://root:password123@containers-us-west-123.railway.app:5432/railway
   ```
   
   **PostgreSQL Example:**
   ```
   postgresql://postgres:password123@containers-us-west-123.railway.app:5432/railway
   ```

5. **Use This String**
   - Paste it directly as `DATABASE_URL` in your backend service variables
   - No modifications needed!

---

## 🎯 For Clever Cloud (MySQL)

### Step-by-Step:

1. **Login to Clever Cloud**
   - Go to [console.clever-cloud.com](https://console.clever-cloud.com)
   - Open your MySQL add-on

2. **View Connection Information**
   - Click on your MySQL add-on
   - Click **"Service information"** or **"Overview"** tab

3. **Find Connection Details**
   You'll see individual fields:
   ```
   Host: mysql-xxx.services.clever-cloud.com
   Port: 3306
   Database: bxxxxxx
   User: uxxxxxx
   Password: xxxxxxxxx
   ```

4. **Build Connection String**
   Format:
   ```
   mysql://USER:PASSWORD@HOST:PORT/DATABASE
   ```
   
   **Example:**
   ```
   Host: mysql-abc.services.clever-cloud.com
   Port: 3306
   Database: b12345
   User: u67890
   Password: MySecret123
   
   Connection String:
   mysql://u67890:MySecret123@mysql-abc.services.clever-cloud.com:3306/b12345
   ```

5. **Alternative: Pre-built Connection String**
   - Some Clever Cloud interfaces show a ready-made connection string
   - Look for "Connection URI" or "JDBC URL"
   - Remove `jdbc:` prefix if present

---

## 🎯 For Render PostgreSQL (if using Render for database too)

### Step-by-Step:

1. **In Render Dashboard**
   - Go to your PostgreSQL database (not the web service)
   
2. **Find Connection Strings**
   - You'll see section called **"Connections"**
   - Two options available:
     - **External Database URL** (for connecting from outside Render)
     - **Internal Database URL** (faster, for services within Render)

3. **Copy Internal Database URL**
   - Since your backend is also on Render, use **Internal Database URL**
   ```
   postgresql://payoo_db_user:xxxx@dpg-xxxx-a/payoo_db
   ```

4. **Use This String**
   - Copy the entire string
   - Use as `DATABASE_URL` in your Render web service

---

## ✅ Quick Verification

After getting your connection string, verify it has these parts:

### PostgreSQL Format:
```
postgresql://USERNAME:PASSWORD@HOST:PORT/DATABASE
    ↓          ↓        ↓       ↓     ↓      ↓
  protocol    user   password  host  port database
```

### MySQL Format:
```
mysql://USERNAME:PASSWORD@HOST:PORT/DATABASE
  ↓        ↓        ↓       ↓     ↓      ↓
protocol  user   password  host  port database
```

### Common Issues:

❌ **Missing password** - `[YOUR-PASSWORD]` still in string → Replace it!
❌ **Missing protocol** - String doesn't start with `postgresql://` or `mysql://` → Add it!
❌ **Spaces in password** - URL encode special characters or use a simpler password
❌ **Wrong port** - PostgreSQL usually `5432`, MySQL usually `3306`

---

## 🔒 Security Note

**Never share your connection string publicly!**
- It contains your database password
- Keep it in environment variables only
- Don't commit it to GitHub
- Only paste it in Render's environment variables (it's secure there)

---

## 📝 Where to Use This Connection String

1. **In Render** (for your backend):
   - Go to your Web Service
   - Click "Environment" tab
   - Add new variable:
     - **Key:** `DATABASE_URL`
     - **Value:** [paste your connection string]
   - Click "Save"
   - Render will auto-restart your service

2. **For Local Testing** (optional):
   - Add to `backend/.env`:
     ```
     DATABASE_URL=postgresql://your-connection-string-here
     ```
   - Don't commit this file!

---

## 🆘 Still Stuck?

### Can't find connection string in Supabase?
→ Settings (⚙️) → Database → Scroll to "Connection string" → Select "URI" tab

### Railway not showing DATABASE_URL?
→ Click your database → "Connect" tab → Look for "DATABASE_PRIVATE_URL"

### Clever Cloud confusing?
→ Look for these individual values: Host, Port, Database, User, Password → Build string manually

### Connection string not working?
→ Check if you replaced `[YOUR-PASSWORD]` with actual password
→ Ensure no extra spaces at start or end
→ Try the connection string in a database client first (like TablePlus or DBeaver)

---

**Need help?** Check `DEPLOYMENT_GUIDE.md` for more troubleshooting!
