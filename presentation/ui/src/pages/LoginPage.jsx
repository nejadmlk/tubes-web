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
    // Menutup blok validasi input kosong
    }

    // Memulai blok penanganan request API
    try {
      // Mengirim request POST ke endpoint /api/login
      const res = await fetch(`${API_URL}/login`, {
        // Menentukan metode HTTP POST
        method: 'POST',
        // Mengatur header format JSON
        headers: { 'Content-Type': 'application/json' },
        // Mengirim payload nama, password, dan peran pengguna
        body: JSON.stringify({ name: name.trim(), password, role })
      // Menutup pemanggilan fetch
      });
      // Menguraikan respons JSON dari server
      const data = await res.json();

      // Mengecek jika status HTTP gagal
      if (!res.ok) {
        // Menampilkan pesan gagal dari server
        setError(data.message || 'Login gagal, periksa kembali data Anda.');
        // Menghentikan proses login
        return;
      // Menutup blok pengecekan status gagal
      }

      // Mengirim data user berhasil login ke induk
      onLoginSuccess(data.user || { name: name.trim(), role });
    // Menangkap error jika server tidak terhubung
    } catch (err) {
      // Menampilkan pesan gangguan koneksi
      setError('Tidak dapat terhubung ke server backend.');
    // Menutup blok catch
    }
  // Menutup fungsi handleSubmit
  };

  // Mengembalikan tampilan JSX halaman Login
  return (
    // Pembungkus utama halaman login
    <section className="login-bg">
      {/* Kartu kontainer utama di tengah layar */}
      <div className="login-inner-card">
        {/* Judul dinamis sesuai peran guru/murid */}
        <h1 className="login-title">
          {/* Menampilkan teks judul halaman */}
          {role === 'teacher' ? 'Welcome Back !' : 'Welcome'}
        {/* Menutup elemen judul */}
        </h1>

        {/* Form input kredensial login */}
        <form className="login-fields-box" onSubmit={handleSubmit}>
          {/* Kolom input nama pengguna */}
          <input
            // Menentukan tipe input teks
            type="text"
            // Menerapkan kelas CSS input
            className="login-input"
            // Teks petunjuk placeholder
            placeholder="Nama"
            // Mengikat nilai dengan state name
            value={name}
            // Memperbarui state name saat diketik
            onChange={(e) => setName(e.target.value)}
          // Menutup elemen input nama
          />

          {/* Pembungkus kolom password dan ikon mata */}
          <div className="password-wrapper">
            {/* Kolom input kata sandi */}
            <input
              // Mengubah tipe antara text dan password
              type={showPassword ? 'text' : 'password'}
              // Menerapkan kelas CSS input
              className="login-input"
              // Teks petunjuk placeholder
              placeholder="Password"
              // Mengikat nilai dengan state password
              value={password}
              // Memperbarui state password saat diketik
              onChange={(e) => setPassword(e.target.value)}
            // Menutup elemen input password
            />
            {/* Tombol ikon mata pengintip password */}
            <button
              // Tipe button agar tidak submit form
              type="button"
              // Kelas CSS posisi ikon mata
              className="toggle-password-btn"
              // Membalik status visibilitas password
              onClick={() => setShowPassword(!showPassword)}
              // Label aksesibilitas tombol
              aria-label="Tampilkan atau sembunyikan password"
            // Menutup tag pembuka tombol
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
                {/* Menutup SVG mata tertutup */}
                </svg>
              // Cabang saat password disembunyikan
              ) : (
                // Ikon SVG mata terbuka saat password disembunyikan
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  {/* Garis lengkung kelopak mata */}
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  {/* Lingkaran pupil mata */}
                  <circle cx="12" cy="12" r="3" />
                {/* Menutup SVG mata terbuka */}
                </svg>
              // Menutup ekspresi kondisional ikon mata
              )}
            {/* Menutup tombol ikon mata */}
            </button>
          {/* Menutup pembungkus password */}
          </div>

          {/* Mengecek peran untuk menampilkan tautan pengalih */}
          {role === 'student' ? (
            // Paragraf pengalih ke login guru
            <p className="switch-role-text">
              {/* Teks pertanyaan untuk guru */}
              Kalian adalah Guru?{' '}
              {/* Tautan klik pindah ke peran guru */}
              <span onClick={() => { setRole('teacher'); setError(''); }}>
                {/* Teks tautan Login */}
                Login
              {/* Menutup span tautan */}
              </span>
            {/* Menutup paragraf pengalih peran */}
            </p>
          // Cabang alternatif saat peran adalah guru
          ) : (
            // Paragraf pengalih kembali ke murid
            <p className="switch-role-text">
              {/* Teks pertanyaan kembali ke murid */}
              Bukan Guru?{' '}
              {/* Tautan klik pindah ke peran murid */}
              <span onClick={() => { setRole('student'); setError(''); }}>
                {/* Teks tautan Kembali ke Murid */}
                Kembali ke Murid
              {/* Menutup span tautan */}
              </span>
            {/* Menutup paragraf pengalih peran */}
            </p>
          // Menutup ekspresi kondisional pengalih peran
          )}

          {/* Menampilkan pesan error jika ada */}
          {error && <p className="error-text">{error}</p>}

          {/* Tombol kirim formulir login */}
          <button type="submit" className="login-btn">
            {/* Teks label tombol Masuk */}
            Masuk
          {/* Menutup tombol Masuk */}
          </button>
        {/* Menutup elemen form */}
        </form>
      {/* Menutup kartu utama */}
      </div>
    {/* Menutup pembungkus halaman login */}
    </section>
  // Menutup blok return JSX
  );
// Menutup komponen LoginPage
}