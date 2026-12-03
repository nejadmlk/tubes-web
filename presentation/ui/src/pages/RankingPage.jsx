// Mengimpor React dan hook useState serta useEffect
import React, { useState, useEffect } from 'react';

// Mendefinisikan URL dasar API backend
const API_URL = 'http://localhost:5000/api';

// Komponen pembantu ikon mahkota SVG untuk podium
function CrownIcon({ color, className = '' }) {
  // Mengembalikan elemen vektor SVG mahkota
  return (
    // Kanvas SVG mahkota
    <svg className={`podium-crown ${className}`} viewBox="0 0 64 48">
      {/* Bentuk poligon mahkota lima titik */}
      <polygon
        // Koordinat titik-titik sudut mahkota
        points="4,8 18,24 32,6 46,24 60,8 54,42 10,42"
        // Warna isi mahkota sesuai peringkat
        fill={color}
        // Warna garis tepi hitam
        stroke="#000000"
        // Ketebalan garis tepi
        strokeWidth="3.5"
        // Membulatkan sudut pertemuan garis
        strokeLinejoin="round"
      // Menutup elemen poligon
      />
    {/* Menutup elemen SVG */}
    </svg>
  // Menutup return CrownIcon
  );
// Menutup komponen CrownIcon
}

// Mendeklarasikan komponen halaman Ranking
export default function RankingPage({ onBack }) {
  // State daftar data peringkat siswa
  const [rankings, setRankings] = useState([]);
  // State pilihan filter level aktif
  const [filterLevel, setFilterLevel] = useState('all');
  // State indikator proses pemuatan data
  const [loading, setLoading] = useState(true);

  // Efek memuat ulang data ranking saat filter berubah
  useEffect(() => {
    // Fungsi asinkron pengambil data ranking
    async function fetchRankings() {
      // Mengaktifkan indikator loading
      setLoading(true);
      // Memulai blok penanganan request ranking
      try {
        // Menyusun parameter query URL berdasarkan level
        const query = filterLevel === 'all' ? '' : `?level=${filterLevel}`;
        // Mengambil data peringkat dari backend
        const res = await fetch(`${API_URL}/rankings${query}`);
        // Menguraikan respons JSON dari server
        const data = await res.json();
        // Menyimpan array peringkat ke state
        setRankings(Array.isArray(data) ? data : []);
      // Menangkap error jika server gagal merespons
      } catch (err) {
        // Mengosongkan array peringkat saat error
        setRankings([]);
      // Blok yang selalu dijalankan setelah fetch
      } finally {
        // Menonaktifkan indikator loading
        setLoading(false);
      // Menutup blok finally
      }
    // Menutup fungsi fetchRankings
    }
    // Memanggil fungsi fetchRankings
    fetchRankings();
  // Menjalankan ulang efek jika filterLevel berubah
  }, [filterLevel]);

  // Mengambil data siswa peringkat ke-1
  const first = rankings[0] || null;
  // Mengambil data siswa peringkat ke-2
  const second = rankings[1] || null;
  // Mengambil data siswa peringkat ke-3
  const third = rankings[2] || null;
  // Mengambil sisa siswa peringkat ke-4 ke bawah
  const restList = rankings.slice(3);

  // Mengembalikan tampilan JSX halaman Ranking
  return (
    // Pembungkus utama halaman Ranking
    <section className="ranking-podium-bg">
      {/* Tombol Kembali di pojok kiri atas */}
      <button type="button" className="ranking-corner-back" onClick={onBack}>
        {/* Teks label Kembali */}
        Kembali
      {/* Menutup tombol Kembali */}
      </button>

      {/* Panel filter level vertikal di sisi kiri */}
      <aside className="ranking-side-filter" aria-label="Filter Tingkat Kesulitan">
        {/* Merender tombol-tombol filter level */}
        {[
          // Opsi filter gabungan semua level
          { label: 'Semua Level', value: 'all' },
          // Opsi filter khusus Level 1
          { label: 'Level 1', value: '1' },
          // Opsi filter khusus Level 2
          { label: 'Level 2', value: '2' },
          // Opsi filter khusus Level 3
          { label: 'Level 3', value: '3' }
        ].map((item) => (
          // Tombol pil filter tingkat kesulitan
          <button
            // Kunci unik nilai filter
            key={item.value}
            // Tipe elemen tombol biasa
            type="button"
            // Menandai tombol aktif dengan kelas active
            className={`ranking-filter-pill ${filterLevel === item.value ? 'active' : ''}`}
            // Mengubah filter level saat tombol diklik
            onClick={() => setFilterLevel(item.value)}
          // Menutup tag pembuka tombol filter
          >
            {/* Menampilkan teks label filter */}
            {item.label}
          {/* Menutup tombol filter */}
          </button>
        ))}
      {/* Menutup panel filter samping */}
      </aside>

      {/* Kontainer utama judul, podium, dan daftar peringkat */}
      <div className="ranking-main-center">
        {/* Judul besar halaman Ranking */}
        <h1 className="ranking-main-title">Ranking</h1>

        {/* Wadah sejajar tiga kolom podium */}
        <div className="podium-wrapper">
          {/* Kolom podium peringkat #2 (kiri) */}
          <div className="podium-col">
            {/* Baris mahkota perak dan nama juara #2 */}
            <div className="podium-label-row">
              {/* Ikon mahkota perak miring ke kiri */}
              <CrownIcon color="#CCCCCC" className="crown-left" />
              {/* Teks nama siswa peringkat #2 */}
              <span className="podium-name-header">
                {/* Menampilkan nama siswa atau tanda strip */}
                {second ? second.nama_murid : '-'}
              {/* Menutup teks nama */}
              </span>
            {/* Menutup baris label #2 */}
            </div>
            {/* Kotak podium perak peringkat #2 */}
            <div className="podium-box rank-2-box">
              {/* Mengecek ketersediaan data siswa #2 */}
              {second ? (
                // Fragment isi kotak podium #2
                <>
                  {/* Angka peringkat #2 */}
                  <span className="podium-inside-rank">#2</span>
                  {/* Kapsul skor poin siswa #2 */}
                  <span className="podium-student-score">{second.skor} points</span>
                {/* Menutup fragment podium #2 */}
                </>
              ) : (
                // Tanda strip jika slot #2 kosong
                <span className="podium-empty-slot">-</span>
              )}
            {/* Menutup kotak podium #2 */}
            </div>
          {/* Menutup kolom podium #2 */}
          </div>

          {/* Kolom podium peringkat #1 (tengah) */}
          <div className="podium-col">
            {/* Susunan vertikal mahkota emas dan nama juara #1 */}
            <div className="podium-label-col">
              {/* Ikon mahkota emas tegak */}
              <CrownIcon color="#F4C430" className="crown-center" />
              {/* Teks nama siswa peringkat #1 */}
              <span className="podium-name-header">
                {/* Menampilkan nama siswa atau tanda strip */}
                {first ? first.nama_murid : '-'}
              {/* Menutup teks nama */}
              </span>
            {/* Menutup susunan label #1 */}
            </div>
            {/* Kotak podium emas peringkat #1 */}
            <div className="podium-box rank-1-box">
              {/* Mengecek ketersediaan data siswa #1 */}
              {first ? (
                // Fragment isi kotak podium #1
                <>
                  {/* Angka peringkat #1 */}
                  <span className="podium-inside-rank">#1</span>
                  {/* Kapsul skor poin siswa #1 */}
                  <span className="podium-student-score">{first.skor} points</span>
                {/* Menutup fragment podium #1 */}
                </>
              ) : (
                // Tanda strip jika slot #1 kosong
                <span className="podium-empty-slot">-</span>
              )}
            {/* Menutup kotak podium #1 */}
            </div>
          {/* Menutup kolom podium #1 */}
          </div>

          {/* Kolom podium peringkat #3 (kanan) */}
          <div className="podium-col">
            {/* Baris nama juara #3 dan mahkota perunggu */}
            <div className="podium-label-row">
              {/* Teks nama siswa peringkat #3 */}
              <span className="podium-name-header">
                {/* Menampilkan nama siswa atau tanda strip */}
                {third ? third.nama_murid : '-'}
              {/* Menutup teks nama */}
              </span>
              {/* Ikon mahkota perunggu miring ke kanan */}
              <CrownIcon color="#D68846" className="crown-right" />
            {/* Menutup baris label #3 */}
            </div>
            {/* Kotak podium perunggu peringkat #3 */}
            <div className="podium-box rank-3-box">
              {/* Mengecek ketersediaan data siswa #3 */}
              {third ? (
                // Fragment isi kotak podium #3
                <>
                  {/* Angka peringkat #3 */}
                  <span className="podium-inside-rank">#3</span>
                  {/* Kapsul skor poin siswa #3 */}
                  <span className="podium-student-score">{third.skor} points</span>
                {/* Menutup fragment podium #3 */}
                </>
              ) : (
                // Tanda strip jika slot #3 kosong
                <span className="podium-empty-slot">-</span>
              )}
            {/* Menutup kotak podium #3 */}
            </div>
          {/* Menutup kolom podium #3 */}
          </div>
        {/* Menutup wadah podium */}
        </div>

        {/* Kartu daftar peringkat ke-4 dan seterusnya */}
        <div className="ranking-list-card">
          {/* Mengecek kondisi loading, kosong, atau ada data */}
          {loading ? (
            // Teks indikator sedang memuat data
            <p className="ranking-list-empty">Memuat data ranking...</p>
          ) : rankings.length === 0 ? (
            // Teks keterangan jika belum ada data nilai
            <p className="ranking-list-empty">Belum ada data nilai murid pada pilihan ini.</p>
          ) : restList.length === 0 ? (
            // Teks keterangan jika semua peserta masuk 3 besar
            <p className="ranking-list-empty">Semua peserta sudah tampil di podium 3 besar.</p>
          ) : (
            // Tabel daftar peringkat ke-4 ke bawah
            <table className="ranking-center-table">
              {/* Bagian kepala kolom tabel */}
              <thead>
                {/* Baris judul kolom tabel */}
                <tr>
                  {/* Kolom nomor peringkat */}
                  <th>Peringkat</th>
                  {/* Kolom nama siswa */}
                  <th>Nama</th>
                  {/* Kolom tingkat kesulitan */}
                  <th>Kesulitan</th>
                  {/* Kolom total skor nilai */}
                  <th>Total Nilai</th>
                {/* Menutup baris judul kolom */}
                </tr>
              {/* Menutup kepala tabel */}
              </thead>
              {/* Bagian isi baris data tabel */}
              <tbody>
                {/* Merender setiap baris siswa peringkat ke-4+ */}
                {restList.map((item, idx) => (
                  // Baris data siswa dengan kunci unik ID
                  <tr key={item.id}>
                    {/* Sel nomor peringkat mulai dari #4 */}
                    <td className="ranking-td-rank">#{idx + 4}</td>
                    {/* Sel nama siswa */}
                    <td className="ranking-td-name">{item.nama_murid}</td>
                    {/* Sel tingkat kesulitan level */}
                    <td>
                      {/* Lencana pil level */}
                      <span className="ranking-col-level">Level {item.level}</span>
                    {/* Menutup sel kesulitan */}
                    </td>
                    {/* Sel total skor poin */}
                    <td className="ranking-td-score">{item.skor} points</td>
                  {/* Menutup baris data siswa */}
                  </tr>
                ))}
              {/* Menutup bagian isi tabel */}
              </tbody>
            {/* Menutup tabel ranking */}
            </table>
          )}
        {/* Menutup kartu daftar peringkat */}
        </div>
      {/* Menutup kontainer utama tengah */}
      </div>
    {/* Menutup pembungkus halaman Ranking */}
    </section>
  // Menutup blok return JSX
  );
// Menutup komponen RankingPage
}