-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Waktu pembuatan: 01 Des 2026 pada 12.10
-- Versi server: 10.4.32-MariaDB
-- Versi PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `monsakun_db`
--

-- --------------------------------------------------------

--
-- Struktur dari tabel `questions`
--

CREATE TABLE `questions` (
  `id` int(11) NOT NULL,
  `grade` tinyint(4) NOT NULL DEFAULT 4,
  `level` tinyint(4) NOT NULL,
  `prompt` text NOT NULL,
  `cards` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL CHECK (json_valid(`cards`)),
  `valid_combinations` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL CHECK (json_valid(`valid_combinations`))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `questions`
--

INSERT INTO `questions` (`id`, `grade`, `level`, `prompt`, `cards`, `valid_combinations`) VALUES
(1, 4, 1, 'Rina memiliki 6 apel merah lalu ibu memberinya 4 apel lagi. Berapa jumlah apel Rina sekarang?', '[{\"id\":\"C1\",\"text\":\"Ada 6 apel merah\"},{\"id\":\"C2\",\"text\":\"Ditambah 4 apel lagi\"},{\"id\":\"C3\",\"text\":\"Total apel Rina adalah 10\"},{\"id\":\"C4\",\"text\":\"Ada 5 kelereng biru\"},{\"id\":\"C5\",\"text\":\"Hilang 2 kelereng kaca\"}]', '[[\"C1\",\"C2\",\"C3\"],[\"C2\",\"C1\",\"C3\"]]'),
(2, 4, 1, 'Di keranjang ada 12 buah jeruk, lalu 5 jeruk dimakan adik. Berapa sisa jeruk di keranjang?', '[{\"id\":\"C1\",\"text\":\"Mula-mula ada 12 jeruk\"},{\"id\":\"C2\",\"text\":\"Dimakan adik 5 jeruk\"},{\"id\":\"C3\",\"text\":\"Sisa jeruk tinggal 7 buah\"},{\"id\":\"C4\",\"text\":\"Beli 4 pensil warna\"},{\"id\":\"C5\",\"text\":\"Total penghapus ada 8\"}]', '[[\"C1\",\"C2\",\"C3\"]]'),
(3, 4, 1, 'Budi memetik 8 mangga di kebun dan ayah memetik 7 mangga. Berapa banyak mangga mereka berdua?', '[{\"id\":\"C1\",\"text\":\"Budi memetik 8 mangga\"},{\"id\":\"C2\",\"text\":\"Ayah memetik 7 mangga\"},{\"id\":\"C3\",\"text\":\"Jumlah mangga semuanya 15\"},{\"id\":\"C4\",\"text\":\"Ada 9 buku cerita\"},{\"id\":\"C5\",\"text\":\"Dipinjam teman 3 buku\"}]', '[[\"C1\",\"C2\",\"C3\"],[\"C2\",\"C1\",\"C3\"]]'),
(4, 4, 1, 'Di piring tersedia 15 potong kue bolu, lalu tamu memakan 6 potong. Berapa kue bolu yang tersisa?', '[{\"id\":\"C1\",\"text\":\"Tersedia 15 potong kue bolu\"},{\"id\":\"C2\",\"text\":\"Dimakan tamu 6 potong\"},{\"id\":\"C3\",\"text\":\"Sisa kue bolu adalah 9\"},{\"id\":\"C4\",\"text\":\"Ada 10 balon merah\"},{\"id\":\"C5\",\"text\":\"Meletus 3 balon kuning\"}]', '[[\"C1\",\"C2\",\"C3\"]]'),
(5, 4, 1, 'Siti menanam 9 bunga mawar di pagi hari dan 6 bunga mawar di sore hari. Berapa total bunga mawar Siti?', '[{\"id\":\"C1\",\"text\":\"Pagi menanam 9 bunga mawar\"},{\"id\":\"C2\",\"text\":\"Sore menanam 6 bunga mawar\"},{\"id\":\"C3\",\"text\":\"Total bunga mawar ada 15\"},{\"id\":\"C4\",\"text\":\"Ada 7 ekor ikan mas\"},{\"id\":\"C5\",\"text\":\"Diberi makan 2 pelet\"}]', '[[\"C1\",\"C2\",\"C3\"],[\"C2\",\"C1\",\"C3\"]]'),
(6, 4, 1, 'Di rak toko ada 18 kotak susu, kemudian terjual 9 kotak susu. Berapa kotak susu yang belum terjual?', '[{\"id\":\"C1\",\"text\":\"Stok awal 18 kotak susu\"},{\"id\":\"C2\",\"text\":\"Terjual sebanyak 9 kotak\"},{\"id\":\"C3\",\"text\":\"Sisa kotak susu ada 9\"},{\"id\":\"C4\",\"text\":\"Ada 11 mobil mainan\"},{\"id\":\"C5\",\"text\":\"Rusak 4 roda mainan\"}]', '[[\"C1\",\"C2\",\"C3\"]]'),
(7, 4, 1, 'Dodi mengumpulkan 11 stroberi dan kakaknya memberi 8 stroberi lagi. Berapa jumlah stroberi Dodi?', '[{\"id\":\"C1\",\"text\":\"Dodi punya 11 stroberi\"},{\"id\":\"C2\",\"text\":\"Kakak memberi 8 stroberi\"},{\"id\":\"C3\",\"text\":\"Jumlah stroberi menjadi 19\"},{\"id\":\"C4\",\"text\":\"Ada 6 topi pramuka\"},{\"id\":\"C5\",\"text\":\"Hilang 1 topi sekolah\"}]', '[[\"C1\",\"C2\",\"C3\"],[\"C2\",\"C1\",\"C3\"]]'),
(8, 4, 1, 'Di atas meja ada 20 butir telur ayam, lalu 7 butir digunakan untuk membuat roti. Berapa sisa telur ayam?', '[{\"id\":\"C1\",\"text\":\"Ada 20 butir telur ayam\"},{\"id\":\"C2\",\"text\":\"Dipakai masak 7 butir\"},{\"id\":\"C3\",\"text\":\"Sisa telur tinggal 13 butir\"},{\"id\":\"C4\",\"text\":\"Ada 14 kelereng hijau\"},{\"id\":\"C5\",\"text\":\"Ditambah 5 kelereng putih\"}]', '[[\"C1\",\"C2\",\"C3\"]]'),
(9, 4, 1, 'Lani membeli 13 pisang di pasar dan nenek memberinya 7 pisang lagi. Berapa seluruh pisang Lani?', '[{\"id\":\"C1\",\"text\":\"Lani membeli 13 pisang\"},{\"id\":\"C2\",\"text\":\"Nenek memberi 7 pisang\"},{\"id\":\"C3\",\"text\":\"Seluruh pisang Lani ada 20\"},{\"id\":\"C4\",\"text\":\"Ada 8 penggaris kayu\"},{\"id\":\"C5\",\"text\":\"Patah 2 penggaris plastik\"}]', '[[\"C1\",\"C2\",\"C3\"],[\"C2\",\"C1\",\"C3\"]]'),
(10, 4, 1, 'Dalam kotak bekal ada 16 potong semangka, lalu 9 potong dibagikan ke teman. Berapa sisa semangka sekarang?', '[{\"id\":\"C1\",\"text\":\"Awalnya ada 16 potong semangka\"},{\"id\":\"C2\",\"text\":\"Dibagikan ke teman 9 potong\"},{\"id\":\"C3\",\"text\":\"Sisa semangka adalah 7 potong\"},{\"id\":\"C4\",\"text\":\"Ada 12 kartu bergambar\"},{\"id\":\"C5\",\"text\":\"Ditambah 3 stiker bintang\"}]', '[[\"C1\",\"C2\",\"C3\"]]'),
(11, 4, 2, 'Ibu membeli 4 kantong apel, setiap kantong berisi 5 apel. Berapa jumlah seluruh apel yang dibeli ibu?', '[{\"id\":\"C1\",\"text\":\"Ada 4 kantong apel\"},{\"id\":\"C2\",\"text\":\"Tiap kantong berisi 5 apel\"},{\"id\":\"C3\",\"text\":\"Total apel adalah 4 x 5 = 20\"},{\"id\":\"C4\",\"text\":\"Ada 3 kotak kelereng\"},{\"id\":\"C5\",\"text\":\"Sisa kelereng tinggal 6\"}]', '[[\"C1\",\"C2\",\"C3\"],[\"C2\",\"C1\",\"C3\"]]'),
(12, 4, 2, 'Sebanyak 24 permen dibagikan sama rata kepada 6 anak. Berapa permen yang diterima setiap anak?', '[{\"id\":\"C1\",\"text\":\"Tersedia 24 buah permen\"},{\"id\":\"C2\",\"text\":\"Dibagi rata ke 6 anak\"},{\"id\":\"C3\",\"text\":\"Tiap anak dapat 24 : 6 = 4\"},{\"id\":\"C4\",\"text\":\"Ada 5 ikat bayam\"},{\"id\":\"C5\",\"text\":\"Total wortel ada 15\"}]', '[[\"C1\",\"C2\",\"C3\"]]'),
(13, 4, 2, 'Di kelas ada 6 baris meja, setiap baris terdiri dari 4 meja. Berapa jumlah seluruh meja di kelas?', '[{\"id\":\"C1\",\"text\":\"Terdapat 6 baris meja\"},{\"id\":\"C2\",\"text\":\"Setiap baris ada 4 meja\"},{\"id\":\"C3\",\"text\":\"Total meja adalah 6 x 4 = 24\"},{\"id\":\"C4\",\"text\":\"Ada 7 botol sirup\"},{\"id\":\"C5\",\"text\":\"Tumpah 2 gelas air\"}]', '[[\"C1\",\"C2\",\"C3\"],[\"C2\",\"C1\",\"C3\"]]'),
(14, 4, 2, 'Petani memanen 30 jagung dan memasukkannya sama banyak ke dalam 5 keranjang. Berapa isi tiap keranjang?', '[{\"id\":\"C1\",\"text\":\"Hasil panen 30 jagung\"},{\"id\":\"C2\",\"text\":\"Dimasukkan ke 5 keranjang\"},{\"id\":\"C3\",\"text\":\"Isi tiap keranjang 30 : 5 = 6\"},{\"id\":\"C4\",\"text\":\"Ada 8 lembar kertas lipat\"},{\"id\":\"C5\",\"text\":\"Total origami ada 16\"}]', '[[\"C1\",\"C2\",\"C3\"]]'),
(15, 4, 2, 'Sebuah rak memiliki 5 tingkat, setiap tingkat diisi 7 buku tulis. Berapa jumlah semua buku tulis di rak?', '[{\"id\":\"C1\",\"text\":\"Rak memiliki 5 tingkat\"},{\"id\":\"C2\",\"text\":\"Tiap tingkat berisi 7 buku\"},{\"id\":\"C3\",\"text\":\"Total buku adalah 5 x 7 = 35\"},{\"id\":\"C4\",\"text\":\"Ada 9 sendok makan\"},{\"id\":\"C5\",\"text\":\"Hilang 3 garpu kecil\"}]', '[[\"C1\",\"C2\",\"C3\"],[\"C2\",\"C1\",\"C3\"]]'),
(16, 4, 2, 'Bu Guru membagikan 32 pensil secara merata kepada 8 siswa. Berapa pensil yang diperoleh tiap siswa?', '[{\"id\":\"C1\",\"text\":\"Ada 32 batang pensil\"},{\"id\":\"C2\",\"text\":\"Dibagikan ke 8 siswa\"},{\"id\":\"C3\",\"text\":\"Tiap siswa dapat 32 : 8 = 4\"},{\"id\":\"C4\",\"text\":\"Ada 6 piring keramik\"},{\"id\":\"C5\",\"text\":\"Pecah 1 mangkuk sup\"}]', '[[\"C1\",\"C2\",\"C3\"]]'),
(17, 4, 2, 'Paman memelihara 7 kandang kelinci, setiap kandang berisi 6 ekor kelinci. Berapa total kelinci paman?', '[{\"id\":\"C1\",\"text\":\"Ada 7 kandang kelinci\"},{\"id\":\"C2\",\"text\":\"Tiap kandang isi 6 kelinci\"},{\"id\":\"C3\",\"text\":\"Total kelinci 7 x 6 = 42 ekor\"},{\"id\":\"C4\",\"text\":\"Ada 4 keranjang roti\"},{\"id\":\"C5\",\"text\":\"Terjual 10 donat cokelat\"}]', '[[\"C1\",\"C2\",\"C3\"],[\"C2\",\"C1\",\"C3\"]]'),
(18, 4, 2, 'Sebanyak 45 kue donat dikemas ke dalam 9 kotak dengan jumlah sama. Berapa isi donat setiap kotak?', '[{\"id\":\"C1\",\"text\":\"Tersedia 45 kue donat\"},{\"id\":\"C2\",\"text\":\"Dikemas ke dalam 9 kotak\"},{\"id\":\"C3\",\"text\":\"Isi tiap kotak 45 : 9 = 5\"},{\"id\":\"C4\",\"text\":\"Ada 12 bola pingpong\"},{\"id\":\"C5\",\"text\":\"Hilang 4 kok bulu tangkis\"}]', '[[\"C1\",\"C2\",\"C3\"]]'),
(19, 4, 2, 'Setiap hari Dina menabung Rp8.000 selama 6 hari berturut-turut. Berapa total tabungan Dina?', '[{\"id\":\"C1\",\"text\":\"Menabung Rp8.000 per hari\"},{\"id\":\"C2\",\"text\":\"Dilakukan selama 6 hari\"},{\"id\":\"C3\",\"text\":\"Total tabungan 8.000 x 6 = 48.000\"},{\"id\":\"C4\",\"text\":\"Ada 5 bungkus mi instan\"},{\"id\":\"C5\",\"text\":\"Dimasak 2 butir telur\"}]', '[[\"C1\",\"C2\",\"C3\"],[\"C2\",\"C1\",\"C3\"]]'),
(20, 4, 2, 'Sebanyak 54 bibit pohon ditanam dalam 6 baris yang sama panjang. Berapa bibit pohon pada setiap baris?', '[{\"id\":\"C1\",\"text\":\"Ada 54 bibit pohon\"},{\"id\":\"C2\",\"text\":\"Ditanam dalam 6 baris\"},{\"id\":\"C3\",\"text\":\"Tiap baris berisi 54 : 6 = 9\"},{\"id\":\"C4\",\"text\":\"Ada 10 kelereng warna\"},{\"id\":\"C5\",\"text\":\"Sisa 3 gundu besar\"}]', '[[\"C1\",\"C2\",\"C3\"]]'),
(21, 4, 3, 'Sebuah pabrik mengemas 144 botol jus ke dalam 12 kardus secara merata. Berapa botol jus dalam setiap kardus?', '[{\"id\":\"C1\",\"text\":\"Total produksi 144 botol jus\"},{\"id\":\"C2\",\"text\":\"Dikemas rata ke 12 kardus\"},{\"id\":\"C3\",\"text\":\"Tiap kardus berisi 144 : 12 = 12\"},{\"id\":\"C4\",\"text\":\"Ada 15 karung beras\"},{\"id\":\"C5\",\"text\":\"Terjual 8 liter minyak\"}]', '[[\"C1\",\"C2\",\"C3\"]]'),
(22, 4, 3, 'Toko alat tulis memesan 16 pak buku, setiap pak berisi 15 buku tulis. Berapa total buku tulis yang dipesan?', '[{\"id\":\"C1\",\"text\":\"Dipesan 16 pak buku tulis\"},{\"id\":\"C2\",\"text\":\"Setiap pak berisi 15 buku\"},{\"id\":\"C3\",\"text\":\"Total buku 16 x 15 = 240\"},{\"id\":\"C4\",\"text\":\"Ada 20 kaleng cat tembok\"},{\"id\":\"C5\",\"text\":\"Dipakai 5 kuas lukis\"}]', '[[\"C1\",\"C2\",\"C3\"],[\"C2\",\"C1\",\"C3\"]]'),
(23, 4, 3, 'Sebanyak 225 peserta kemah dibagi menjadi 15 regu dengan anggota sama banyak. Berapa anggota tiap regu?', '[{\"id\":\"C1\",\"text\":\"Total peserta 225 orang\"},{\"id\":\"C2\",\"text\":\"Dibagi rata menjadi 15 regu\"},{\"id\":\"C3\",\"text\":\"Anggota tiap regu 225 : 15 = 15\"},{\"id\":\"C4\",\"text\":\"Ada 18 tenda biru\"},{\"id\":\"C5\",\"text\":\"Bawa 30 senter baterai\"}]', '[[\"C1\",\"C2\",\"C3\"]]'),
(24, 4, 3, 'Sebuah truk mengangkut 18 peti mangga, setiap peti berisi 24 buah mangga. Berapa seluruh mangga di truk?', '[{\"id\":\"C1\",\"text\":\"Truk memuat 18 peti mangga\"},{\"id\":\"C2\",\"text\":\"Setiap peti berisi 24 mangga\"},{\"id\":\"C3\",\"text\":\"Total mangga 18 x 24 = 432\"},{\"id\":\"C4\",\"text\":\"Ada 25 ban cadangan\"},{\"id\":\"C5\",\"text\":\"Isi 40 liter solar\"}]', '[[\"C1\",\"C2\",\"C3\"],[\"C2\",\"C1\",\"C3\"]]'),
(25, 4, 3, 'Panitia menyiapkan 312 kursi untuk disusun dalam 13 baris yang sama banyak. Berapa kursi di setiap baris?', '[{\"id\":\"C1\",\"text\":\"Tersedia 312 buah kursi\"},{\"id\":\"C2\",\"text\":\"Disusun rata menjadi 13 baris\"},{\"id\":\"C3\",\"text\":\"Tiap baris berisi 312 : 13 = 24\"},{\"id\":\"C4\",\"text\":\"Ada 14 meja prasmanan\"},{\"id\":\"C5\",\"text\":\"Siap 50 piring makan\"}]', '[[\"C1\",\"C2\",\"C3\"]]'),
(26, 4, 3, 'Perpustakaan membeli 24 rak baru, masing-masing rak dapat menampung 35 buku. Berapa daya tampung seluruh rak?', '[{\"id\":\"C1\",\"text\":\"Dibeli 24 unit rak baru\"},{\"id\":\"C2\",\"text\":\"Tiap rak muat 35 buku\"},{\"id\":\"C3\",\"text\":\"Total tampung 24 x 35 = 840 buku\"},{\"id\":\"C4\",\"text\":\"Ada 19 komputer meja\"},{\"id\":\"C5\",\"text\":\"Rusak 3 papan ketik\"}]', '[[\"C1\",\"C2\",\"C3\"],[\"C2\",\"C1\",\"C3\"]]'),
(27, 4, 3, 'Sebanyak 378 bibit ikan lele ditebar merata ke dalam 14 kolam terpal. Berapa bibit ikan pada setiap kolam?', '[{\"id\":\"C1\",\"text\":\"Ada 378 ekor bibit lele\"},{\"id\":\"C2\",\"text\":\"Ditebar rata ke 14 kolam\"},{\"id\":\"C3\",\"text\":\"Tiap kolam berisi 378 : 14 = 27\"},{\"id\":\"C4\",\"text\":\"Ada 16 karung pakan ayam\"},{\"id\":\"C5\",\"text\":\"Sisa 9 ember plastik\"}]', '[[\"C1\",\"C2\",\"C3\"]]'),
(28, 4, 3, 'Sebuah kereta wisata memiliki 14 gerbong, setiap gerbong berkapasitas 48 penumpang. Berapa kapasitas total kereta?', '[{\"id\":\"C1\",\"text\":\"Kereta terdiri dari 14 gerbong\"},{\"id\":\"C2\",\"text\":\"Tiap gerbong muat 48 orang\"},{\"id\":\"C3\",\"text\":\"Kapasitas total 14 x 48 = 672\"},{\"id\":\"C4\",\"text\":\"Ada 22 koper penumpang\"},{\"id\":\"C5\",\"text\":\"Hilang 4 tiket perjalanan\"}]', '[[\"C1\",\"C2\",\"C3\"],[\"C2\",\"C1\",\"C3\"]]'),
(29, 4, 3, 'Gudang logistik membagi 432 paket sembako sama rata kepada 18 desa. Berapa paket yang diterima tiap desa?', '[{\"id\":\"C1\",\"text\":\"Stok gudang 432 paket sembako\"},{\"id\":\"C2\",\"text\":\"Dibagi merata ke 18 desa\"},{\"id\":\"C3\",\"text\":\"Tiap desa dapat 432 : 18 = 24\"},{\"id\":\"C4\",\"text\":\"Ada 27 galon air mineral\"},{\"id\":\"C5\",\"text\":\"Kirim 11 kardus mi\"}]', '[[\"C1\",\"C2\",\"C3\"]]'),
(30, 4, 3, 'Seorang pedagang membeli 25 lusin pensil (1 lusin = 12 batang) untuk stok toko. Berapa batang pensil seluruhnya?', '[{\"id\":\"C1\",\"text\":\"Dibeli sebanyak 25 lusin pensil\"},{\"id\":\"C2\",\"text\":\"Setiap 1 lusin berisi 12 batang\"},{\"id\":\"C3\",\"text\":\"Total pensil 25 x 12 = 300 batang\"},{\"id\":\"C4\",\"text\":\"Ada 30 kotak kelereng\"},{\"id\":\"C5\",\"text\":\"Terjual 15 rautan pensil\"}]', '[[\"C1\",\"C2\",\"C3\"],[\"C2\",\"C1\",\"C3\"]]');

-- --------------------------------------------------------

--
-- Struktur dari tabel `student_rankings`
--

CREATE TABLE `student_rankings` (
  `id` int(11) NOT NULL,
  `nama_murid` varchar(100) NOT NULL,
  `level` tinyint(4) NOT NULL DEFAULT 1,
  `soal_benar` int(11) NOT NULL DEFAULT 0,
  `skor` int(11) NOT NULL DEFAULT 0,
  `waktu_update` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `student_rankings`
--

INSERT INTO `student_rankings` (`id`, `nama_murid`, `level`, `soal_benar`, `skor`, `waktu_update`) VALUES
(19, 'nejad', 1, 9, 90, '2026-11-30 12:06:22'),
(31, 'nejad123', 1, 2, 20, '2026-12-01 10:47:11');

-- --------------------------------------------------------

--
-- Struktur dari tabel `teachers`
--

CREATE TABLE `teachers` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `teachers`
--

INSERT INTO `teachers` (`id`, `name`) VALUES
(1, 'nejad');

--
-- Indexes for dumped tables
--

--
-- Indeks untuk tabel `questions`
--
ALTER TABLE `questions`
  ADD PRIMARY KEY (`id`);

--
-- Indeks untuk tabel `student_rankings`
--
ALTER TABLE `student_rankings`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `idx_unique_nama_murid` (`nama_murid`);

--
-- Indeks untuk tabel `teachers`
--
ALTER TABLE `teachers`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `name` (`name`),
  ADD UNIQUE KEY `idx_unique_teacher_name` (`name`);

--
-- AUTO_INCREMENT untuk tabel yang dibuang
--

--
-- AUTO_INCREMENT untuk tabel `questions`
--
ALTER TABLE `questions`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=31;

--
-- AUTO_INCREMENT untuk tabel `student_rankings`
--
ALTER TABLE `student_rankings`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=34;

--
-- AUTO_INCREMENT untuk tabel `teachers`
--
ALTER TABLE `teachers`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
