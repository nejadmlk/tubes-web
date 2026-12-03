// Mengimpor React dan hook useState
import React, { useState } from 'react';

// Mendefinisikan URL dasar API backend
const API_URL = 'http://localhost:5000/api';

// Fungsi menentukan jumlah pilihan berdasarkan level
const getOptionCountByLevel = (lvl) => {
  // Mengonversi parameter level menjadi angka
  const num = Number(lvl);
  // Mengembalikan 7 pilihan untuk Level 2
  if (num === 2) return 7;
  // Mengembalikan 9 pilihan untuk Level 3
  if (num === 3) return 9;
  // Mengembalikan 5 pilihan untuk Level 1
  return 5;
// Menutup fungsi getOptionCountByLevel
};

// Fungsi menentukan jumlah slot jawaban berdasarkan level
const getSlotCountByLevel = (lvl) => {
  // Mengonversi parameter level menjadi angka
  const num = Number(lvl);
  // Mengembalikan 4 jawaban untuk Level 2
  if (num === 2) return 4;
  // Mengembalikan 5 jawaban untuk Level 3
  if (num === 3) return 5;
  // Mengembalikan 3 jawaban untuk Level 1
  return 3;
// Menutup fungsi getSlotCountByLevel
};

// Mendeklarasikan komponen halaman Admin Guru
export default function AdminPage({ user, onOpenRanking, onLogout, onBackMenu }) {
  // State untuk pilihan level soal aktif
  const [levelInput, setLevelInput] = useState('1');
  // State untuk input teks pertanyaan soal
  const [prompt, setPrompt] = useState('');
  // State untuk array teks pilihan C1–C9
  const [options, setOptions] = useState(Array(5).fill(''));
  // State untuk input urutan kunci jawaban
  const [answerKey, setAnswerKey] = useState('');
  // State untuk menyimpan pesan status simpan
  const [statusMessage, setStatusMessage] = useState('');
  // State penanda apakah pesan berupa error
  const [isError, setIsError] = useState(false);

  // Fungsi mengubah level dan menyesuaikan jumlah kolom pilihan
  const handleLevelChange = (newLevel) => {
    // Memperbarui state level terpilih
    setLevelInput(newLevel);
    // Menghitung jumlah kolom pilihan target
    const targetCount = getOptionCountByLevel(newLevel);

    // Memperbarui ukuran array kolom pilihan
    setOptions((prev) => {
      // Membuat array kosong sesuai jumlah target
      const resized = Array(targetCount).fill('');
      // Menyalin isi input sebelumnya ke array baru
      for (let i = 0; i < Math.min(prev.length, targetCount); i++) {
        // Menyalin teks pilihan indeks ke-i
        resized[i] = prev[i];
      // Menutup perulangan penyalinan
      }
      // Mengembalikan array pilihan dengan ukuran baru
      return resized;
    // Menutup pembaruan state options
    });
  // Menutup fungsi handleLevelChange
  };

  // Fungsi memperbarui teks pilihan pada indeks tertentu
  const handleOptionChange = (index, value) => {
    // Menyalin array options sebelumnya
    const updated = [...options];
    // Mengubah teks pilihan pada indeks terkait
    updated[index] = value;
    // Menyimpan array options terbaru ke state
    setOptions(updated);
  // Menutup fungsi handleOptionChange
  };

  // Fungsi validasi dan pengiriman soal baru ke server
  const handleSubmitQuestion = async (e) => {
    // Mencegah reload halaman bawaan form
    e.preventDefault();
    // Menghapus pesan status sebelumnya
    setStatusMessage('');
    // Mengatur ulang status error
    setIsError(false);

    // Mengonversi pilihan level menjadi angka
    const parsedLevel = Number(levelInput);
    // Mendapatkan jumlah kolom pilihan yang wajib diisi
    const expectedOptions = getOptionCountByLevel(parsedLevel);
    // Mendapatkan jumlah kartu kunci jawaban yang wajib diisi
    const expectedSlots = getSlotCountByLevel(parsedLevel);

    // Mengecek validitas angka level (1, 2, atau 3)
    if (![1, 2, 3].includes(parsedLevel)) {
      // Menandai status sebagai error
      setIsError(true);
      // Menampilkan pesan peringatan pilihan level
      setStatusMessage('Pilih tingkat kesulitan Level 1, 2, atau 3.');
      // Menghentikan eksekusi fungsi
      return;
    // Menutup blok validasi level
    }

    // Mengecek kelengkapan soal, pilihan, dan kunci jawaban
    if (!prompt.trim() || options.some((opt) => !opt.trim()) || !answerKey.trim()) {
      // Menandai status sebagai error
      setIsError(true);
      // Menampilkan pesan peringatan kolom belum lengkap
      setStatusMessage(`Lengkapi Soal, seluruh Kolom 1–${expectedOptions}, dan Kunci jawaban!`);
      // Menghentikan eksekusi fungsi
      return;
    // Menutup blok validasi kelengkapan form
    }

    // Membentuk array objek kartu pilihan ber-ID C1–C9
    const cards = options.map((text, idx) => ({
      // Menetapkan ID kartu berurutan
      id: `C${idx + 1}`,
      // Menyimpan teks isi kartu tanpa spasi berlebih
      text: text.trim()
    // Menutup pembentukan array cards
    }));

    // Memisahkan input kunci jawaban berdasarkan tanda koma
    const rawCombos = answerKey
      // Memecah string berdasarkan pemisah koma
      .split(',')
      // Menghapus spasi berlebih di tiap kombinasi
      .map((item) => item.trim())
      // Membuang bagian kosong jika ada koma berlebih
      .filter(Boolean);

    // Memastikan jumlah kombinasi kunci jawaban minimal 2
    if (rawCombos.length < 2) {
      // Membuat contoh kombinasi pertama
      const sample1 = Array.from({ length: expectedSlots }, (_, i) => `C${i + 1}`).join('');
      // Membuat contoh kombinasi kedua dengan urutan awal dibalik
      const sample2 = ['C2', 'C1', ...Array.from({ length: expectedSlots - 2 }, (_, i) => `C${i + 3}`)].join('');
      // Menandai status sebagai error
      setIsError(true);
      // Menampilkan pesan kewajiban minimal 2 kunci jawaban
      setStatusMessage(`Kunci jawaban harus minimal 2 kombinasi dipisah koma (Contoh : ${sample1}, ${sample2}).`);
      // Menghentikan eksekusi fungsi
      return;
    // Menutup blok validasi minimal 2 kombinasi
    }

    // Menyiapkan array penampung seluruh kombinasi kunci jawaban valid
    const parsedCombinations = [];

    // Memvalidasi format dan jumlah kartu pada setiap kombinasi
    for (const comboText of rawCombos) {
      // Mengekstrak kode kartu C1–C9 dari kombinasi saat ini
      const matches = comboText.toUpperCase().match(/C[1-9]/g);
      // Mengecek apakah ada kode kartu melebihi batas opsi level
      const hasOutOfRangeCode = matches?.some(
        // Membandingkan nomor kode kartu dengan jumlah opsi
        (code) => Number(code.replace('C', '')) > expectedOptions
      // Menutup pengecekan batas kode kartu
      );

      // Mengecek kesesuaian jumlah dan rentang kode pada kombinasi saat ini
      if (!matches || matches.length !== expectedSlots || hasOutOfRangeCode) {
        // Membuat contoh kombinasi pertama
        const sample1 = Array.from({ length: expectedSlots }, (_, i) => `C${i + 1}`).join('');
        // Membuat contoh kombinasi kedua
        const sample2 = ['C2', 'C1', ...Array.from({ length: expectedSlots - 2 }, (_, i) => `C${i + 3}`)].join('');
        // Menandai status sebagai error
        setIsError(true);
        // Menampilkan pesan format kunci jawaban yang benar
        setStatusMessage(
          // Teks panduan jumlah dan rentang kode kartu
          `Setiap kunci jawaban Level ${parsedLevel} harus ${expectedSlots} kartu dari C1–C${expectedOptions} (Contoh : ${sample1}, ${sample2}).`
        // Menutup pemanggilan setStatusMessage
        );
        // Menghentikan eksekusi fungsi
        return;
      // Menutup blok validasi kombinasi tunggal
      }

      // Menambahkan array kode kartu yang valid ke daftar kombinasi
      parsedCombinations.push(matches);
    // Menutup perulangan validasi kombinasi
    }

    // Memulai blok penanganan request API
    try {
      // Mengirim request POST soal baru ke server
      const res = await fetch(`${API_URL}/questions`, {
        // Menentukan metode HTTP POST
        method: 'POST',
        // Mengatur header format JSON
        headers: { 'Content-Type': 'application/json' },
        // Mengirim payload data soal dalam format JSON
        body: JSON.stringify({
          // Tingkat level soal
          level: parsedLevel,
          // Teks pertanyaan soal
          prompt: prompt.trim(),
          // Daftar kartu opsi pilihan
          cards,
          // Kombinasi kunci jawaban format snake_case
          valid_combinations: parsedCombinations,
          // Kombinasi kunci jawaban format camelCase
          validCombinations: parsedCombinations
        // Menutup objek payload JSON
        })
      // Menutup pemanggilan fetch
      });

      // Menguraikan respons JSON dari server
      const data = await res.json();
      // Mengecek jika status HTTP gagal
      if (!res.ok) {
        // Menandai status sebagai error
        setIsError(true);
        // Menampilkan pesan gagal dari server
        setStatusMessage(data.message || 'Gagal menyimpan soal baru.');
        // Menghentikan eksekusi fungsi
        return;
      // Menutup blok pengecekan status gagal
      }

      // Menandai penyimpanan berhasil
      setIsError(false);
      // Menampilkan pesan berhasil simpan soal
      setStatusMessage('Soal berhasil disimpan ke database!');
      // Mengosongkan input teks soal
      setPrompt('');
      // Mengosongkan seluruh kolom pilihan
      setOptions(Array(expectedOptions).fill(''));
      // Mengosongkan input kunci jawaban
      setAnswerKey('');
    // Menangkap error jika koneksi ke server gagal
    } catch (err) {
      // Menandai status sebagai error
      setIsError(true);
      // Menampilkan pesan gangguan koneksi server
      setStatusMessage('Terjadi kesalahan koneksi ke server.');
    // Menutup blok catch
    }
  // Menutup fungsi handleSubmitQuestion
  };

  // Fungsi menangani tombol Keluar dari halaman admin
  const handleExit = () => {
    // Mengecek ketersediaan fungsi onLogout
    if (typeof onLogout === 'function') {
      // Memanggil fungsi logout ke halaman login
      onLogout();
    // Mengecek fungsi cadangan onBackMenu
    } else if (typeof onBackMenu === 'function') {
      // Kembali ke halaman menu utama
      onBackMenu();
    // Menutup percabangan keluar
    }
  // Menutup fungsi handleExit
  };

  // Menentukan teks contoh minimal 2 kunci jawaban sesuai level
  const keyPlaceholder =
    // Contoh kunci jawaban jika Level 1
    levelInput === '1'
      // Teks contoh 2 kombinasi 3 kartu
      ? 'Contoh : C1C2C3, C2C1C3'
      // Mengecek jika Level 2
      : levelInput === '2'
      // Teks contoh 2 kombinasi 4 kartu
      ? 'Contoh : C1C2C3C4, C2C1C3C4'
      // Teks contoh 2 kombinasi 5 kartu untuk Level 3
      : 'Contoh : C1C2C3C4C5, C2C1C3C4C5';

  // Mengembalikan tampilan JSX halaman Admin
  return (
    // Pembungkus utama tata letak halaman Admin
    <section className="admin-layout-bg">
      {/* Panel sidebar navigasi kiri Admin */}
      <aside className="admin-sidebar">
        {/* Bagian atas sidebar untuk judul sapaan */}
        <div className="admin-sidebar-top">
          {/* Judul sapaan nama admin yang login */}
          <h1 className="admin-sidebar-title">
            {/* Baris pertama sapaan */}
            Welcome
            {/* Pemisah baris sapaan */}
            <br />
            {/* Menampilkan nama admin atau default Admin */}
            {user?.name || 'Admin'}!
          {/* Menutup judul sapaan */}
          </h1>
        {/* Menutup bagian atas sidebar */}
        </div>

        {/* Kelompok tombol navigasi tengah sidebar */}
        <nav className="admin-nav-list">
          {/* Tombol menu Input yang sedang aktif */}
          <button type="button" className="admin-nav-btn active">
            {/* Teks label Input */}
            Input
          {/* Menutup tombol Input */}
          </button>
          {/* Tombol navigasi menuju halaman Ranking */}
          <button
            // Tipe elemen tombol biasa
            type="button"
            // Kelas CSS tombol sidebar
            className="admin-nav-btn"
            // Membuka halaman Ranking saat diklik
            onClick={onOpenRanking}
          // Menutup tag pembuka tombol Ranking
          >
            {/* Teks label Ranking */}
            Ranking
          {/* Menutup tombol Ranking */}
          </button>
        {/* Menutup wadah navigasi tengah */}
        </nav>

        {/* Tombol Keluar di bagian bawah sidebar */}
        <button
          // Tipe elemen tombol biasa
          type="button"
          // Kelas CSS tombol sidebar
          className="admin-nav-btn"
          // Menjalankan fungsi keluar saat diklik
          onClick={handleExit}
        // Menutup tag pembuka tombol Keluar
        >
          {/* Teks label Keluar */}
          Keluar
        {/* Menutup tombol Keluar */}
        </button>
      {/* Menutup panel sidebar Admin */}
      </aside>

      {/* Pembungkus area kanan untuk kartu form */}
      <div className="admin-main-wrap">
        {/* Kartu besar pembungkus form input soal */}
        <div className="admin-main-card">
          {/* Form pengiriman soal baru */}
          <form className="admin-pill-form" onSubmit={handleSubmitQuestion}>
            {/* Kelompok pilihan dropdown Level */}
            <div className="admin-field-group">
              {/* Label kolom Level */}
              <label className="admin-field-label">Level</label>
              {/* Dropdown pilihan tingkat kesulitan level */}
              <select
                // Kelas CSS input dan select berbentuk pil
                className="admin-pill-input admin-pill-select"
                // Mengikat nilai dengan state levelInput
                value={levelInput}
                // Mengubah level dan jumlah kolom saat dipilih
                onChange={(e) => handleLevelChange(e.target.value)}
              // Menutup tag pembuka select
              >
                {/* Opsi pilihan Level 1 */}
                <option value="1">Level 1 (5 Pilihan - 3 Jawaban)</option>
                {/* Opsi pilihan Level 2 */}
                <option value="2">Level 2 (7 Pilihan - 4 Jawaban)</option>
                {/* Opsi pilihan Level 3 */}
                <option value="3">Level 3 (9 Pilihan - 5 Jawaban)</option>
              {/* Menutup elemen select */}
              </select>
            {/* Menutup kelompok input Level */}
            </div>

            {/* Kelompok input teks Soal */}
            <div className="admin-field-group">
              {/* Label kolom Soal */}
              <label className="admin-field-label">Soal</label>
              {/* Kolom input pertanyaan soal */}
              <input
                // Tipe input teks
                type="text"
                // Kelas CSS input berbentuk pil
                className="admin-pill-input"
                // Teks petunjuk placeholder
                placeholder="soal"
                // Mengikat nilai dengan state prompt
                value={prompt}
                // Memperbarui state prompt saat diketik
                onChange={(e) => setPrompt(e.target.value)}
              // Menutup elemen input Soal
              />
            {/* Menutup kelompok input Soal */}
            </div>

            {/* Kelompok daftar input pilihan jawaban */}
            <div className="admin-field-group">
              {/* Label kolom Pilihan */}
              <label className="admin-field-label">Pilihan</label>
              {/* Wadah daftar baris pilihan */}
              <div className="admin-options-list">
                {/* Merender baris input pilihan sesuai jumlah opsi level */}
                {options.map((optValue, idx) => (
                  // Baris pilihan ke-(idx + 1)
                  <div key={idx} className="admin-option-row">
                    {/* Lencana kode pil putih C1–C9 */}
                    <span className="admin-code-pill">C{idx + 1}</span>
                    {/* Kolom input teks pilihan */}
                    <input
                      // Tipe input teks
                      type="text"
                      // Kelas CSS input berbentuk pil
                      className="admin-pill-input"
                      // Placeholder dinamis nomor kolom
                      placeholder={`Kolom ${idx + 1}`}
                      // Mengikat nilai dengan elemen options[idx]
                      value={optValue}
                      // Memperbarui teks pilihan pada indeks terkait
                      onChange={(e) => handleOptionChange(idx, e.target.value)}
                    // Menutup input teks pilihan
                    />
                  {/* Menutup baris pilihan */}
                  </div>
                ))}
              {/* Menutup wadah daftar pilihan */}
              </div>
            {/* Menutup kelompok input Pilihan */}
            </div>

            {/* Kelompok input Kunci jawaban */}
            <div className="admin-field-group">
              {/* Label kolom Kunci jawaban */}
              <label className="admin-field-label">Kunci jawaban</label>
              {/* Kolom input kode kunci jawaban */}
              <input
                // Tipe input teks
                type="text"
                // Kelas CSS input berbentuk pil
                className="admin-pill-input"
                // Placeholder dinamis contoh kunci jawaban
                placeholder={keyPlaceholder}
                // Mengikat nilai dengan state answerKey
                value={answerKey}
                // Memperbarui state answerKey saat diketik
                onChange={(e) => setAnswerKey(e.target.value)}
              // Menutup input Kunci jawaban
              />
            {/* Menutup kelompok input Kunci jawaban */}
            </div>

            {/* Menampilkan pesan status jika ada */}
            {statusMessage && (
              // Paragraf status warna sukses atau error
              <p className={`admin-status-text ${isError ? 'error' : ''}`}>
                {/* Teks pesan status */}
                {statusMessage}
              {/* Menutup paragraf status */}
              </p>
            )}

            {/* Wadah pemusat tombol Submit */}
            <div className="admin-submit-wrap">
              {/* Tombol kirim formulir soal baru */}
              <button type="submit" className="admin-submit-btn">
                {/* Teks label Submit */}
                Submit
              {/* Menutup tombol Submit */}
              </button>
            {/* Menutup wadah tombol Submit */}
            </div>
          {/* Menutup elemen form */}
          </form>
        {/* Menutup kartu form admin */}
        </div>
      {/* Menutup pembungkus area kanan */}
      </div>
    {/* Menutup pembungkus halaman Admin */}
    </section>
  // Menutup blok return JSX
  );
// Menutup komponen AdminPage
}