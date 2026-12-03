// Mengimpor framework Express untuk membuat router API
const express = require('express');
// Membuat instance router Express
const router = express.Router();
// Mengimpor controller soal dan ranking
const questionController = require('../controllers/questionController');

// Mendefinisikan rute GET untuk mengambil soal acak berdasarkan level
router.get('/questions/:level', questionController.getQuestionsByLevel);
// Mendefinisikan rute POST untuk memeriksa jawaban siswa
router.post('/check-answer', questionController.checkAnswer);
// Mendefinisikan rute POST untuk menambah soal baru oleh guru
router.post('/questions', questionController.addQuestion);
// Mendefinisikan rute GET untuk mengambil daftar ranking murid
router.get('/rankings', questionController.getRankings);
// Mendefinisikan rute POST untuk menyimpan penambahan skor murid
router.post('/rankings/score', questionController.saveStudentScore);

// Mengekspor router agar dapat digunakan di server.js
module.exports = router;