// Mengimpor React serta hook useState
import React, { useState } from 'react';

// Mendefinisikan URL dasar server backend Node.js
const API_URL = 'http://localhost:5000/api';

// Menentukan jumlah kolom pilihan berdasarkan level (Level 1: 5, Level 2: 7, Level 3: 9)
const getOptionCountByLevel = (lvl) => {
  const num = Number(lvl);
  if (num === 2) return 7;
  if (num === 3) return 9;
  return 5;
};

// Menentukan jumlah slot kunci jawaban berdasarkan level (Level 1: 3, Level 2: 4, Level 3: 5)
const getSlotCountByLevel = (lvl) => {
  const num = Number(lvl);
  if (num === 2) return 4;
  if (num === 3) return 5;
  return 3;
};

// Mendefinisikan komponen halaman Admin Guru untuk input soal
export default function AdminPage({ user, onOpenRanking, onLogout, onBackMenu }) {
  // Menyimpan pilihan tingkat kesulitan level soal ('1', '2', atau '3')
  const [levelInput, setLevelInput] = useState('1');
  // Menyimpan input teks pertanyaan soal
  const [prompt, setPrompt] = useState('');
  // Menyimpan array teks pilihan jawaban sesuai jumlah opsi level aktif
  const [options, setOptions] = useState(Array(5).fill(''));
  // Menyimpan input urutan kode kunci jawaban
  const [answerKey, setAnswerKey] = useState('');
  // Menyimpan pesan status keberhasilan atau kegagalan simpan
  const [statusMessage, setStatusMessage] = useState('');
  // Menyimpan penanda apakah pesan status berupa error
  const [isError, setIsError] = useState(false);

  // Mengubah level sekaligus menyesuaikan jumlah kolom pilihan (5, 7, atau 9)
  const handleLevelChange = (newLevel) => {
    setLevelInput(newLevel);
    const targetCount = getOptionCountByLevel(newLevel);

    setOptions((prev) => {
      const resized = Array(targetCount).fill('');
      for (let i = 0; i < Math.min(prev.length, targetCount); i++) {
        resized[i] = prev[i];
      }
      return resized;
    });
  };

  // Memperbarui teks pilihan pada indeks C1 sampai C9
  const handleOptionChange = (index, value) => {
    const updated = [...options];
    updated[index] = value;
    setOptions(updated);
  };

  // Memvalidasi form dan menyimpan soal baru ke database melalui API
  const handleSubmitQuestion = async (e) => {
    e.preventDefault();
    setStatusMessage('');
    setIsError(false);

    const parsedLevel = Number(levelInput);
    const expectedOptions = getOptionCountByLevel(parsedLevel);
    const expectedSlots = getSlotCountByLevel(parsedLevel);

    if (![1, 2, 3].includes(parsedLevel)) {
      setIsError(true);
      setStatusMessage('Pilih tingkat kesulitan Level 1, 2, atau 3.');
      return;
    }

    if (!prompt.trim() || options.some((opt) => !opt.trim()) || !answerKey.trim()) {
      setIsError(true);
      setStatusMessage(`Lengkapi Soal, seluruh Kolom 1–${expectedOptions}, dan Kunci jawaban!`);
      return;
    }

    const cards = options.map((text, idx) => ({
      id: `C${idx + 1}`,
      text: text.trim()
    }));

    // Mengekstrak kode kartu C1–C9 dari teks kunci jawaban
    const matches = answerKey.toUpperCase().match(/C[1-9]/g);
    const hasOutOfRangeCode = matches?.some(
      (code) => Number(code.replace('C', '')) > expectedOptions
    );

    if (!matches || matches.length !== expectedSlots || hasOutOfRangeCode) {
      const sampleKey = Array.from({ length: expectedSlots }, (_, i) => `C${i + 1}`).join('');
      setIsError(true);
      setStatusMessage(
        `Kunci jawaban Level ${parsedLevel} harus ${expectedSlots} kartu dari C1–C${expectedOptions} (Contoh : ${sampleKey}).`
      );
      return;
    }

    try {
      const res = await fetch(`${API_URL}/questions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          level: parsedLevel,
          prompt: prompt.trim(),
          cards,
          valid_combinations: [matches],
          validCombinations: [matches]
        })
      });

      const data = await res.json();
      if (!res.ok) {
        setIsError(true);
        setStatusMessage(data.message || 'Gagal menyimpan soal baru.');
        return;
      }

      setIsError(false);
      setStatusMessage('Soal berhasil disimpan ke database!');
      setPrompt('');
      setOptions(Array(expectedOptions).fill(''));
      setAnswerKey('');
    } catch (err) {
      setIsError(true);
      setStatusMessage('Terjadi kesalahan koneksi ke server.');
    }
  };

  // Menangani tombol keluar dari halaman admin
  const handleExit = () => {
    if (typeof onLogout === 'function') {
      onLogout();
    } else if (typeof onBackMenu === 'function') {
      onBackMenu();
    }
  };

  // Contoh placeholder dinamis kunci jawaban sesuai level terpilih
  const keyPlaceholder =
    levelInput === '1'
      ? 'Contoh : C1C2C3'
      : levelInput === '2'
      ? 'Contoh : C1C2C3C4'
      : 'Contoh : C1C2C3C4C5';

  return (
    <section className="admin-layout-bg">
      {/* Bilah samping (sidebar) navigasi kiri Admin */}
      <aside className="admin-sidebar">
        <div className="admin-sidebar-top">
          <h1 className="admin-sidebar-title">
            Welcome
            <br />
            {user?.name || 'Admin'}!
          </h1>
        </div>

        <nav className="admin-nav-list">
          <button type="button" className="admin-nav-btn active">
            Input
          </button>
          <button
            type="button"
            className="admin-nav-btn"
            onClick={onOpenRanking}
          >
            Ranking
          </button>
        </nav>

        <button
          type="button"
          className="admin-nav-btn"
          onClick={handleExit}
        >
          Keluar
        </button>
      </aside>

      {/* Kartu utama form input soal di sisi kanan */}
      <div className="admin-main-wrap">
        <div className="admin-main-card">
          <form className="admin-pill-form" onSubmit={handleSubmitQuestion}>
            {/* Pilihan dropdown Level 1 sampai Level 3 */}
            <div className="admin-field-group">
              <label className="admin-field-label">Level</label>
              <select
                className="admin-pill-input admin-pill-select"
                value={levelInput}
                onChange={(e) => handleLevelChange(e.target.value)}
              >
                <option value="1">Level 1 (5 Pilihan - 3 Jawaban)</option>
                <option value="2">Level 2 (7 Pilihan - 4 Jawaban)</option>
                <option value="3">Level 3 (9 Pilihan - 5 Jawaban)</option>
              </select>
            </div>

            <div className="admin-field-group">
              <label className="admin-field-label">Soal</label>
              <input
                type="text"
                className="admin-pill-input"
                placeholder="soal"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
              />
            </div>

            {/* Daftar kolom input pilihan jawaban dinamis (5, 7, atau 9 kolom) */}
            <div className="admin-field-group">
              <label className="admin-field-label">Pilihan</label>
              <div className="admin-options-list">
                {options.map((optValue, idx) => (
                  <div key={idx} className="admin-option-row">
                    <span className="admin-code-pill">C{idx + 1}</span>
                    <input
                      type="text"
                      className="admin-pill-input"
                      placeholder={`Kolom ${idx + 1}`}
                      value={optValue}
                      onChange={(e) => handleOptionChange(idx, e.target.value)}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="admin-field-group">
              <label className="admin-field-label">Kunci jawaban</label>
              <input
                type="text"
                className="admin-pill-input"
                placeholder={keyPlaceholder}
                value={answerKey}
                onChange={(e) => setAnswerKey(e.target.value)}
              />
            </div>

            {statusMessage && (
              <p className={`admin-status-text ${isError ? 'error' : ''}`}>
                {statusMessage}
              </p>
            )}

            <div className="admin-submit-wrap">
              <button type="submit" className="admin-submit-btn">
                Submit
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}