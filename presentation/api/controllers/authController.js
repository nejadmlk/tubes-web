// Mengimpor layanan autentikasi dari Business Layer
const authService = require('../../../business/services/authService');

// Membuat handler HTTP POST untuk proses login murid dan guru
async function login(req, res) {
  // Memulai blok try untuk memproses autentikasi pengguna
  try {
    // Memanggil service loginUser dengan data body permintaan
    const user = await authService.loginUser(req.body);
    // Mengirim respons sukses beserta data pengguna ke frontend
    res.status(200).json({ message: 'Login berhasil', user });
  // Menangkap error jika validasi atau login gagal
  } catch (err) {
    // Mengirim kode status dan pesan error ke frontend
    res.status(err.statusCode || 500).json({ message: err.message });
  // Menutup blok try-catch
  }
// Menutup fungsi handler login
}

// Mengekspor handler login untuk dipakai di authRoutes
module.exports = {
  // Mengekspor fungsi controller login
  login
// Menutup ekspor modul authController
};