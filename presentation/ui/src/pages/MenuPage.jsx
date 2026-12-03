// Mengimpor pustaka React
import React from 'react';

// Mendeklarasikan komponen halaman Main Menu
export default function MenuPage({ onSelectLevel, onOpenRanking }) {
  // Mengembalikan tampilan JSX halaman Main Menu
  return (
    // Pembungkus utama halaman Main Menu
    <section className="menu-bg">
      {/* Kontainer judul dan tombol di tengah */}
      <div className="menu-content">
        {/* Judul besar aplikasi */}
        <h1 className="menu-title">
          {/* Baris pertama judul */}
          Project
          {/* Pemisah baris judul */}
          <br />
          {/* Baris kedua judul */}
          Monsakun
        {/* Menutup elemen judul */}
        </h1>

        {/* Subjudul instruksi pemilihan level */}
        <p className="menu-subtitle">Pilih Kesulitan</p>

        {/* Wadah vertikal kelompok tombol menu */}
        <div className="menu-btn-group">
          {/* Tombol pilih kesulitan Level 1 */}
          <button
            // Tipe elemen tombol biasa
            type="button"
            // Menerapkan kelas CSS tombol menu
            className="level-btn"
            // Memilih Level 1 saat diklik
            onClick={() => onSelectLevel(1)}
          // Menutup tag pembuka tombol
          >
            {/* Teks label Level 1 */}
            Level 1
          {/* Menutup tombol Level 1 */}
          </button>

          {/* Tombol pilih kesulitan Level 2 */}
          <button
            // Tipe elemen tombol biasa
            type="button"
            // Menerapkan kelas CSS tombol menu
            className="level-btn"
            // Memilih Level 2 saat diklik
            onClick={() => onSelectLevel(2)}
          // Menutup tag pembuka tombol
          >
            {/* Teks label Level 2 */}
            Level 2
          {/* Menutup tombol Level 2 */}
          </button>

          {/* Tombol pilih kesulitan Level 3 */}
          <button
            // Tipe elemen tombol biasa
            type="button"
            // Menerapkan kelas CSS tombol menu
            className="level-btn"
            // Memilih Level 3 saat diklik
            onClick={() => onSelectLevel(3)}
          // Menutup tag pembuka tombol
          >
            {/* Teks label Level 3 */}
            Level 3
          {/* Menutup tombol Level 3 */}
          </button>

          {/* Tombol navigasi ke halaman Ranking */}
          <button
            // Tipe elemen tombol biasa
            type="button"
            // Menerapkan kelas CSS tombol menu
            className="level-btn"
            // Membuka halaman Ranking saat diklik
            onClick={onOpenRanking}
          // Menutup tag pembuka tombol
          >
            {/* Teks label Lihat Ranking */}
            Lihat Ranking
          {/* Menutup tombol Lihat Ranking */}
          </button>
        {/* Menutup wadah tombol menu */}
        </div>
      {/* Menutup kontainer utama menu */}
      </div>
    {/* Menutup pembungkus halaman Main Menu */}
    </section>
  // Menutup blok return JSX
  );
// Menutup komponen MainMenuPage
}