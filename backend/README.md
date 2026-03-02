# Payoo Backend Setup Guide

## Prerequisites
- Node.js (v14 or higher)
- MySQL Server
- npm or yarn

## Installation & Setup

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Setup MySQL Database

#### Option A: Using MySQL Command Line
```bash
mysql -u root -p
```

Then paste the contents of `backend/schema.sql`:
```sql
CREATE DATABASE IF NOT EXISTS payoo_db;
USE payoo_db;
-- ... (rest of schema.sql)
```

#### Option B: Import SQL File Directly
```bash
mysql -u root -p < backend/schema.sql
```

### 3. Configure Environment Variables

Edit `backend/.env` and update with your MySQL credentials:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=payoo_db
DB_PORT=3306
PORT=5000
```

### 4. Start the Server

**Development mode (with auto-reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

The server will run on `http://localhost:5000`

## API Endpoints

### Authentication
- **POST** `/api/auth/login` - Login user
  - Body: `{ mobile_number, pin }`
  
- **POST** `/api/auth/register` - Register new user
  - Body: `{ mobile_number, pin, name }`
  
- **GET** `/api/auth/user/:userId` - Get user info

### Transactions
- **POST** `/api/transactions/add-money` - Add money to account
  - Body: `{ userId, amount }`
  
- **POST** `/api/transactions/cashout` - Withdraw money
  - Body: `{ userId, amount }`
  
- **GET** `/api/transactions/history/:userId` - Get transaction history

## Database Structure

### Tables
- **users** - User accounts
- **transactions** - All transactions
- **add_money** - Add money history
- **cashout** - Cashout history
- **agents** - ATM machines/agents

## Testing with Postman

1. Login: Send POST to `http://localhost:5000/api/auth/login`
2. Get userId from response
3. Use userId in transaction endpoints

## Troubleshooting

### MySQL Connection Error
- Check if MySQL is running
- Verify DB_HOST, DB_USER, DB_PASSWORD in .env
- Ensure database exists

### Port Already in Use
- Edit `PORT` in `.env` file
- Or kill the process: `lsof -ti :5000 | xargs kill -9`
