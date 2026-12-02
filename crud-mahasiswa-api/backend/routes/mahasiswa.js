const express = require('express');
const router = express.Router();
const db = require('../config/database');

// GET /api/mahasiswa - mengambil semua data
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM mahasiswa ORDER BY id DESC');
    res.json({ success: true, message: 'Data mahasiswa berhasil diambil', data: rows });
  } catch (error) { res.status(500).json({ success: false, message: 'Gagal mengambil data', error: error.message }); }
});

// GET /api/mahasiswa/:id - mengambil satu data
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM mahasiswa WHERE id = ?', [req.params.id]);
    if (!rows.length) return res.status(404).json({ success: false, message: 'Mahasiswa tidak ditemukan' });
    res.json({ success: true, data: rows[0] });
  } catch (error) { res.status(500).json({ success: false, message: 'Gagal mengambil data', error: error.message }); }
});

// POST /api/mahasiswa - menambahkan data
router.post('/', async (req, res) => {
  const { nim, nama, jurusan, email } = req.body;
  if (![nim, nama, jurusan, email].every(v => typeof v === 'string' && v.trim()))
    return res.status(400).json({ success: false, message: 'NIM, nama, jurusan, dan email wajib diisi' });
  try {
    const [result] = await db.query('INSERT INTO mahasiswa (nim, nama, jurusan, email) VALUES (?, ?, ?, ?)', [nim.trim(), nama.trim(), jurusan.trim(), email.trim()]);
    const [rows] = await db.query('SELECT * FROM mahasiswa WHERE id = ?', [result.insertId]);
    res.status(201).json({ success: true, message: 'Mahasiswa berhasil ditambahkan', data: rows[0] });
  } catch (error) {
    const duplicate = error.code === 'ER_DUP_ENTRY';
    res.status(duplicate ? 409 : 500).json({ success: false, message: duplicate ? 'NIM atau email sudah terdaftar' : 'Gagal menambahkan data', error: error.message });
  }
});

// PUT /api/mahasiswa/:id - memperbarui data
router.put('/:id', async (req, res) => {
  const { nim, nama, jurusan, email } = req.body;
  if (![nim, nama, jurusan, email].every(v => typeof v === 'string' && v.trim()))
    return res.status(400).json({ success: false, message: 'NIM, nama, jurusan, dan email wajib diisi' });
  try {
    const [result] = await db.query('UPDATE mahasiswa SET nim=?, nama=?, jurusan=?, email=? WHERE id=?', [nim.trim(), nama.trim(), jurusan.trim(), email.trim(), req.params.id]);
    if (!result.affectedRows) return res.status(404).json({ success: false, message: 'Mahasiswa tidak ditemukan' });
    const [rows] = await db.query('SELECT * FROM mahasiswa WHERE id = ?', [req.params.id]);
    res.json({ success: true, message: 'Data mahasiswa berhasil diperbarui', data: rows[0] });
  } catch (error) {
    const duplicate = error.code === 'ER_DUP_ENTRY';
    res.status(duplicate ? 409 : 500).json({ success: false, message: duplicate ? 'NIM atau email sudah digunakan mahasiswa lain' : 'Gagal memperbarui data', error: error.message });
  }
});

// DELETE /api/mahasiswa/:id - menghapus data
router.delete('/:id', async (req, res) => {
  try {
    const [result] = await db.query('DELETE FROM mahasiswa WHERE id = ?', [req.params.id]);
    if (!result.affectedRows) return res.status(404).json({ success: false, message: 'Mahasiswa tidak ditemukan' });
    res.json({ success: true, message: 'Mahasiswa berhasil dihapus' });
  } catch (error) { res.status(500).json({ success: false, message: 'Gagal menghapus data', error: error.message }); }
});
module.exports = router;
