// Mengimpor objek koneksi database MySQL dari subfolder config
const pool = require('../config/db');

// Membuat fungsi query untuk mengambil seluruh soal acak berdasarkan level
async function findRandomByLevel(level) {
  // Menjalankan query SELECT semua soal sesuai level dengan urutan acak tanpa LIMIT
  const [rows] = await pool.query(
    // Query SQL pengambilan data soal tanpa pembatasan jumlah baris
    'SELECT id, level, prompt, cards FROM questions WHERE level = ? ORDER BY RAND()',
    // Parameter tingkat kesulitan level
    [level]
  // Menutup eksekusi pool.query
  );
  // Mengembalikan seluruh baris hasil query
  return rows;
// Menutup fungsi findRandomByLevel
}

// Membuat fungsi query untuk mengambil kunci kombinasi jawaban berdasarkan ID soal
async function findCombinationsById(questionId) {
  // Menjalankan query SELECT kolom valid_combinations berdasarkan ID soal
  const [rows] = await pool.query(
    // Query SQL pencarian kombinasi kunci jawaban soal
    'SELECT valid_combinations FROM questions WHERE id = ?',
    // Parameter ID soal yang dicari
    [questionId]
  // Menutup eksekusi pool.query
  );
  // Mengembalikan baris pertama jika soal ditemukan atau null jika tidak ada
  return rows.length > 0 ? rows[0] : null;
// Menutup fungsi findCombinationsById
}

// Membuat fungsi query untuk menyimpan soal baru ke dalam tabel questions
async function createQuestion({ level, prompt, cardsJson, combinationsJson }) {
  // Menjalankan query INSERT data soal baru ke tabel questions
  const [result] = await pool.query(
    // Query SQL penyisipan baris soal baru
    'INSERT INTO questions (level, prompt, cards, valid_combinations) VALUES (?, ?, ?, ?)',
    // Parameter level, teks soal, JSON kartu, dan JSON kunci jawaban
    [level, prompt, cardsJson, combinationsJson]
  // Menutup eksekusi pool.query
  );
  // Mengembalikan ID baris soal yang baru disimpan
  return result.insertId;
// Menutup fungsi createQuestion
}

// Menyimpan nama guru (menimpa jika nama sama agar tidak ada data ganda)
async function saveTeacherName(name) {
  // Menjalankan query INSERT atau UPDATE nama guru di tabel teachers
  await pool.query(
    // Query SQL simpan nama guru tanpa duplikasi
    'INSERT INTO teachers (name) VALUES (?) ON DUPLICATE KEY UPDATE name = VALUES(name)',
    // Parameter nama guru
    [name]
  // Menutup eksekusi pool.query
  );
// Menutup fungsi saveTeacherName
}

// Mencatat murid baru saat login tanpa mereset skor lama jika username sudah ada
async function initStudentRanking(name) {
  // Menjalankan query INSERT IGNORE agar data lama tidak tertimpa
  await pool.query(
    // Query SQL penyisipan data awal murid jika belum terdaftar
    `INSERT IGNORE INTO student_rankings (nama_murid, level, soal_benar, skor) VALUES (?, 1, 0, 0)`,
    // Parameter nama murid
    [name]
  // Menutup eksekusi pool.query
  );
// Menutup fungsi initStudentRanking
}

// Memperbarui data ranking (menambah soal benar +1 dan total skor +10) jika username sama
async function updateStudentScore({ namaMurid, level }) {
  // Menjalankan query INSERT atau UPDATE akumulasi skor dan soal benar murid
  await pool.query(
    // Query SQL penambahan skor +10 dan soal benar +1 saat username sudah ada
    `INSERT INTO student_rankings (nama_murid, level, soal_benar, skor)
      VALUES (?, ?, 1, 10)
      ON DUPLICATE KEY UPDATE
        level = VALUES(level),
        soal_benar = soal_benar + 1,
        skor = skor + 10,
        waktu_update = CURRENT_TIMESTAMP`,
    // Parameter nama murid dan level aktif
    [namaMurid, level]
  // Menutup eksekusi pool.query
  );
// Menutup fungsi updateStudentScore
}

// Mengambil seluruh daftar ranking murid diurutkan dari skor tertinggi
async function getAllRankings(level = null) {
  // Mengecek apakah filter level spesifik dipilih
  if (level) {
    // Menjalankan query SELECT ranking berdasarkan filter level tertentu
    const [rows] = await pool.query(
      // Query SQL pengambilan dan pengurutan ranking per level
      'SELECT id, nama_murid, level, soal_benar, skor, waktu_update FROM student_rankings WHERE level = ? ORDER BY skor DESC, soal_benar DESC, waktu_update ASC',
      // Parameter filter level
      [level]
    // Menutup eksekusi pool.query
    );
    // Mengembalikan hasil ranking per level
    return rows;
  // Menutup blok kondisi filter level
  }
  // Menjalankan query SELECT seluruh ranking dari semua level
  const [rows] = await pool.query(
    // Query SQL pengambilan dan pengurutan seluruh data ranking
    'SELECT id, nama_murid, level, soal_benar, skor, waktu_update FROM student_rankings ORDER BY skor DESC, soal_benar DESC, waktu_update ASC'
  // Menutup eksekusi pool.query
  );
  // Mengembalikan seluruh baris data ranking
  return rows;
// Menutup fungsi getAllRankings
}

// Mengekspor seluruh fungsi query repository
module.exports = {
  // Mengekspor fungsi pengambilan soal acak per level
  findRandomByLevel,
  // Mengekspor fungsi pencarian kombinasi jawaban soal
  findCombinationsById,
  // Mengekspor fungsi penyimpanan soal baru
  createQuestion,
  // Mengekspor fungsi penyimpanan nama guru
  saveTeacherName,
  // Mengekspor fungsi inisialisasi data ranking murid
  initStudentRanking,
  // Mengekspor fungsi pembaruan skor murid
  updateStudentScore,
  // Mengekspor fungsi pengambilan daftar ranking
  getAllRankings
// Menutup ekspor modul questionRepository
};