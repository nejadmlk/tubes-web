// Mengimpor React serta hook useState, useEffect, dan useRef
import React, { useState, useEffect, useRef } from 'react';
// Mengimpor aset gambar ikon panah navigasi soal
import nextArrowIcon from '../assets/image 2.png';

// Mendefinisikan URL dasar server backend Node.js
const API_URL = 'http://localhost:5000/api';

// Mendefinisikan komponen halaman pengerjaan soal kuis
export default function SoalPage({ level, user, onBackMenu, onOpenRanking }) {
  // Menentukan jumlah slot jawaban (3, 4, atau 5) dan jumlah kartu opsi (5, 7, atau 9)
  const numericLevel = Number(level) || 1;
  const totalSlots = numericLevel === 1 ? 3 : numericLevel === 2 ? 4 : 5;
  const totalOptions = numericLevel === 1 ? 5 : numericLevel === 2 ? 7 : 9;

  // Menyimpan daftar soal yang diambil dari API
  const [questions, setQuestions] = useState([]);
  // Menyimpan indeks soal yang sedang aktif dikerjakan
  const [currentIndex, setCurrentIndex] = useState(0);
  // Menyimpan susunan kartu jawaban di dalam slot
  const [slots, setSlots] = useState(Array(totalSlots).fill(null));
  // Menyimpan indeks slot yang sedang disorot saat drag
  const [dragOverSlot, setDragOverSlot] = useState(null);
  // Menyimpan status hasil pengecekan jawaban ('correct' atau 'wrong')
  const [answerStatus, setAnswerStatus] = useState(null);
  // Menyimpan teks umpan balik hasil jawaban
  const [feedback, setFeedback] = useState('');
  // Menyimpan daftar ID soal yang sudah terjawab benar
  const [solvedIds, setSolvedIds] = useState([]);
  // Menyimpan status apakah seluruh soal pada level telah selesai
  const [isCompleted, setIsCompleted] = useState(false);

  // Menyimpan data dan koordinat kartu yang sedang ditarik melayang
  const [draggingItem, setDraggingItem] = useState(null);
  // Menyimpan referensi elemen DOM setiap baris slot jawaban
  const slotRefs = useRef([]);
  // Menyimpan metadata sementara saat interaksi drag berlangsung
  const dragMetaRef = useRef(null);

  // Mengambil ulang daftar soal setiap kali level aktif berubah
  useEffect(() => {
    async function fetchQuestions() {
      try {
        const res = await fetch(`${API_URL}/questions/${numericLevel}`);
        const data = await res.json();
        setQuestions(data);
        setCurrentIndex(0);
        setSlots(Array(totalSlots).fill(null));
        setSolvedIds([]);
        setAnswerStatus(null);
        setFeedback('');
        setIsCompleted(false);
      } catch (err) {
        setAnswerStatus('wrong');
        setFeedback('Gagal mengambil soal dari server.');
      }
    }
    fetchQuestions();
  }, [numericLevel, totalSlots]);

  // Mengambil data soal aktif dan membatasi tampilan kartu opsi sesuai level (5, 7, atau 9)
  const currentQuestion = questions[currentIndex];
  const visibleCards = (currentQuestion?.cards || []).slice(0, totalOptions);

  // Mendeteksi indeks slot jawaban yang berada tepat di bawah koordinat kursor
  const getHoveredSlotIndex = (clientX, clientY) => {
    for (let i = 0; i < totalSlots; i++) {
      const el = slotRefs.current[i];
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      if (
        clientX >= rect.left &&
        clientX <= rect.right &&
        clientY >= rect.top &&
        clientY <= rect.bottom
      ) {
        return i;
      }
    }
    return null;
  };

  // Menangani interaksi klik maupun drag-and-drop kartu mengikuti kursor
  const handlePointerDownCard = (e, card, fromSlotIndex = null) => {
    if (e.button !== undefined && e.button !== 0) return;
    e.preventDefault();

    const rect = e.currentTarget.getBoundingClientRect();
    const offsetX = e.clientX - rect.left;
    const offsetY = e.clientY - rect.top;

    dragMetaRef.current = {
      card,
      fromSlotIndex,
      startX: e.clientX,
      startY: e.clientY,
      offsetX,
      offsetY,
      width: rect.width,
      isDragging: false
    };

    const handlePointerMove = (moveEvent) => {
      const meta = dragMetaRef.current;
      if (!meta) return;

      const movedDistance = Math.hypot(
        moveEvent.clientX - meta.startX,
        moveEvent.clientY - meta.startY
      );

      if (!meta.isDragging && movedDistance > 5) {
        meta.isDragging = true;
      }

      if (meta.isDragging) {
        setDraggingItem({
          card: meta.card,
          fromSlotIndex: meta.fromSlotIndex,
          x: moveEvent.clientX - meta.offsetX,
          y: moveEvent.clientY - meta.offsetY,
          width: meta.width
        });

        const hoveredSlot = getHoveredSlotIndex(
          moveEvent.clientX,
          moveEvent.clientY
        );
        setDragOverSlot(hoveredSlot);
      }
    };

    const handlePointerUp = (upEvent) => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);

      const meta = dragMetaRef.current;
      dragMetaRef.current = null;
      setDraggingItem(null);
      setDragOverSlot(null);

      if (!meta) return;

      if (!meta.isDragging) {
        if (meta.fromSlotIndex !== null) {
          handleRemoveSlot(meta.fromSlotIndex);
        } else {
          handleTapCard(meta.card);
        }
        return;
      }

      const targetSlotIndex = getHoveredSlotIndex(
        upEvent.clientX,
        upEvent.clientY
      );

      setSlots((prevSlots) => {
        const updated = [...prevSlots];

        if (targetSlotIndex !== null) {
          if (meta.fromSlotIndex !== null) {
            const tempCard = updated[targetSlotIndex];
            updated[targetSlotIndex] = meta.card;
            updated[meta.fromSlotIndex] = tempCard;
          } else {
            if (updated.some((s) => s && s.id === meta.card.id)) return prevSlots;
            updated[targetSlotIndex] = meta.card;
          }
        } else if (meta.fromSlotIndex !== null) {
          updated[meta.fromSlotIndex] = null;
        }

        return updated;
      });

      setAnswerStatus(null);
      setFeedback('');
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
  };

  // Memindahkan kartu opsi ke slot kosong pertama saat diklik tunggal
  const handleTapCard = (card) => {
    setSlots((prev) => {
      if (prev.some((s) => s && s.id === card.id)) return prev;
      const emptyIdx = prev.findIndex((s) => s === null);
      if (emptyIdx === -1) return prev;
      const updated = [...prev];
      updated[emptyIdx] = card;
      return updated;
    });
    setAnswerStatus(null);
    setFeedback('');
  };

  // Mengeluarkan kartu dari indeks slot tertentu kembali ke panel opsi
  const handleRemoveSlot = (index) => {
    setSlots((prev) => {
      const updated = [...prev];
      updated[index] = null;
      return updated;
    });
    setAnswerStatus(null);
    setFeedback('');
  };

  // Memeriksa susunan jawaban ke backend dan mencatat skor murid jika benar
  const handleCheckAnswer = async () => {
    if (!currentQuestion) return;
    const selectedIds = slots.filter((s) => s !== null).map((s) => s.id);

    if (selectedIds.length < totalSlots) {
      setAnswerStatus('wrong');
      setFeedback(`Lengkapi ke-${totalSlots} kolom jawaban terlebih dahulu!`);
      return;
    }

    const res = await fetch(`${API_URL}/check-answer`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ questionId: currentQuestion.id, selectedIds })
    });
    const data = await res.json();
    setAnswerStatus(data.isCorrect ? 'correct' : 'wrong');
    setFeedback(data.isCorrect ? 'Jawaban Benar! Hebat!' : 'Kurang tepat, coba susun ulang!');

    if (data.isCorrect && !solvedIds.includes(currentQuestion.id)) {
      setSolvedIds([...solvedIds, currentQuestion.id]);
      try {
        await fetch(`${API_URL}/rankings/score`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ studentName: user?.name, level: numericLevel })
        });
      } catch (err) {
        console.error('Gagal mencatat skor murid:', err);
      }
    }
  };

  // Berpindah ke soal berikutnya atau menampilkan layar selesai
  const handleNextQuestion = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSlots(Array(totalSlots).fill(null));
      setAnswerStatus(null);
      setFeedback('');
    } else if (questions.length > 0) {
      setIsCompleted(true);
    }
  };

  // Kembali ke soal sebelumnya
  const handlePrevQuestion = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setSlots(Array(totalSlots).fill(null));
      setAnswerStatus(null);
      setFeedback('');
    }
  };

  // Menampilkan layar ucapan selamat apabila seluruh soal telah selesai
  if (isCompleted) {
    return (
      <section className="finish-bg">
        <div className="finish-content">
          <h1 className="finish-title">
            <span className="finish-title-accent">Selamat</span>
            <br />
            Kamu Sudah Selesai
          </h1>
          <div className="finish-btn-group">
            <button type="button" className="finish-btn" onClick={onBackMenu}>
              Main Menu
            </button>
            <button type="button" className="finish-btn" onClick={onOpenRanking}>
              Rangking
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="quiz-bg">
      <div className="quiz-container">
        {/* Baris atas penanda level, nomor soal, dan tombol kembali */}
        <div className="quiz-top-bar">
          <div className="quiz-top-badges">
            <span className="badge-level">level {numericLevel}</span>
            <span className="badge-soal">
              Soal {questions.length > 0 ? `${currentIndex + 1}` : 0}
            </span>
          </div>
          <button className="back-menu-btn" onClick={onBackMenu}>
            Pilih Level
          </button>
        </div>

        <div className="quiz-main-grid">
          {/* Kolom kiri: kotak pertanyaan, susunan slot jawaban, dan tombol cek */}
          <div className="quiz-left-col">
            <div className="prompt-box">
              <p>{currentQuestion ? currentQuestion.prompt : 'Memuat soal...'}</p>
            </div>

            <div className="slots-box">
              {slots.map((slotCard, index) => {
                const isBeingDraggedFromHere =
                  draggingItem && draggingItem.fromSlotIndex === index;

                return (
                  <div
                    key={index}
                    ref={(el) => (slotRefs.current[index] = el)}
                    className={`slot-row ${dragOverSlot === index ? 'drag-over' : ''}`}
                  >
                    <span className="slot-number">{index + 1}</span>
                    <div
                      className={`slot-fill ${slotCard ? 'filled' : ''} ${
                        isBeingDraggedFromHere ? 'dragging-source' : ''
                      }`}
                      onPointerDown={(e) =>
                        slotCard && handlePointerDownCard(e, slotCard, index)
                      }
                    >
                      {slotCard ? slotCard.text : ''}
                    </div>
                  </div>
                );
              })}
            </div>

            <button className="check-btn" onClick={handleCheckAnswer}>
              Cek Jawaban
            </button>

            {feedback && (
              <p className={`feedback-badge ${answerStatus === 'correct' ? 'correct' : 'wrong'}`}>
                {feedback}
              </p>
            )}
          </div>

          {/* Kolom kanan: daftar kartu opsi pilihan (5, 7, atau 9 kartu sesuai level) */}
          <div className={`quiz-right-col ${totalOptions > 5 ? 'many-options' : ''}`}>
            {visibleCards.map((card) => {
              const isUsed = slots.some((s) => s && s.id === card.id);
              const isBeingDragged =
                draggingItem &&
                draggingItem.fromSlotIndex === null &&
                draggingItem.card.id === card.id;

              return (
                <div
                  key={card.id}
                  className={`option-card ${isUsed ? 'used' : ''} ${
                    isBeingDragged ? 'dragging-source' : ''
                  }`}
                  onPointerDown={(e) => !isUsed && handlePointerDownCard(e, card, null)}
                >
                  {card.text}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Kartu melayang yang mengikuti posisi kursor saat ditarik */}
      {draggingItem && (
        <div
          className="floating-drag-card"
          style={{
            left: `${draggingItem.x}px`,
            top: `${draggingItem.y}px`,
            width: `${draggingItem.width}px`
          }}
        >
          {draggingItem.card.text}
        </div>
      )}

      {/* Tombol navigasi soal sebelumnya di pojok kiri bawah */}
      <button
        type="button"
        className={`corner-nav left ${currentIndex === 0 ? 'disabled' : ''}`}
        onClick={handlePrevQuestion}
        disabled={currentIndex === 0}
        title="Soal Sebelumnya"
      >
        <img src={nextArrowIcon} alt="Sebelumnya" className="arrow-img mirror" />
      </button>

      {/* Tombol navigasi soal berikutnya di pojok kanan bawah */}
      <button
        type="button"
        className="corner-nav right"
        onClick={handleNextQuestion}
        title={currentIndex >= questions.length - 1 ? 'Selesai' : 'Soal Berikutnya'}
      >
        <img src={nextArrowIcon} alt="Berikutnya" className="arrow-img" />
      </button>
    </section>
  );
}