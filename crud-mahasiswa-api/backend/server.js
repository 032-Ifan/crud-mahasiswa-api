require('dotenv').config();
const express = require('express');
const cors = require('cors');
const db = require('./config/database');
const mahasiswaRoutes = require('./routes/mahasiswa');
const app = express();
const PORT = process.env.PORT || 3000;
app.use(cors());
app.use(express.json());
app.use(express.static('../frontend'));
app.get('/api', (req, res) => res.json({ success: true, message: 'REST API CRUD Mahasiswa aktif' }));
app.use('/api/mahasiswa', mahasiswaRoutes);
app.use((req, res) => res.status(404).json({ success: false, message: 'Endpoint tidak ditemukan' }));
(async () => {
  try {
    await db.query('SELECT 1');
    console.log('Database MySQL terhubung.');
  } catch (err) {
    console.error('Koneksi database gagal:', err.message);
    console.error('Pastikan MySQL aktif dan database db_mahasiswa sudah diimpor.');
  }
  app.listen(PORT, () => console.log(`Server berjalan di http://localhost:${PORT}`));
})();
