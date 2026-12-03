// Mengimpor modul akses database soal dan ranking dari folder data
const questionRepository = require('../../data/repositories/questionRepository');

// Membuat fungsi algoritma Fisher-Yates untuk mengacak urutan kartu pilihan
function shuffleArray(array) {
  // Menyalin array asli agar data sumber tidak berubah secara langsung
  const copy = [...array];
  // Melakukan perulangan mundur dari indeks elemen terakhir
  for (let i = copy.length - 1; i > 0; i--) {
    // Memilih indeks acak antara 0 sampai dengan i
    const j = Math.floor(Math.random() * (i + 1));
    // Menukar posisi kartu pada indeks i dengan indeks j
    [copy[i], copy[j]] = [copy[j], copy[i]];
  // Menutup blok perulangan pengacakan
  }
  // Mengembalikan array kartu yang posisinya sudah teracak
  return copy;
// Menutup fungsi shuffleArray
}

// Membuat fungsi layanan untuk mengambil seluruh soal acak sekaligus mengacak kartunya
async function getRandomizedQuestions(level) {
  // Meminta seluruh soal acak sesuai level dari Data Layer tanpa batas jumlah
  const rows = await questionRepository.findRandomByLevel(Number(level));
  // Memetakan ulang setiap baris data soal dari database
  return rows.map((row) => {
    // Memastikan kolom JSON cards berbentuk array JavaScript
    const parsedCards = typeof row.cards === 'string' ? JSON.parse(row.cards) : row.cards;
    // Mengembalikan objek soal yang siap dikirim ke Presentation Layer
    return {
      // Menyertakan ID unik soal
      id: row.id,
      // Menyertakan tingkat kesulitan level soal
      level: row.level,
      // Menyertakan teks pertanyaan soal
      prompt: row.prompt,
      // Mengacak urutan kartu pilihan sebelum ditampilkan di layar
      cards: shuffleArray(parsedCards)
    // Menutup objek soal hasil pemetaan
    };
  // Menutup iterasi pemetaan baris soal
  });
// Menutup fungsi getRandomizedQuestions
}

// Membuat fungsi layanan untuk memvalidasi jawaban siswa terhadap kombinasi Pola A
async function validateAnswerPolaA(questionId, selectedIds) {
  // Mengambil kunci kombinasi jawaban soal dari Data Layer
  const question = await questionRepository.findCombinationsById(questionId);
  // Mengecek jika ID soal tidak ditemukan di database
  if (!question) {
    // Membuat objek error data soal tidak ditemukan
    const error = new Error('Soal tidak ditemukan');
    // Menetapkan kode status HTTP 404 (Not Found)
    error.statusCode = 404;
    // Melempar error ke Controller
    throw error;
  // Menutup pengecekan keberadaan soal
  }

  // Mengambil nilai kolom valid_combinations dari hasil query
  const rawCombos = question.valid_combinations;
  // Memastikan kunci kombinasi berbentuk array 2 dimensi
  const validCombinations = typeof rawCombos === 'string' ? JSON.parse(rawCombos) : rawCombos;

  // Mengecek apakah susunan siswa cocok dengan minimal satu kombinasi kunci
  const isCorrect = validCombinations.some((combo) =>
    // Memastikan jumlah kartu yang disusun sama dengan panjang kombinasi kunci
    combo.length === selectedIds.length &&
    // Memastikan urutan setiap ID kartu pada slot sama persis
    combo.every((cardId, idx) => cardId === selectedIds[idx])
  // Menutup logika pencocokan Pola A
  );

  // Mengembalikan status kebenaran jawaban ke Controller
  return { isCorrect };
// Menutup fungsi validateAnswerPolaA
}

// Membuat fungsi layanan untuk menyiapkan format soal baru sebelum disimpan
async function addNewQuestion({ level, prompt, cards, valid_combinations }) {
  // Mengirim data yang sudah diformat ke Data Layer untuk disimpan ke MySQL
  const newId = await questionRepository.createQuestion({
    // Mengonversi nilai level menjadi tipe data angka
    level: Number(level),
    // Meneruskan teks pertanyaan soal baru
    prompt,
    // Mengubah array objek kartu menjadi string JSON untuk kolom MySQL
    cardsJson: JSON.stringify(cards),
    // Mengubah array kombinasi benar menjadi string JSON
    combinationsJson: JSON.stringify(valid_combinations)
  // Menutup pemanggilan repository createQuestion
  });
  // Mengembalikan ID soal baru yang berhasil tersimpan
  return { id: newId };
// Menutup fungsi addNewQuestion
}

// Membuat fungsi layanan untuk mencatat penambahan skor murid pada baris sesi aktif
async function recordStudentScore({ studentName, level }) {
  if (!studentName) return;
  await questionRepository.updateStudentScore({
    namaMurid: studentName.trim(),
    level: Number(level) || 1
  });
}

// Membuat fungsi layanan untuk mengambil daftar peringkat murid
async function getRankings(level) {
  // Memanggil repository untuk mengambil data ranking berdasarkan filter level
  return await questionRepository.getAllRankings(level ? Number(level) : null);
// Menutup fungsi getRankings
}

// Mengekspor seluruh fungsi layanan bisnis soal dan ranking
module.exports = {
  // Mengekspor fungsi pengambilan soal acak per level
  getRandomizedQuestions,
  // Mengekspor fungsi validasi jawaban Pola A
  validateAnswerPolaA,
  // Mengekspor fungsi penambahan soal baru
  addNewQuestion,
  // Mengekspor fungsi pencatatan skor murid
  recordStudentScore,
  // Mengekspor fungsi pengambilan data ranking murid
  getRankings
// Menutup ekspor modul service soal
};