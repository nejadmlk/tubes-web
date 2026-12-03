// Mengimpor React dan hook useState
import React, { useState } from 'react';

// Mendefinisikan URL dasar API backend
const API_URL = 'http://localhost:5000/api';

// Mendeklarasikan komponen halaman Login
export default function LoginPage({ onLoginSuccess }) {
  // State untuk peran pengguna (murid/guru)
  const [role, setRole] = useState('student');
  // State untuk input nama pengguna
  const [name, setName] = useState('');
  // State untuk input kata sandi
  const [password, setPassword] = useState('');
  // State untuk visibilitas karakter password
  const [showPassword, setShowPassword] = useState(false);
  // State untuk menyimpan pesan error
  const [error, setError] = useState('');

  // Fungsi handler saat form login dikirim
  const handleSubmit = async (e) => {
    // Mencegah reload halaman bawaan form
    e.preventDefault();
    // Menghapus pesan error sebelumnya
    setError('');

    // Mengecek jika nama atau password kosong
    if (!name.trim() || !password.trim()) {
      // Menampilkan pesan peringatan input kosong
      setError('Nama dan password wajib diisi!');
      // Menghentikan eksekusi fungsi
      return;
    }

    // Memulai blok penanganan request API
    try {
      // Mengirim request POST ke endpoint /api/login sesuai authRoutes.js
      const res = await fetch(`${API_URL}/login`, {
        // Menentukan metode HTTP POST
        method: 'POST',
        // Mengatur header format JSON
        headers: { 'Content-Type': 'application/json' },
        // Mengirim payload nama, password, dan peran pengguna
        body: JSON.stringify({ name: name.trim(), password, role })
      });
      // Menguraikan respons JSON dari server
      const data = await res.json();

      // Mengecek jika status HTTP gagal
      if (!res.ok) {
        // Menampilkan pesan gagal dari server
        setError(data.message || 'Login gagal, periksa kembali data Anda.');
        // Menghentikan proses login
        return;
      }

      // Mengirim data user berhasil login ke induk
      onLoginSuccess(data.user || { name: name.trim(), role });
    } catch (err) {
      // Menampilkan pesan gangguan koneksi
      setError('Tidak dapat terhubung ke server backend.');
    }
  };

  // Mengembalikan tampilan JSX halaman Login
  return (
    // Pembungkus utama halaman login
    <section className="login-bg">
      {/* Kartu kontainer utama di tengah layar */}
      <div className="login-inner-card">
        {/* Judul dinamis sesuai peran guru/murid */}
        <h1 className="login-title">
          {role === 'teacher' ? 'Welcome Back !' : 'Welcome'}
        </h1>

        {/* Form input kredensial login */}
        <form className="login-fields-box" onSubmit={handleSubmit}>
          {/* Kolom input nama pengguna */}
          <input
            type="text"
            className="login-input"
            placeholder="Nama"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          {/* Pembungkus kolom password dan ikon mata */}
          <div className="password-wrapper">
            {/* Kolom input kata sandi */}
            <input
              type={showPassword ? 'text' : 'password'}
              className="login-input"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {/* Tombol ikon mata pengintip password */}
            <button
              type="button"
              className="toggle-password-btn"
              onClick={() => setShowPassword(!showPassword)}
              aria-label="Tampilkan atau sembunyikan password"
            >
              {/* Mengecek status visibilitas password */}
              {showPassword ? (
                // Ikon SVG mata tertutup saat password terlihat
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  {/* Garis lengkung kelopak mata bagian bawah */}
                  <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                  {/* Garis lengkung kelopak mata bagian atas */}
                  <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                  {/* Garis diagonal mencoret ikon mata */}
                  <line x1="1" y1="1" x2="23" y2="23" />
                </svg>
              ) : (
                // Ikon SVG mata terbuka saat password disembunyikan
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  {/* Garis lengkung kelopak mata */}
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  {/* Lingkaran pupil mata */}
                  <circle cx="12" cy="12" r="3" />
                </svg>
              )}
            </button>
          </div>

          {/* Tautan pengalih peran antara Murid dan Guru */}
          {role === 'student' ? (
            <p className="switch-role-text">
              Kalian adalah Guru?{' '}
              <span onClick={() => { setRole('teacher'); setError(''); }}>
                Login
              </span>
            </p>
          ) : (
            <p className="switch-role-text">
              Bukan Guru?{' '}
              <span onClick={() => { setRole('student'); setError(''); }}>
                Kembali ke Murid
              </span>
            </p>
          )}

          {/* Menampilkan pesan error jika ada */}
          {error && <p className="error-text">{error}</p>}

          {/* Tombol kirim formulir login */}
          <button type="submit" className="login-btn">
            Masuk
          </button>
        </form>
      </div>
    </section>
  );
}