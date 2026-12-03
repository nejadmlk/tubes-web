// Mengimpor React dan hook useState
import React, { useState } from 'react';
// Mengimpor file stylesheet utama aplikasi
import './App.css';
// Mengimpor komponen halaman Login
import LoginPage from './pages/LoginPage';
// Mengimpor komponen halaman Menu Utama
import MenuPage from './pages/MenuPage';
// Mengimpor komponen halaman Pengerjaan Soal
import SoalPage from './pages/SoalPage';
// Mengimpor komponen halaman Admin Guru
import AdminPage from './pages/AdminPage';
// Mengimpor komponen halaman Peringkat Ranking
import RankingPage from './pages/RankingPage';

// Mendeklarasikan komponen root utama aplikasi
export default function App() {
  // State untuk mengatur halaman yang sedang aktif ditampilkan
  const [page, setPage] = useState('login');
  // State untuk menyimpan data pengguna yang sedang login
  const [user, setUser] = useState(null);
  // State untuk menyimpan tingkat level soal yang dipilih
  const [selectedLevel, setSelectedLevel] = useState(1);

  // Fungsi handler saat proses login berhasil
  const handleLoginSuccess = (userData) => {
    // Menyimpan data pengguna ke state user
    setUser(userData);
    // Mengarahkan ke halaman admin jika guru atau menu jika murid
    setPage(userData.role === 'teacher' ? 'admin' : 'menu');
  // Menutup fungsi handleLoginSuccess
  };

  // Fungsi handler saat murid memilih tingkat kesulitan level
  const handleSelectLevel = (level) => {
    // Menyimpan level yang dipilih ke state
    setSelectedLevel(level);
    // Berpindah tampilan ke halaman pengerjaan soal
    setPage('soal');
  // Menutup fungsi handleSelectLevel
  };

  // Fungsi handler saat pengguna keluar (logout) dari aplikasi
  const handleLogout = () => {
    // Menghapus data pengguna yang aktif
    setUser(null);
    // Mengembalikan tampilan ke halaman login
    setPage('login');
  // Menutup fungsi handleLogout
  };

  // Mengembalikan struktur tampilan JSX berdasarkan halaman aktif
  return (
    // Pembungkus Fragment utama komponen App
    <>
      {/* Menampilkan halaman Login jika state page bernilai 'login' */}
      {page === 'login' && <LoginPage onLoginSuccess={handleLoginSuccess} />}
      {/* Mengecek jika halaman aktif adalah 'menu' */}
      {page === 'menu' && (
        // Merender komponen MenuPage dengan props navigasi
        <MenuPage
          // Meneruskan handler pemilihan level soal
          onSelectLevel={handleSelectLevel}
          // Meneruskan handler navigasi ke halaman ranking
          onOpenRanking={() => setPage('ranking')}
        // Menutup komponen MenuPage
        />
      // Menutup blok kondisi halaman menu
      )}
      {/* Mengecek jika halaman aktif adalah 'soal' */}
      {page === 'soal' && (
        // Merender komponen SoalPage dengan props level dan user
        <SoalPage
          // Meneruskan level kesulitan yang dipilih
          level={selectedLevel}
          // Meneruskan data pengguna yang sedang login
          user={user}
          // Meneruskan handler kembali ke menu utama
          onBackMenu={() => setPage('menu')}
          // Meneruskan handler navigasi ke halaman ranking
          onOpenRanking={() => setPage('ranking')}
        // Menutup komponen SoalPage
        />
      // Menutup blok kondisi halaman soal
      )}
      {/* Mengecek jika halaman aktif adalah 'admin' */}
      {page === 'admin' && (
        // Merender komponen AdminPage dengan props admin
        <AdminPage
          // Meneruskan data admin yang sedang login
          user={user}
          // Meneruskan handler navigasi ke halaman ranking
          onOpenRanking={() => setPage('ranking')}
          // Meneruskan handler keluar ke halaman login
          onLogout={handleLogout}
        // Menutup komponen AdminPage
        />
      // Menutup blok kondisi halaman admin
      )}
      {/* Mengecek jika halaman aktif adalah 'ranking' */}
      {page === 'ranking' && (
        // Merender komponen RankingPage dengan tombol kembali dinamis
        <RankingPage
          // Mengarahkan kembali ke admin jika guru atau menu jika murid
          onBack={() => setPage(user?.role === 'teacher' ? 'admin' : 'menu')}
        // Menutup komponen RankingPage
        />
      // Menutup blok kondisi halaman ranking
      )}
    {/* Menutup Fragment utama */}
    </>
  // Menutup blok return JSX
  );
// Menutup komponen App
}