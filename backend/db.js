const mysql = require('mysql2/promise');
require('dotenv').config();

// Support both individual params and full connection string (for PlanetScale)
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
  console.log('Connected using DATABASE_URL (PlanetScale)');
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
  console.log('Connected using individual credentials (Local)');
}

module.exports = pool;
