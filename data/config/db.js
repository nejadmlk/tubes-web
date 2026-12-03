// Mengimpor modul path bawaan Node.js untuk membaca lokasi file .env
const path = require('path');
// Mengimpor driver mysql2 berbasis Promise untuk koneksi database
const mysql = require('mysql2/promise');
// Memuat variabel konfigurasi dari file .env di folder utama proyek
require('dotenv').config({ path: path.resolve(__dirname, '../../.env') });

// Membuat connection pool agar koneksi ke MySQL stabil dan cepat
const pool = mysql.createPool({
  // Mengambil alamat host server MySQL dari file .env
  host: process.env.DB_HOST,
  // Mengambil username database MySQL dari file .env
  user: process.env.DB_USER,
  // Mengambil password database MySQL dari file .env
  password: process.env.DB_PASS,
  // Mengambil nama database (monsakun_db) dari file .env
  database: process.env.DB_NAME,
  // Mengambil port MySQL dari .env atau menggunakan default 3306
  port: Number(process.env.DB_PORT) || 3306
// Menutup konfigurasi pool koneksi MySQL
});

// Mengekspor objek pool agar dapat digunakan oleh folder repositories
module.exports = pool;