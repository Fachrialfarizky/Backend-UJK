const express = require('express');
const cors = require('cors');
const siswaRoutes = require('./routes/siswaRoutes');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'API Data Siswa (Express.js + MySQL) berjalan dengan baik.',
    endpoints: {
      list: 'GET /api/siswa',
      detail: 'GET /api/siswa/:kode',
      create: 'POST /api/siswa',
      update: 'PUT /api/siswa/:kode',
      delete: 'DELETE /api/siswa/:kode',
    },
  });
});

app.use('/api/siswa', siswaRoutes);

// Middleware penanganan route tidak ditemukan (404)
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Endpoint ${req.method} ${req.originalUrl} tidak ditemukan.`,
  });
});

// Middleware penanganan error terpusat
app.use((err, req, res, next) => {
  console.error('Server Error:', err);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Terjadi kesalahan internal pada server.',
  });
});

module.exports = app;
