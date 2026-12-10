const mysql = require('mysql2/promise');
require('dotenv').config();

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'kasir_pintar',
  ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : undefined,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  enableKeepAlive: true,
  keepAliveInitialDelay: 0,
});

// Test koneksi & pastikan kolom payment_method tersedia pada tabel transactions
pool.getConnection()
  .then(async (conn) => {
    console.log('✅ MySQL connected successfully');
    try {
      const [cols] = await conn.query("SHOW COLUMNS FROM transactions LIKE 'payment_method'");
      if (cols.length === 0) {
        await conn.query(
          "ALTER TABLE transactions ADD COLUMN payment_method VARCHAR(30) NOT NULL DEFAULT 'tunai' AFTER change_amount"
        );
        console.log('✅ Added payment_method column to transactions table');
      }
    } catch (schemaErr) {
      console.warn('⚠️ Schema check skipped:', schemaErr.message);
    } finally {
      conn.release();
    }
  })
  .catch((err) => {
    console.error('❌ MySQL connection failed:', err.message);
  });

module.exports = pool;
