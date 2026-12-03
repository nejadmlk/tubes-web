// Mengimpor objek koneksi database MySQL dari subfolder config
const pool = require('../config/db');

// Membuat fungsi query untuk mengambil sejumlah soal acak berdasarkan level
async function findRandomByLevel(level, limit = 10) {
  const [rows] = await pool.query(
    'SELECT id, level, prompt, cards FROM questions WHERE level = ? ORDER BY RAND() LIMIT ?',
    [level, limit]
  );
  return rows;
}

// Membuat fungsi query untuk mengambil kunci kombinasi jawaban berdasarkan ID soal
async function findCombinationsById(questionId) {
  const [rows] = await pool.query(
    'SELECT valid_combinations FROM questions WHERE id = ?',
    [questionId]
  );
  return rows.length > 0 ? rows[0] : null;
}

// Membuat fungsi query untuk menyimpan soal baru ke dalam tabel questions
async function createQuestion({ level, prompt, cardsJson, combinationsJson }) {
  const [result] = await pool.query(
    'INSERT INTO questions (level, prompt, cards, valid_combinations) VALUES (?, ?, ?, ?)',
    [level, prompt, cardsJson, combinationsJson]
  );
  return result.insertId;
}

// Menyimpan nama guru (menimpa jika nama sama agar tidak ada data ganda)
async function saveTeacherName(name) {
  await pool.query(
    'INSERT INTO teachers (name) VALUES (?) ON DUPLICATE KEY UPDATE name = VALUES(name)',
    [name]
  );
}

// Mencatat murid saat login (menimpa baris username yang sama agar tidak double)
async function initStudentRanking(name) {
  await pool.query(
    `INSERT INTO student_rankings (nama_murid, level, soal_benar, skor)
     VALUES (?, 1, 0, 0)
     ON DUPLICATE KEY UPDATE
       level = 1,
       soal_benar = 0,
       skor = 0,
       waktu_update = CURRENT_TIMESTAMP`,
    [name]
  );
}

// Menambah jumlah soal benar (+1) dan skor (+10) pada username murid yang sama
async function updateStudentScore({ namaMurid, level }) {
  await pool.query(
    `INSERT INTO student_rankings (nama_murid, level, soal_benar, skor)
     VALUES (?, ?, 1, 10)
     ON DUPLICATE KEY UPDATE
       level = VALUES(level),
       soal_benar = soal_benar + 1,
       skor = skor + 10,
       waktu_update = CURRENT_TIMESTAMP`,
    [namaMurid, level]
  );
}

// Mengambil seluruh daftar ranking murid diurutkan dari skor tertinggi
async function getAllRankings(level = null) {
  if (level) {
    const [rows] = await pool.query(
      'SELECT id, nama_murid, level, soal_benar, skor, waktu_update FROM student_rankings WHERE level = ? ORDER BY skor DESC, soal_benar DESC, waktu_update ASC',
      [level]
    );
    return rows;
  }
  const [rows] = await pool.query(
    'SELECT id, nama_murid, level, soal_benar, skor, waktu_update FROM student_rankings ORDER BY skor DESC, soal_benar DESC, waktu_update ASC'
  );
  return rows;
}

module.exports = {
  findRandomByLevel,
  findCombinationsById,
  createQuestion,
  saveTeacherName,
  initStudentRanking,
  updateStudentScore,
  getAllRankings
};