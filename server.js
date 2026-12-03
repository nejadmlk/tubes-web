// Mengimpor framework Express untuk membangun server HTTP
const express = require('express');
// Mengimpor middleware CORS agar frontend di XAMPP dapat mengakses API
const cors = require('cors');
// Mengimpor rute autentikasi dari lapisan Presentation API
const authRoutes = require('./presentation/api/routes/authRoutes');
// Mengimpor rute soal dari lapisan Presentation API
const questionRoutes = require('./presentation/api/routes/questionRoutes');

// Membuat instance aplikasi server Express
const app = express();
// Mengaktifkan izin akses lintas domain (CORS) untuk semua endpoint
app.use(cors());
// Mengizinkan server membaca request body berformat JSON
app.use(express.json());

// Mendaftarkan seluruh rute login di bawah awalan URL /api
app.use('/api', authRoutes);
// Mendaftarkan seluruh rute soal di bawah awalan URL /api
app.use('/api', questionRoutes);

// Menentukan nomor port tempat server backend berjalan
const PORT = 5000;
// Menjalankan server agar mulai mendengarkan permintaan masuk
app.listen(PORT, () => {
  // Menampilkan pesan status server aktif di terminal
console.log(`Server 3-Layer berjalan di http://localhost:${PORT}`);
// Menutup blok pemanggilan app.listen
});