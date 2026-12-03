// Mengimpor modul akses database dari Data Layer
const questionRepository = require('../../data/repositories/questionRepository');

// Membuat fungsi layanan untuk memproses login pengguna
async function loginUser({ name, password, role }) {
  // Mengecek apakah nama atau password kosong
  if (!name || !password) {
    // Membuat objek error validasi input kosong
    const error = new Error('Nama dan password wajib diisi!');
    // Menetapkan kode status HTTP 400 (Bad Request)
    error.statusCode = 400;
    // Melempar error ke Controller
    throw error;
  // Menutup blok validasi input kosong
  }

  // Mengecek kecocokan password khusus untuk peran guru
  if (role === 'teacher' && password !== 'admin123') {
    // Membuat objek error autentikasi gagal
    const error = new Error('Password salah!');
    // Menetapkan kode status HTTP 401 (Unauthorized)
    error.statusCode = 401;
    // Melempar error ke Controller
    throw error;
  // Menutup blok validasi password guru
  }

  // Menghapus spasi berlebih di awal dan akhir nama
  const cleanName = name.trim();

  // Mengecek apakah pengguna login sebagai guru
  if (role === 'teacher') {
    // Menyimpan nama guru ke dalam database
    await questionRepository.saveTeacherName(cleanName);
  // Cabang jika pengguna login sebagai murid
  } else {
    // Mencatat data awal murid pada tabel ranking
    await questionRepository.initStudentRanking(cleanName);
  // Menutup percabangan peran pengguna
  }

  // Mengembalikan objek data pengguna yang berhasil login
  return { name: cleanName, role };
// Menutup fungsi loginUser
}

// Mengekspor fungsi loginUser agar dapat digunakan Controller
module.exports = { loginUser };