// Mengimpor layanan bisnis soal dan ranking dari Business Layer
const questionService = require('../../../business/services/questionService');

// Membuat handler HTTP GET untuk mengambil 10 soal acak berdasarkan level
async function getQuestionsByLevel(req, res) {
  // Memulai blok try untuk mengambil daftar soal
  try {
    // Memanggil service untuk mengambil soal dan mengacak kartunya
    const questions = await questionService.getRandomizedQuestions(req.params.level);
    // Mengirim array soal dalam format JSON ke frontend
    res.status(200).json(questions);
  // Menangkap error jika gagal mengambil data soal
  } catch (err) {
    // Mengirim pesan error ke frontend
    res.status(500).json({ message: err.message });
  // Menutup blok try-catch
  }
// Menutup fungsi getQuestionsByLevel
}

// Membuat handler HTTP POST untuk memeriksa kebenaran susunan kartu Pola A
async function checkAnswer(req, res) {
  // Memulai blok try untuk memvalidasi jawaban siswa
  try {
    // Mengambil questionId dan selectedIds dari body permintaan
    const { questionId, selectedIds } = req.body;
    // Memanggil service pencocokan kombinasi jawaban Pola A
    const result = await questionService.validateAnswerPolaA(questionId, selectedIds);
    // Mengirim hasil evaluasi (isCorrect: true/false) ke frontend
    res.status(200).json(result);
  // Menangkap error jika soal tidak ditemukan atau server bermasalah
  } catch (err) {
    // Mengirim pesan error ke frontend
    res.status(err.statusCode || 500).json({ message: err.message });
  // Menutup blok try-catch
  }
// Menutup fungsi checkAnswer
}

// Membuat handler HTTP POST untuk menambahkan soal baru dari halaman Admin Guru
async function addQuestion(req, res) {
  // Memulai blok try untuk menyimpan soal baru
  try {
    // Memanggil service penyimpanan soal baru ke MySQL
    const result = await questionService.addNewQuestion(req.body);
    // Mengirim konfirmasi berhasil beserta ID soal baru
    res.status(201).json({ message: 'Soal berhasil ditambahkan', ...result });
  // Menangkap error jika proses simpan gagal
  } catch (err) {
    // Mengirim pesan error ke frontend
    res.status(500).json({ message: err.message });
  // Menutup blok try-catch
  }
// Menutup fungsi addQuestion
}

// Membuat handler HTTP POST untuk menambah skor murid saat menjawab benar
async function saveStudentScore(req, res) {
  try {
    await questionService.recordStudentScore(req.body);
    res.status(200).json({ message: 'Skor murid tersimpan' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

// Membuat handler HTTP GET untuk mengambil daftar ranking murid
async function getRankings(req, res) {
  // Memulai blok try untuk mengambil data peringkat murid
  try {
    // Memanggil service pengambilan data ranking berdasarkan filter level
    const rankings = await questionService.getRankings(req.query.level);
    // Mengirim daftar ranking murid dalam format JSON
    res.status(200).json(rankings);
  // Menangkap error jika gagal mengambil data ranking
  } catch (err) {
    // Mengirim pesan error ke frontend
    res.status(500).json({ message: err.message });
  // Menutup blok try-catch
  }
// Menutup fungsi getRankings
}

// Mengekspor seluruh handler controller soal dan ranking
module.exports = {
  // Mengekspor handler pengambilan soal per level
  getQuestionsByLevel,
  // Mengekspor handler pengecekan jawaban Pola A
  checkAnswer,
  // Mengekspor handler penambahan soal baru guru
  addQuestion,
  // Mengekspor handler penyimpanan skor murid
  saveStudentScore,
  // Mengekspor handler pengambilan data ranking murid
  getRankings
// Menutup ekspor modul questionController
};