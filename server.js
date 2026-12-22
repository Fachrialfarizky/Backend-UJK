require('dotenv').config();
const app = require('./src/app');
const { testConnection } = require('./src/config/database');

const PORT = Number(process.env.PORT) || 5000;

async function startServer() {
  try {
    await testConnection();
  } catch (error) {
    console.warn(
      'Peringatan: Koneksi MySQL belum aktif saat startup ->',
      error.message
    );
  }

  app.listen(PORT, () => {
    console.log(`Server backend berjalan di http://localhost:${PORT}`);
  });
}

startServer();
