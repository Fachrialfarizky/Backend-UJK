# Backend Data Siswa (Express.js + MySQL)

Aplikasi Backend REST API untuk mengelola **Data Siswa** (Create, Read, Update, Delete) menggunakan **Express.js** dan **MySQL** untuk Tugas Praktik Demonstrasi (UJK BBPVP).

## Struktur Folder
```text
backend-fachri-ujk/
├── database/
│   └── databaseSQL.sql     # DDL, Stored Procedure, Function, Trigger, & Seed Data
├── src/
│   ├── config/
│   │   └── database.js     # Pool koneksi MySQL
│   ├── controllers/
│   │   └── SiswaController.js
│   ├── models/
│   │   └── SiswaModel.js
│   ├── routes/
│   │   └── siswaRoutes.js
│   └── app.js
├── .env.example
├── .gitignore
├── package.json
└── server.js
```

## Persiapan Database MySQL
1. Pastikan MySQL server sudah berjalan.
2. Jalankan file `database/databaseSQL.sql` pada MySQL (melalui MySQL CLI, phpMyAdmin, atau MySQL Workbench) untuk membuat database `db_sekolah`, tabel `siswa`, tabel `log_aktivitas_siswa`, stored procedure, function, trigger, serta data awal.

## Instalasi & Menjalankan Server
```bash
npm install
cp .env.example .env
# Sesuaikan DB_USER / DB_PASSWORD di file .env jika perlu
npm run dev
```
Server akan berjalan di `http://localhost:5000`.

## Daftar Endpoint API
| Method | Endpoint | Keterangan |
| :--- | :--- | :--- |
| `GET` | `/api/siswa` | Menampilkan seluruh data siswa (mendukung `?search=...`) |
| `GET` | `/api/siswa/:kode` | Menampilkan detail satu siswa berdasarkan `kode_siswa` |
| `POST` | `/api/siswa` | Menambahkan data siswa baru |
| `PUT` | `/api/siswa/:kode` | Memperbarui data siswa berdasarkan `kode_siswa` |
| `DELETE` | `/api/siswa/:kode` | Menghapus data siswa berdasarkan `kode_siswa` |

### Contoh Body JSON (`POST /api/siswa`)
```json
{
  "kode_siswa": "SIS004",
  "nama_siswa": "Dewi Lestari",
  "alamat_siswa": "Jl. Asia Afrika No. 88, Bandung",
  "tgl_siswa": "2006-03-19",
  "jurusan_siswa": "Rekayasa Perangkat Lunak"
}
```
