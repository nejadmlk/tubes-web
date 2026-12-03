// Mengimpor React dan hook state, efek, serta ref
import React, { useState, useEffect, useRef } from 'react';
// Mengimpor ikon gambar panah navigasi
import nextArrowIcon from '../assets/image 2.png';

// Mendefinisikan URL dasar API backend
const API_URL = 'http://localhost:5000/api';

// Mendeklarasikan komponen halaman pengerjaan soal
export default function SoalPage({ level, user, onBackMenu, onOpenRanking }) {
  // Mengonversi nilai level menjadi angka
  const numericLevel = Number(level) || 1;
  // Menentukan jumlah slot jawaban sesuai level (3, 4, atau 5)
  const totalSlots = numericLevel === 1 ? 3 : numericLevel === 2 ? 4 : 5;
  // Menentukan jumlah kartu opsi sesuai level (5, 7, atau 9)
  const totalOptions = numericLevel === 1 ? 5 : numericLevel === 2 ? 7 : 9;

  // State daftar soal dari server
  const [questions, setQuestions] = useState([]);
  // State indeks soal yang sedang aktif
  const [currentIndex, setCurrentIndex] = useState(0);
  // State array isi kolom slot jawaban
  const [slots, setSlots] = useState(Array(totalSlots).fill(null));
  // State indeks slot yang disorot saat drag
  const [dragOverSlot, setDragOverSlot] = useState(null);
  // State status hasil validasi ('correct'/'wrong')
  const [answerStatus, setAnswerStatus] = useState(null);
  // State teks umpan balik hasil jawaban
  const [feedback, setFeedback] = useState('');
  // State daftar ID soal yang sudah terjawab benar
  const [solvedIds, setSolvedIds] = useState([]);
  // State status penyelesaian seluruh soal
  const [isCompleted, setIsCompleted] = useState(false);

  // State data dan posisi kartu melayang
  const [draggingItem, setDraggingItem] = useState(null);
  // Ref untuk menyimpan elemen DOM setiap slot
  const slotRefs = useRef([]);
  // Ref untuk menyimpan metadata drag sementara
  const dragMetaRef = useRef(null);

  // Efek untuk memuat soal saat level berubah
  useEffect(() => {
    // Fungsi asinkron pengambil data soal
    async function fetchQuestions() {
      // Memulai blok penanganan request soal
      try {
        // Mengambil soal berdasarkan level dari backend
        const res = await fetch(`${API_URL}/questions/${numericLevel}`);
        // Menguraikan respons JSON daftar soal
        const data = await res.json();
        // Menyimpan daftar soal ke state
        setQuestions(data);
        // Mengatur indeks soal ke nomor pertama
        setCurrentIndex(0);
        // Mengosongkan seluruh kolom slot jawaban
        setSlots(Array(totalSlots).fill(null));
        // Mengatur ulang daftar soal terjawab
        setSolvedIds([]);
        // Menghapus status validasi jawaban
        setAnswerStatus(null);
        // Menghapus teks umpan balik
        setFeedback('');
        // Mengatur ulang status selesai
        setIsCompleted(false);
      // Menangkap error jika pengambilan soal gagal
      } catch (err) {
        // Mengatur status pesan menjadi salah
        setAnswerStatus('wrong');
        // Menampilkan pesan gagal memuat soal
        setFeedback('Gagal mengambil soal dari server.');
      // Menutup blok catch
      }
    // Menutup fungsi fetchQuestions
    }
    // Memanggil fungsi fetchQuestions
    fetchQuestions();
  // Menjalankan ulang efek jika level/slot berubah
  }, [numericLevel, totalSlots]);

  // Mengambil objek soal yang sedang aktif
  const currentQuestion = questions[currentIndex];
  // Membatasi jumlah kartu opsi sesuai level (5, 7, atau 9)
  const visibleCards = (currentQuestion?.cards || []).slice(0, totalOptions);

  // Fungsi mendeteksi indeks slot di bawah kursor
  const getHoveredSlotIndex = (clientX, clientY) => {
    // Melakukan iterasi pada setiap slot aktif
    for (let i = 0; i < totalSlots; i++) {
      // Mengambil referensi elemen DOM slot ke-i
      const el = slotRefs.current[i];
      // Melewati jika elemen belum terpasang
      if (!el) continue;
      // Mendapatkan koordinat batas kotak slot
      const rect = el.getBoundingClientRect();
      // Mengecek jika kursor berada di dalam area slot
      if (
        // Kursor di kanan batas kiri slot
        clientX >= rect.left &&
        // Kursor di kiri batas kanan slot
        clientX <= rect.right &&
        // Kursor di bawah batas atas slot
        clientY >= rect.top &&
        // Kursor di atas batas bawah slot
        clientY <= rect.bottom
      // Menutup kondisi koordinat slot
      ) {
        // Mengembalikan indeks slot yang ditunjuk kursor
        return i;
      // Menutup blok if
      }
    // Menutup perulangan for
    }
    // Mengembalikan null jika tidak mengenai slot
    return null;
  // Menutup fungsi getHoveredSlotIndex
  };

  // Fungsi handler saat kartu mulai ditekan/ditarik
  const handlePointerDownCard = (e, card, fromSlotIndex = null) => {
    // Mengabaikan klik selain tombol kiri mouse
    if (e.button !== undefined && e.button !== 0) return;
    // Mencegah seleksi teks bawaan browser
    e.preventDefault();

    // Mengambil ukuran dan posisi awal kartu
    const rect = e.currentTarget.getBoundingClientRect();
    // Menghitung jarak X kursor dari kiri kartu
    const offsetX = e.clientX - rect.left;
    // Menghitung jarak Y kursor dari atas kartu
    const offsetY = e.clientY - rect.top;

    // Menyimpan metadata awal drag ke ref
    dragMetaRef.current = {
      // Data objek kartu
      card,
      // Asal kartu (slot indeks atau null)
      fromSlotIndex,
      // Posisi X awal kursor
      startX: e.clientX,
      // Posisi Y awal kursor
      startY: e.clientY,
      // Selisih jarak X kursor
      offsetX,
      // Selisih jarak Y kursor
      offsetY,
      // Lebar asli kartu
      width: rect.width,
      // Status awal belum dianggap drag
      isDragging: false
    // Menutup pengisian dragMetaRef
    };

    // Fungsi handler saat kursor bergerak
    const handlePointerMove = (moveEvent) => {
      // Mengambil metadata drag aktif
      const meta = dragMetaRef.current;
      // Berhenti jika metadata kosong
      if (!meta) return;

      // Menghitung jarak pergeseran kursor
      const movedDistance = Math.hypot(
        // Selisih koordinat X
        moveEvent.clientX - meta.startX,
        // Selisih koordinat Y
        moveEvent.clientY - meta.startY
      // Menutup perhitungan jarak
      );

      // Mengaktifkan mode drag jika geseran > 5px
      if (!meta.isDragging && movedDistance > 5) {
        // Mengubah flag menjadi sedang drag
        meta.isDragging = true;
      // Menutup blok pengecekan geseran
      }

      // Memperbarui posisi kartu melayang selama drag
      if (meta.isDragging) {
        // Mengatur koordinat kartu melayang
        setDraggingItem({
          // Data kartu yang ditarik
          card: meta.card,
          // Asal kartu
          fromSlotIndex: meta.fromSlotIndex,
          // Koordinat X terbaru kartu
          x: moveEvent.clientX - meta.offsetX,
          // Koordinat Y terbaru kartu
          y: moveEvent.clientY - meta.offsetY,
          // Lebar kartu melayang
          width: meta.width
        // Menutup pembaruan state draggingItem
        });

        // Mendeteksi slot di bawah kursor
        const hoveredSlot = getHoveredSlotIndex(
          // Koordinat X kursor terkini
          moveEvent.clientX,
          // Koordinat Y kursor terkini
          moveEvent.clientY
        // Menutup pemanggilan deteksi slot
        );
        // Menyimpan indeks slot yang disorot
        setDragOverSlot(hoveredSlot);
      // Menutup blok mode drag aktif
      }
    // Menutup fungsi handlePointerMove
    };

    // Fungsi handler saat tekanan kursor dilepas
    const handlePointerUp = (upEvent) => {
      // Menghapus listener gerakan pointer
      window.removeEventListener('pointermove', handlePointerMove);
      // Menghapus listener pelepasan pointer
      window.removeEventListener('pointerup', handlePointerUp);

      // Mengambil metadata kartu yang dilepas
      const meta = dragMetaRef.current;
      // Mengosongkan ref metadata drag
      dragMetaRef.current = null;
      // Menghilangkan kartu melayang
      setDraggingItem(null);
      // Menghapus sorotan slot
      setDragOverSlot(null);

      // Berhenti jika metadata kosong
      if (!meta) return;

      // Menangani aksi jika hanya klik tanpa geser
      if (!meta.isDragging) {
        // Jika dari slot, kembalikan ke panel opsi
        if (meta.fromSlotIndex !== null) {
          // Menghapus kartu dari slot
          handleRemoveSlot(meta.fromSlotIndex);
        // Jika dari opsi kanan, masukkan ke slot
        } else {
          // Memasang kartu ke slot kosong pertama
          handleTapCard(meta.card);
        // Menutup percabangan klik tunggal
        }
        // Mengakhiri handler pelepasan pointer
        return;
      // Menutup blok klik tunggal
      }

      // Mendeteksi indeks slot tempat kartu dijatuhkan
      const targetSlotIndex = getHoveredSlotIndex(
        // Koordinat X akhir kursor
        upEvent.clientX,
        // Koordinat Y akhir kursor
        upEvent.clientY
      // Menutup deteksi slot tujuan
      );

      // Memperbarui susunan kartu di dalam slot
      setSlots((prevSlots) => {
        // Menyalin array slot sebelumnya
        const updated = [...prevSlots];

        // Jika dilepas di atas kolom slot valid
        if (targetSlotIndex !== null) {
          // Jika kartu dipindah dari slot lain
          if (meta.fromSlotIndex !== null) {
            // Menyimpan sementara kartu di slot tujuan
            const tempCard = updated[targetSlotIndex];
            // Memasang kartu yang ditarik ke slot tujuan
            updated[targetSlotIndex] = meta.card;
            // Menukar kartu lama ke slot asal
            updated[meta.fromSlotIndex] = tempCard;
          // Jika kartu berasal dari panel opsi kanan
          } else {
            // Mencegah kartu duplikat di dalam slot
            if (updated.some((s) => s && s.id === meta.card.id)) return prevSlots;
            // Memasang kartu ke slot tujuan
            updated[targetSlotIndex] = meta.card;
          // Menutup percabangan asal kartu
          }
        // Jika kartu dari slot dilepas di luar area slot
        } else if (meta.fromSlotIndex !== null) {
          // Mengosongkan slot asal
          updated[meta.fromSlotIndex] = null;
        // Menutup percabangan target slot
        }

        // Mengembalikan susunan slot terbaru
        return updated;
      // Menutup pembaruan state slots
      });

      // Menghapus status validasi sebelumnya
      setAnswerStatus(null);
      // Menghapus teks umpan balik sebelumnya
      setFeedback('');
    // Menutup fungsi handlePointerUp
    };

    // Mendaftarkan listener gerakan pointer pada window
    window.addEventListener('pointermove', handlePointerMove);
    // Mendaftarkan listener pelepasan pointer pada window
    window.addEventListener('pointerup', handlePointerUp);
  // Menutup fungsi handlePointerDownCard
  };

  // Fungsi klik cepat memindahkan kartu ke slot kosong
  const handleTapCard = (card) => {
    // Memperbarui state susunan slot
    setSlots((prev) => {
      // Mengabaikan jika kartu sudah terpasang
      if (prev.some((s) => s && s.id === card.id)) return prev;
      // Mencari indeks slot kosong pertama
      const emptyIdx = prev.findIndex((s) => s === null);
      // Mengabaikan jika semua slot penuh
      if (emptyIdx === -1) return prev;
      // Menyalin array slot sebelumnya
      const updated = [...prev];
      // Memasukkan kartu ke slot kosong
      updated[emptyIdx] = card;
      // Mengembalikan array slot baru
      return updated;
    // Menutup pembaruan state slots
    });
    // Menghapus status validasi sebelumnya
    setAnswerStatus(null);
    // Menghapus pesan umpan balik sebelumnya
    setFeedback('');
  // Menutup fungsi handleTapCard
  };

  // Fungsi menghapus kartu dari indeks slot tertentu
  const handleRemoveSlot = (index) => {
    // Memperbarui state susunan slot
    setSlots((prev) => {
      // Menyalin array slot sebelumnya
      const updated = [...prev];
      // Mengosongkan isi slot pada indeks terkait
      updated[index] = null;
      // Mengembalikan array slot baru
      return updated;
    // Menutup pembaruan state slots
    });
    // Menghapus status validasi sebelumnya
    setAnswerStatus(null);
    // Menghapus pesan umpan balik sebelumnya
    setFeedback('');
  // Menutup fungsi handleRemoveSlot
  };

  // Fungsi memeriksa kebenaran susunan jawaban ke server
  const handleCheckAnswer = async () => {
    // Berhenti jika soal aktif belum dimuat
    if (!currentQuestion) return;
    // Mengambil daftar ID kartu yang terpasang di slot
    const selectedIds = slots.filter((s) => s !== null).map((s) => s.id);

    // Mengecek kelengkapan jumlah slot jawaban
    if (selectedIds.length < totalSlots) {
      // Mengatur status menjadi salah
      setAnswerStatus('wrong');
      // Menampilkan pesan agar melengkapi semua kolom
      setFeedback(`Lengkapi ke-${totalSlots} kolom jawaban terlebih dahulu!`);
      // Menghentikan validasi ke server
      return;
    // Menutup pengecekan kelengkapan slot
    }

    // Mengirim susunan jawaban ke endpoint validasi
    const res = await fetch(`${API_URL}/check-answer`, {
      // Menentukan metode HTTP POST
      method: 'POST',
      // Mengatur header tipe konten JSON
      headers: { 'Content-Type': 'application/json' },
      // Mengirim ID soal dan urutan ID kartu
      body: JSON.stringify({ questionId: currentQuestion.id, selectedIds })
    // Menutup pemanggilan fetch
    });
    // Menguraikan respons hasil pengecekan
    const data = await res.json();
    // Mengatur status hasil benar atau salah
    setAnswerStatus(data.isCorrect ? 'correct' : 'wrong');
    // Menampilkan pesan umpan balik sesuai hasil
    setFeedback(data.isCorrect ? 'Jawaban Benar! Hebat!' : 'Kurang tepat, coba susun ulang!');

    // Mencatat skor jika benar dan belum pernah dinilai
    if (data.isCorrect && !solvedIds.includes(currentQuestion.id)) {
      // Menambahkan ID soal ke daftar terjawab
      setSolvedIds([...solvedIds, currentQuestion.id]);
      // Memulai blok simpan skor ke backend
      try {
        // Mengirim penambahan skor siswa ke server
        await fetch(`${API_URL}/rankings/score`, {
          // Menentukan metode HTTP POST
          method: 'POST',
          // Mengatur header tipe konten JSON
          headers: { 'Content-Type': 'application/json' },
          // Mengirim nama siswa dan level aktif
          body: JSON.stringify({ studentName: user?.name, level: numericLevel })
        // Menutup pemanggilan fetch skor
        });
      // Menangkap error jika simpan skor gagal
      } catch (err) {
        // Mencetak pesan error ke konsol
        console.error('Gagal mencatat skor murid:', err);
      // Menutup blok catch
      }
    // Menutup blok pencatatan skor
    }
  // Menutup fungsi handleCheckAnswer
  };

  // Fungsi pindah ke soal berikutnya atau layar selesai
  const handleNextQuestion = () => {
    // Mengecek jika masih ada soal berikutnya
    if (currentIndex < questions.length - 1) {
      // Menaikkan indeks soal aktif
      setCurrentIndex(currentIndex + 1);
      // Mengosongkan semua slot jawaban
      setSlots(Array(totalSlots).fill(null));
      // Menghapus status validasi
      setAnswerStatus(null);
      // Menghapus teks umpan balik
      setFeedback('');
    // Jika sudah di soal terakhir, tampilkan layar selesai
    } else if (questions.length > 0) {
      // Mengubah tampilan ke layar selesai
      setIsCompleted(true);
    // Menutup percabangan navigasi maju
    }
  // Menutup fungsi handleNextQuestion
  };

  // Fungsi kembali ke soal sebelumnya
  const handlePrevQuestion = () => {
    // Mengecek jika bukan soal pertama
    if (currentIndex > 0) {
      // Menurunkan indeks soal aktif
      setCurrentIndex(currentIndex - 1);
      // Mengosongkan semua slot jawaban
      setSlots(Array(totalSlots).fill(null));
      // Menghapus status validasi
      setAnswerStatus(null);
      // Menghapus teks umpan balik
      setFeedback('');
    // Menutup pengecekan batas soal pertama
    }
  // Menutup fungsi handlePrevQuestion
  };

  // Menampilkan layar ucapan selamat jika semua soal selesai
  if (isCompleted) {
    // Mengembalikan tampilan JSX layar selesai
    return (
      // Pembungkus utama layar selesai
      <section className="finish-bg">
        {/* Kontainer judul dan tombol selesai */}
        <div className="finish-content">
          {/* Judul ucapan selamat */}
          <h1 className="finish-title">
            {/* Kata Selamat dengan warna aksen */}
            <span className="finish-title-accent">Selamat</span>
            {/* Pemisah baris judul */}
            <br />
            {/* Baris kedua judul selesai */}
            Kamu Sudah Selesai
          {/* Menutup judul selesai */}
          </h1>
          {/* Wadah tombol navigasi akhir */}
          <div className="finish-btn-group">
            {/* Tombol kembali ke Main Menu */}
            <button type="button" className="finish-btn" onClick={onBackMenu}>
              {/* Teks label Main Menu */}
              Main Menu
            {/* Menutup tombol Main Menu */}
            </button>
            {/* Tombol menuju halaman Ranking */}
            <button type="button" className="finish-btn" onClick={onOpenRanking}>
              {/* Teks label Rangking */}
              Rangking
            {/* Menutup tombol Rangking */}
            </button>
          {/* Menutup wadah tombol selesai */}
          </div>
        {/* Menutup kontainer layar selesai */}
        </div>
      {/* Menutup pembungkus layar selesai */}
      </section>
    // Menutup return layar selesai
    );
  // Menutup blok kondisi isCompleted
  }

  // Mengembalikan tampilan JSX halaman soal
  return (
    // Pembungkus utama halaman pengerjaan soal
    <section className="quiz-bg">
      {/* Kontainer pembatas lebar konten soal */}
      <div className="quiz-container">
        {/* Baris header atas halaman soal */}
        <div className="quiz-top-bar">
          {/* Kelompok badge level dan nomor soal */}
          <div className="quiz-top-badges">
            {/* Pil penanda level aktif */}
            <span className="badge-level">level {numericLevel}</span>
            {/* Pil penanda nomor soal aktif */}
            <span className="badge-soal">
              {/* Menampilkan nomor urut soal */}
              Soal {questions.length > 0 ? `${currentIndex + 1}` : 0}
            {/* Menutup pil nomor soal */}
            </span>
          {/* Menutup wadah badge atas */}
          </div>
          {/* Tombol kembali ke pemilihan level */}
          <button className="back-menu-btn" onClick={onBackMenu}>
            {/* Teks label Pilih Level */}
            Pilih Level
          {/* Menutup tombol Pilih Level */}
          </button>
        {/* Menutup baris header atas */}
        </div>

        {/* Tata letak dua kolom utama soal */}
        <div className="quiz-main-grid">
          {/* Kolom kiri: pertanyaan, slot, tombol cek */}
          <div className="quiz-left-col">
            {/* Kotak teks pertanyaan soal */}
            <div className="prompt-box">
              {/* Menampilkan teks pertanyaan soal */}
              <p>{currentQuestion ? currentQuestion.prompt : 'Memuat soal...'}</p>
            {/* Menutup kotak pertanyaan */}
            </div>

            {/* Kotak wadah susunan kolom slot jawaban */}
            <div className="slots-box">
              {/* Merender setiap baris slot jawaban */}
              {slots.map((slotCard, index) => {
                // Mengecek jika kartu di slot ini sedang ditarik
                const isBeingDraggedFromHere =
                  // Memastikan ada item melayang dari slot ini
                  draggingItem && draggingItem.fromSlotIndex === index;

                // Mengembalikan tampilan satu baris slot
                return (
                  // Baris slot ke-(index + 1)
                  <div
                    // Kunci unik elemen React
                    key={index}
                    // Menyimpan referensi DOM baris slot
                    ref={(el) => (slotRefs.current[index] = el)}
                    // Menambahkan sorotan jika kartu melayang di atasnya
                    className={`slot-row ${dragOverSlot === index ? 'drag-over' : ''}`}
                  // Menutup tag pembuka baris slot
                  >
                    {/* Lingkaran nomor urutan slot */}
                    <span className="slot-number">{index + 1}</span>
                    {/* Kotak area isian kartu pada slot */}
                    <div
                      // Kelas CSS status isi dan drag slot
                      className={`slot-fill ${slotCard ? 'filled' : ''} ${
                        // Meredupkan slot asal saat kartunya ditarik
                        isBeingDraggedFromHere ? 'dragging-source' : ''
                      }`}
                      // Menangani drag ulang kartu dari dalam slot
                      onPointerDown={(e) =>
                        // Memulai drag jika slot berisi kartu
                        slotCard && handlePointerDownCard(e, slotCard, index)
                      }
                    // Menutup tag pembuka kotak slot
                    >
                      {/* Menampilkan teks kartu atau kosong */}
                      {slotCard ? slotCard.text : ''}
                    {/* Menutup kotak area isian slot */}
                    </div>
                  {/* Menutup baris slot */}
                  </div>
                // Menutup return item slot
                );
              })}
            {/* Menutup kotak wadah slot */}
            </div>

            {/* Tombol untuk memeriksa kebenaran jawaban */}
            <button className="check-btn" onClick={handleCheckAnswer}>
              {/* Teks label Cek Jawaban */}
              Cek Jawaban
            {/* Menutup tombol Cek Jawaban */}
            </button>

            {/* Menampilkan pil pesan hasil pengecekan */}
            {feedback && (
              // Pil pesan warna benar atau salah
              <p className={`feedback-badge ${answerStatus === 'correct' ? 'correct' : 'wrong'}`}>
                {/* Teks pesan umpan balik */}
                {feedback}
              {/* Menutup pil pesan */}
              </p>
            )}
          {/* Menutup kolom kiri soal */}
          </div>

          {/* Kolom kanan: daftar kartu opsi pilihan (5, 7, atau 9 kartu) */}
          <div className={`quiz-right-col ${totalOptions > 5 ? 'many-options' : ''}`}>
            {/* Merender daftar kartu opsi pilihan */}
            {visibleCards.map((card) => {
              // Mengecek jika kartu sudah terpasang di slot
              const isUsed = slots.some((s) => s && s.id === card.id);
              // Mengecek jika kartu ini sedang ditarik melayang
              const isBeingDragged =
                // Memastikan ada kartu yang sedang ditarik
                draggingItem &&
                // Memastikan berasal dari daftar opsi kanan
                draggingItem.fromSlotIndex === null &&
                // Memastikan ID kartu cocok
                draggingItem.card.id === card.id;

              // Mengembalikan tampilan satu kartu opsi
              return (
                // Kotak kartu opsi pilihan
                <div
                  // Kunci unik ID kartu
                  key={card.id}
                  // Kelas CSS status terpakai atau sedang ditarik
                  className={`option-card ${isUsed ? 'used' : ''} ${
                    // Meredupkan kartu asal saat ditarik
                    isBeingDragged ? 'dragging-source' : ''
                  }`}
                  // Memulai drag jika kartu belum dipakai
                  onPointerDown={(e) => !isUsed && handlePointerDownCard(e, card, null)}
                // Menutup tag pembuka kartu opsi
                >
                  {/* Menampilkan teks isi kartu opsi */}
                  {card.text}
                {/* Menutup kotak kartu opsi */}
                </div>
              // Menutup return item kartu opsi
              );
            })}
          {/* Menutup kolom kanan soal */}
          </div>
        {/* Menutup tata letak dua kolom */}
        </div>
      {/* Menutup kontainer halaman soal */}
      </div>

      {/* Merender kartu melayang yang mengikuti kursor */}
      {draggingItem && (
        // Kotak kartu melayang di ujung kursor
        <div
          // Kelas CSS kartu melayang
          className="floating-drag-card"
          // Posisi koordinat dan lebar dinamis kartu
          style={{
            // Posisi horizontal mengikuti kursor
            left: `${draggingItem.x}px`,
            // Posisi vertikal mengikuti kursor
            top: `${draggingItem.y}px`,
            // Menyamakan lebar dengan kartu asli
            width: `${draggingItem.width}px`
          }}
        // Menutup tag pembuka kartu melayang
        >
          {/* Menampilkan teks kartu yang ditarik */}
          {draggingItem.card.text}
        {/* Menutup kartu melayang */}
        </div>
      )}

      {/* Tombol navigasi soal sebelumnya di pojok kiri bawah */}
      <button
        // Tipe elemen tombol biasa
        type="button"
        // Kelas CSS posisi kiri dan status nonaktif
        className={`corner-nav left ${currentIndex === 0 ? 'disabled' : ''}`}
        // Kembali ke soal sebelumnya saat diklik
        onClick={handlePrevQuestion}
        // Menonaktifkan tombol pada soal nomor 1
        disabled={currentIndex === 0}
        // Keterangan tooltip tombol
        title="Soal Sebelumnya"
      // Menutup tag pembuka tombol kiri
      >
        {/* Ikon panah menghadap ke kiri */}
        <img src={nextArrowIcon} alt="Sebelumnya" className="arrow-img mirror" />
      {/* Menutup tombol navigasi kiri */}
      </button>

      {/* Tombol navigasi soal berikutnya di pojok kanan bawah */}
      <button
        // Tipe elemen tombol biasa
        type="button"
        // Kelas CSS posisi pojok kanan bawah
        className="corner-nav right"
        // Pindah ke soal berikutnya saat diklik
        onClick={handleNextQuestion}
        // Tooltip dinamis soal berikutnya atau selesai
        title={currentIndex >= questions.length - 1 ? 'Selesai' : 'Soal Berikutnya'}
      // Menutup tag pembuka tombol kanan
      >
        {/* Ikon panah menghadap ke kanan */}
        <img src={nextArrowIcon} alt="Berikutnya" className="arrow-img" />
      {/* Menutup tombol navigasi kanan */}
      </button>
    {/* Menutup pembungkus halaman soal */}
    </section>
  // Menutup blok return JSX
  );
// Menutup komponen SoalPage
}