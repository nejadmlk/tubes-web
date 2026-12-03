// Mengimpor layanan autentikasi dari Business Layer
const authService = require('../../../business/services/authService');

// Membuat handler HTTP POST untuk proses login murid dan guru
async function login(req, res) {
  try {
    const user = await authService.loginUser(req.body);
    res.status(200).json({ message: 'Login berhasil', user });
  } catch (err) {
    res.status(err.statusCode || 500).json({ message: err.message });
  }
}

// Mengekspor handler login untuk dipakai di authRoutes
module.exports = {
  // Mengekspor fungsi controller login
  login
// Menutup ekspor modul authController
};