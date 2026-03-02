# Payoo Payment App - Complete Setup Guide

## Project Structure
```
payoo-code/
├── index.html           (Login page)
├── home.html            (Dashboard)
├── tailwind.config.js   (Tailwind config)
├── assets/              (Images and logos)
├── script/
│   ├── login.js         (Login logic - now with API integration)
│   ├── addMoney.js      (Add money logic - now with API integration)
│   ├── cashout.js       (Cashout logic - now with API integration)
│   └── machine.js       (Common utilities and initialization)
└── backend/             (NEW - Node.js/Express backend)
    ├── server.js        (Main server file)
    ├── db.js            (MySQL connection)
    ├── package.json     (Dependencies)
    ├── .env             (Environment variables)
    ├── schema.sql       (Database schema)
    ├── README.md        (Backend setup)
    └── routes/
        ├── auth.js      (Login/Register endpoints)
        └── transactions.js (Add Money/Cashout endpoints)
```

## Complete Setup Instructions

### Part 1: Database Setup (MySQL)

1. **Install MySQL Server** (if not already installed)
   - Download from: https://www.mysql.com/downloads/mysql/
   - Or use: `choco install mysql` (on Windows with Chocolatey)

2. **Create Database and Tables**
   ```bash
   # Open MySQL command line
   mysql -u root -p
   
   # Then paste contents of backend/schema.sql
   # Or import directly:
   mysql -u root -p < backend/schema.sql
   ```

3. **Verify Tables Created**
   ```sql
   USE payoo_db;
   SHOW TABLES;
   ```

### Part 2: Backend Setup (Node.js)

1. **Install Node.js** (if not already installed)
   - Download from: https://nodejs.org/
   - Or use: `choco install nodejs` (on Windows)

2. **Install Dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Configure Environment Variables**
   Edit `backend/.env`:
   ```env
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_mysql_password
   DB_NAME=payoo_db
   DB_PORT=3306
   PORT=5000
   ```

4. **Start Backend Server**
   ```bash
   # Development (with auto-reload)
   npm run dev
   
   # OR Production
   npm start
   ```
   
   You should see: `Server running on port 5000`

### Part 3: Frontend Setup

1. **No additional setup needed** - The frontend HTML/CSS/JS files are ready to use
2. **Open Frontend** - Open `index.html` in your browser or use a local server

## Testing the Application

### Test Login
1. First, register a new user via backend or MySQL
   ```sql
   INSERT INTO users (mobile_number, pin, name, balance) 
   VALUES ('01700000000', '$2a$10$...', 'Test User', 0);
   ```

2. Or use Postman to register:
   - URL: `POST http://localhost:5000/api/auth/register`
   - Body:
   ```json
   {
     "mobile_number": "01700000000",
     "pin": "1234",
     "name": "Test User"
   }
   ```

3. Login with those credentials through the web app

### Test Add Money & Cashout
- After login, try Add Money feature (amount will be added to balance)
- Try Cashout feature (amount will be deducted from balance)
- Balances are stored in MySQL database

## API Endpoints Reference

| Method | Endpoint | Body | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | `{mobile_number, pin, name}` | Register new user |
| POST | `/api/auth/login` | `{mobile_number, pin}` | Login user |
| GET | `/api/auth/user/:userId` | - | Get user info |
| POST | `/api/transactions/add-money` | `{userId, amount}` | Add money to account |
| POST | `/api/transactions/cashout` | `{userId, amount}` | Withdraw money |
| GET | `/api/transactions/history/:userId` | - | Get transaction history |

## Troubleshooting

### Error: "Cannot find module 'mysql2'"
```bash
cd backend
npm install
npm install mysql2
```

### Error: "Connection refused" when starting server
- Check if MySQL is running
- Verify `.env` database credentials
- Make sure DB_HOST, DB_USER, DB_PASSWORD are correct

### Error: "Database doesn't exist"
```bash
# Create the database
mysql -u root -p < backend/schema.sql
```

### Port already in use
```bash
# Change PORT in .env file from 5000 to another port (e.g., 5001)
# Or kill the process:
lsof -ti :5000 | xargs kill -9  # macOS/Linux
netstat -ano | findstr :5000     # Windows
```

### CORS Error in Frontend
- Make sure backend is running on `http://localhost:5000`
- Check API_URL in login.js, addMoney.js, and cashout.js
- Ensure backend has CORS enabled (it does by default)

## Features Implemented

✅ User Authentication (Login/Register with PIN)
✅ MySQL Database Storage
✅ Add Money Functionality
✅ Cashout Functionality  
✅ Transaction History
✅ Balance Management
✅ Secure PIN Hashing with bcryptjs
✅ Session Management via localStorage
✅ CORS Enabled API

## Next Steps / Optional Enhancements

- [ ] Add JWT token-based authentication
- [ ] Implement transaction fees/commissions
- [ ] Add agent/ATM management
- [ ] Money transfer between users
- [ ] Transaction history UI
- [ ] Email/SMS notifications
- [ ] Admin dashboard
- [ ] Mobile app version (React Native)

## Support

If you encounter any issues:
1. Check console errors (F12 in browser)
2. Check backend terminal for server logs
3. Verify MySQL is running: `mysql -u root -p`
4. Ensure all environment variables are set correctly

Good luck with your Payoo app! 🚀
