require('dotenv').config();

// Support both MySQL and PostgreSQL based on connection string
let pool;
let isPostgreSQL = false;

if (process.env.DATABASE_URL) {
  const dbUrl = process.env.DATABASE_URL;
  
  // Check if it's PostgreSQL or MySQL
  if (dbUrl.startsWith('postgresql://') || dbUrl.startsWith('postgres://')) {
    // PostgreSQL (Supabase, Render PostgreSQL, etc.)
    isPostgreSQL = true;
    const { Pool } = require('pg');
    
    pool = new Pool({
      connectionString: dbUrl,
      ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false
    });
    console.log('✅ Connected using PostgreSQL (DATABASE_URL)');
    
  } else if (dbUrl.startsWith('mysql://')) {
    // MySQL (Railway, Clever Cloud, etc.)
    const mysql = require('mysql2/promise');
    const url = new URL(dbUrl);
    
    pool = mysql.createPool({
      host: url.hostname,
      user: url.username,
      password: url.password,
      database: url.pathname.slice(1),
      port: url.port || 3306,
      ssl: process.env.NODE_ENV === 'production' ? 'amazon' : false,
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0
    });
    console.log('✅ Connected using MySQL (DATABASE_URL)');
  }
  
} else {
  // For local development (MySQL by default)
  const mysql = require('mysql2/promise');
  
  pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT || 3306,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
  });
  console.log('✅ Connected using MySQL (Local Development)');
}

module.exports = pool;
