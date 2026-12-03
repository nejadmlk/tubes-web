// Mengimpor framework Express untuk membuat router modular
const express = require('express');
// Mengimpor controller autentikasi dari folder controllers
const authController = require('../controllers/authController');

// Membuat instance router Express baru
const router = express.Router();
// Menghubungkan rute POST /login ke fungsi authController.login
router.post('/login', authController.login);

// Mengekspor router autentikasi agar dapat digunakan di server.js
module.exports = router;