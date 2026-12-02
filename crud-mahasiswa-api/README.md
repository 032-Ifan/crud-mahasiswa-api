# CRUD Data Mahasiswa - REST API

Aplikasi CRUD data mahasiswa menggunakan Node.js, Express.js, MySQL, dan HTML/CSS/JavaScript. Frontend berkomunikasi dengan backend melalui REST API.

## Fitur
- Menampilkan seluruh mahasiswa (GET)
- Melihat detail mahasiswa (GET by ID)
- Menambahkan mahasiswa (POST)
- Mengubah data mahasiswa (PUT)
- Menghapus mahasiswa (DELETE)
- Validasi input dan penanganan NIM/email duplikat

## Persyaratan
- Node.js dan npm
- XAMPP (MySQL/MariaDB)
- Browser modern

## Cara menjalankan
1. Jalankan Apache (opsional) dan MySQL melalui XAMPP.
2. Buka phpMyAdmin, lalu import file `database/mahasiswa.sql`.
3. Masuk ke folder `backend` melalui terminal:
   ```bash
   cd backend
   npm install
   ```
4. Salin `.env.example` menjadi `.env`. Sesuaikan `DB_USER`, `DB_PASSWORD`, dan `DB_NAME` bila konfigurasi MySQL berbeda.
5. Jalankan server:
   ```bash
   npm start
   ```
6. Buka `http://localhost:3000` pada browser.

## Endpoint API
Base URL: `http://localhost:3000/api/mahasiswa`

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/api/mahasiswa` | Mengambil semua data |
| GET | `/api/mahasiswa/:id` | Mengambil detail berdasarkan ID |
| POST | `/api/mahasiswa` | Menambahkan data |
| PUT | `/api/mahasiswa/:id` | Memperbarui data |
| DELETE | `/api/mahasiswa/:id` | Menghapus data |

Contoh body JSON untuk POST dan PUT:
```json
{
  "nim": "2024004",
  "nama": "Dewi Anggraini",
  "jurusan": "Informatika",
  "email": "dewi@example.com"
}
```

## Struktur folder
```text
crud-mahasiswa-api/
├── backend/
│   ├── config/database.js
│   ├── routes/mahasiswa.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── database/mahasiswa.sql
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
└── README.md
```

## Catatan
File `.env` tidak disertakan ke GitHub agar kredensial database lokal tidak terpublikasi. Gunakan `.env.example` sebagai template konfigurasi.
