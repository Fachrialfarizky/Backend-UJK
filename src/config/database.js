const mysql = require('mysql2/promise');
require('dotenv').config();

/**
 * Konfigurasi koneksi pool MySQL menggunakan variabel lingkungan (.env).
 */
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'db_sekolah',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  dateStrings: true,
});

/**
 * Menguji koneksi awal ke server database MySQL.
 */
async function testConnection() {
  const connection = await pool.getConnection();
  try {
    await connection.ping();
    console.log('Koneksi ke database MySQL berhasil.');
  } finally {
    connection.release();
  }
}

module.exports = {
  pool,
  testConnection,
};
