-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Waktu pembuatan: 03 Des 2026 pada 12.39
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
(1, 4, 1, 'Berapa yang hasilnya sama seperti 5 + 3 = ?', '[{\"id\":\"C1\",\"text\":\"Dimakan adik 2 kue\"},{\"id\":\"C2\",\"text\":\"Ditambah 3 apel lagi\"},{\"id\":\"C3\",\"text\":\"Berapa jumlah seluruh apel sekarang?\"},{\"id\":\"C4\",\"text\":\"Ada 5 apel di keranjang\"},{\"id\":\"C5\",\"text\":\"Ada 4 jeruk di piring\"}]', '[[\"C4\",\"C2\",\"C3\"],[\"C2\",\"C4\",\"C3\"]]'),
(2, 4, 1, 'Berapa yang hasilnya sama seperti 5 + 6 = 11 ?', '[{\"id\":\"C1\",\"text\":\"Ada 5 buah apel di piring\"},{\"id\":\"C2\",\"text\":\"Total dari apel adalah 11\"},{\"id\":\"C3\",\"text\":\"Beli 4 pensil warna baru\"},{\"id\":\"C4\",\"text\":\"Ditambah 6 buah apel lagi\"},{\"id\":\"C5\",\"text\":\"Total penghapus ada 8 buah\"}]', '[[\"C1\",\"C4\",\"C2\"],[\"C4\",\"C1\",\"C2\"]]'),
(3, 4, 1, 'Berapa yang hasilnya sama seperti 12 - 5 = ?', '[{\"id\":\"C1\",\"text\":\"Ada 9 buku cerita bergambar\"},{\"id\":\"C2\",\"text\":\"Berapa sisa jeruk di keranjang?\"},{\"id\":\"C3\",\"text\":\"Di keranjang ada 12 buah jeruk\"},{\"id\":\"C4\",\"text\":\"Dipinjam teman 3 buku tulis\"},{\"id\":\"C5\",\"text\":\"Sebanyak 5 jeruk dimakan adik\"}]', '[[\"C3\",\"C5\",\"C2\"],[\"C5\",\"C3\",\"C2\"]]'),
(4, 4, 1, 'Berapa yang hasilnya sama seperti 15 - 6 = 9 ?', '[{\"id\":\"C1\",\"text\":\"Meletus 3 balon berwarna kuning\"},{\"id\":\"C2\",\"text\":\"Sebanyak 6 potong dimakan tamu\"},{\"id\":\"C3\",\"text\":\"Tersedia 15 potong kue bolu\"},{\"id\":\"C4\",\"text\":\"Sisa dari kue bolu adalah 9\"},{\"id\":\"C5\",\"text\":\"Ada 10 balon berwarna merah\"}]', '[[\"C3\",\"C2\",\"C4\"],[\"C2\",\"C3\",\"C4\"]]'),
(5, 4, 1, 'Berapa yang hasilnya sama seperti 9 + 6 = ?', '[{\"id\":\"C1\",\"text\":\"Sore hari menanam 6 bunga mawar\"},{\"id\":\"C2\",\"text\":\"Ada 7 ekor ikan mas di kolam\"},{\"id\":\"C3\",\"text\":\"Pagi hari menanam 9 bunga mawar\"},{\"id\":\"C4\",\"text\":\"Diberi makan 2 butir pelet\"},{\"id\":\"C5\",\"text\":\"Berapa total bunga mawar yang ditanam?\"}]', '[[\"C3\",\"C1\",\"C5\"],[\"C1\",\"C3\",\"C5\"]]'),
(6, 4, 1, 'Berapa yang hasilnya sama seperti 18 - 9 = 9 ?', '[{\"id\":\"C1\",\"text\":\"Sisa dari kotak susu adalah 9\"},{\"id\":\"C2\",\"text\":\"Rusak 4 roda mobil mainan\"},{\"id\":\"C3\",\"text\":\"Sebanyak 9 kotak sudah terjual\"},{\"id\":\"C4\",\"text\":\"Ada 11 mobil mainan di rak\"},{\"id\":\"C5\",\"text\":\"Di rak toko ada 18 kotak susu\"}]', '[[\"C5\",\"C3\",\"C1\"],[\"C3\",\"C5\",\"C1\"]]'),
(7, 4, 1, 'Berapa yang hasilnya sama seperti 11 + 8 = ?', '[{\"id\":\"C1\",\"text\":\"Diberi lagi 8 buah stroberi\"},{\"id\":\"C2\",\"text\":\"Berapa jumlah stroberi semuanya?\"},{\"id\":\"C3\",\"text\":\"Ada 6 topi pramuka di lemari\"},{\"id\":\"C4\",\"text\":\"Di piring ada 11 buah stroberi\"},{\"id\":\"C5\",\"text\":\"Hilang 1 topi sekolah\"}]', '[[\"C4\",\"C1\",\"C2\"],[\"C1\",\"C4\",\"C2\"]]'),
(8, 4, 1, 'Berapa yang hasilnya sama seperti 20 - 7 = 13 ?', '[{\"id\":\"C1\",\"text\":\"Sebanyak 7 butir dipakai membuat roti\"},{\"id\":\"C2\",\"text\":\"Ada 14 kelereng hijau di toples\"},{\"id\":\"C3\",\"text\":\"Sisa dari telur ayam adalah 13\"},{\"id\":\"C4\",\"text\":\"Ditambah 5 kelereng putih\"},{\"id\":\"C5\",\"text\":\"Di atas meja ada 20 butir telur\"}]', '[[\"C5\",\"C1\",\"C3\"],[\"C1\",\"C5\",\"C3\"]]'),
(9, 4, 1, 'Berapa yang hasilnya sama seperti 13 + 7 = ?', '[{\"id\":\"C1\",\"text\":\"Patah 2 penggaris plastik\"},{\"id\":\"C2\",\"text\":\"Membeli 13 buah pisang di pasar\"},{\"id\":\"C3\",\"text\":\"Berapa seluruh pisang sekarang?\"},{\"id\":\"C4\",\"text\":\"Diberi nenek 7 buah pisang lagi\"},{\"id\":\"C5\",\"text\":\"Ada 8 penggaris kayu di meja\"}]', '[[\"C2\",\"C4\",\"C3\"],[\"C4\",\"C2\",\"C3\"]]'),
(10, 4, 1, 'Berapa yang hasilnya sama seperti 16 - 9 = 7 ?', '[{\"id\":\"C1\",\"text\":\"Sisa dari semangka adalah 7\"},{\"id\":\"C2\",\"text\":\"Sebanyak 9 potong dibagikan ke teman\"},{\"id\":\"C3\",\"text\":\"Ada 12 kartu bergambar hewan\"},{\"id\":\"C4\",\"text\":\"Di kotak bekal ada 16 potong semangka\"},{\"id\":\"C5\",\"text\":\"Ditambah 3 stiker bintang\"}]', '[[\"C4\",\"C2\",\"C1\"],[\"C2\",\"C4\",\"C1\"]]'),
(11, 4, 1, 'Berapa yang hasilnya sama seperti 14 + 9 = ?', '[{\"id\":\"C1\",\"text\":\"Menang bermain 9 butir kelereng\"},{\"id\":\"C2\",\"text\":\"Tumpah 2 gelas jus jeruk\"},{\"id\":\"C3\",\"text\":\"Memiliki 14 butir kelereng\"},{\"id\":\"C4\",\"text\":\"Ada 6 botol air minum\"},{\"id\":\"C5\",\"text\":\"Berapa jumlah kelereng sekarang?\"}]', '[[\"C3\",\"C1\",\"C5\"],[\"C1\",\"C3\",\"C5\"]]'),
(12, 4, 1, 'Berapa yang hasilnya sama seperti 25 - 11 = 14 ?', '[{\"id\":\"C1\",\"text\":\"Beli 5 penghapus baru\"},{\"id\":\"C2\",\"text\":\"Sebanyak 11 buku dipinjam siswa\"},{\"id\":\"C3\",\"text\":\"Sisa dari buku komik adalah 14\"},{\"id\":\"C4\",\"text\":\"Di rak tersedia 25 buku komik\"},{\"id\":\"C5\",\"text\":\"Ada 10 spidol warna hitam\"}]', '[[\"C4\",\"C2\",\"C3\"],[\"C2\",\"C4\",\"C3\"]]'),
(13, 4, 2, 'Berapa yang hasilnya sama seperti 6 x 7 = 42 ?', '[{\"id\":\"C1\",\"text\":\"Ada 3 kotak kelereng\"},{\"id\":\"C2\",\"text\":\"Tiap kantong berisi 7 buah apel\"},{\"id\":\"C3\",\"text\":\"Total dari apel adalah 42\"},{\"id\":\"C4\",\"text\":\"Terdapat 6 kantong buah apel\"},{\"id\":\"C5\",\"text\":\"Sisa kelereng tinggal 6 butir\"},{\"id\":\"C6\",\"text\":\"Semua apel dikumpulkan dalam satu keranjang\"},{\"id\":\"C7\",\"text\":\"Membeli 2 sisir pisang raja\"}]', '[[\"C4\",\"C2\",\"C6\",\"C3\"],[\"C2\",\"C4\",\"C6\",\"C3\"]]'),
(14, 4, 2, 'Berapa yang hasilnya sama seperti (4 x 5) - 3 = ?', '[{\"id\":\"C1\",\"text\":\"Sebanyak 3 jeruk dimakan adik\"},{\"id\":\"C2\",\"text\":\"Membeli 4 kantong buah jeruk\"},{\"id\":\"C3\",\"text\":\"Ada 5 ikat bayam segar\"},{\"id\":\"C4\",\"text\":\"Berapa sisa jeruk sekarang?\"},{\"id\":\"C5\",\"text\":\"Tiap kantong berisi 5 buah jeruk\"},{\"id\":\"C6\",\"text\":\"Total wortel ada 15 batang\"},{\"id\":\"C7\",\"text\":\"Menggoreng 4 potong tempe\"}]', '[[\"C2\",\"C5\",\"C1\",\"C4\"],[\"C5\",\"C2\",\"C1\",\"C4\"]]'),
(15, 4, 2, 'Berapa yang hasilnya sama seperti (24 : 6) + 2 = 6 ?', '[{\"id\":\"C1\",\"text\":\"Total dari permen satu anak adalah 6\"},{\"id\":\"C2\",\"text\":\"Tersedia 24 buah permen manis\"},{\"id\":\"C3\",\"text\":\"Ada 7 botol sirup merah\"},{\"id\":\"C4\",\"text\":\"Tiap anak mendapat tambahan 2 permen\"},{\"id\":\"C5\",\"text\":\"Permen dibagi rata kepada 6 anak\"},{\"id\":\"C6\",\"text\":\"Tumpah 2 gelas air putih\"},{\"id\":\"C7\",\"text\":\"Papan tulis dibersihkan piket\"}]', '[[\"C2\",\"C5\",\"C4\",\"C1\"],[\"C5\",\"C2\",\"C4\",\"C1\"]]'),
(16, 4, 2, 'Berapa yang hasilnya sama seperti (6 x 4) + 3 = ?', '[{\"id\":\"C1\",\"text\":\"Ditambah 3 meja cadangan\"},{\"id\":\"C2\",\"text\":\"Ada 8 lembar kertas lipat\"},{\"id\":\"C3\",\"text\":\"Setiap baris ada 4 meja belajar\"},{\"id\":\"C4\",\"text\":\"Berapa total meja di kelas?\"},{\"id\":\"C5\",\"text\":\"Terdapat 6 baris meja belajar\"},{\"id\":\"C6\",\"text\":\"Total origami ada 16 lembar\"},{\"id\":\"C7\",\"text\":\"Cangkul disimpan di gudang\"}]', '[[\"C5\",\"C3\",\"C1\",\"C4\"],[\"C3\",\"C5\",\"C1\",\"C4\"]]'),
(17, 4, 2, 'Berapa yang hasilnya sama seperti (30 : 5) - 2 = 4 ?', '[{\"id\":\"C1\",\"text\":\"Sebanyak 2 jagung diberikan ke tetangga\"},{\"id\":\"C2\",\"text\":\"Jagung dimasukkan rata ke 5 keranjang\"},{\"id\":\"C3\",\"text\":\"Sisa dari jagung di keranjang adalah 4\"},{\"id\":\"C4\",\"text\":\"Hasil panen ada 30 buah jagung\"},{\"id\":\"C5\",\"text\":\"Ada 9 sendok makan bersih\"},{\"id\":\"C6\",\"text\":\"Hilang 3 garpu kecil\"},{\"id\":\"C7\",\"text\":\"Meja baca dicat warna cokelat\"}]', '[[\"C4\",\"C2\",\"C1\",\"C3\"],[\"C2\",\"C4\",\"C1\",\"C3\"]]'),
(18, 4, 2, 'Berapa yang hasilnya sama seperti 5 x 7 = ?', '[{\"id\":\"C1\",\"text\":\"Tiap tingkat diisi 7 buku tulis\"},{\"id\":\"C2\",\"text\":\"Ada 6 piring keramik putih\"},{\"id\":\"C3\",\"text\":\"Tidak ada buku yang dipinjam\"},{\"id\":\"C4\",\"text\":\"Sebuah rak memiliki 5 tingkat\"},{\"id\":\"C5\",\"text\":\"Pecah 1 mangkuk sup\"},{\"id\":\"C6\",\"text\":\"Berapa jumlah semua buku tulis di rak?\"},{\"id\":\"C7\",\"text\":\"Bel istirahat berbunyi nyaring\"}]', '[[\"C4\",\"C1\",\"C3\",\"C6\"],[\"C1\",\"C4\",\"C3\",\"C6\"]]'),
(19, 4, 2, 'Berapa yang hasilnya sama seperti (32 : 8) + 5 = 9 ?', '[{\"id\":\"C1\",\"text\":\"Pensil dibagikan rata ke 8 siswa\"},{\"id\":\"C2\",\"text\":\"Ada 4 keranjang roti tawar\"},{\"id\":\"C3\",\"text\":\"Tiap siswa membeli lagi 5 batang pensil\"},{\"id\":\"C4\",\"text\":\"Total dari pensil siswa adalah 9\"},{\"id\":\"C5\",\"text\":\"Tersedia 32 batang pensil\"},{\"id\":\"C6\",\"text\":\"Terjual 10 donat cokelat\"},{\"id\":\"C7\",\"text\":\"Kandang dibersihkan tiap pagi\"}]', '[[\"C5\",\"C1\",\"C3\",\"C4\"],[\"C1\",\"C5\",\"C3\",\"C4\"]]'),
(20, 4, 2, 'Berapa yang hasilnya sama seperti (7 x 6) - 5 = ?', '[{\"id\":\"C1\",\"text\":\"Sebanyak 5 kelinci dijual ke pasar\"},{\"id\":\"C2\",\"text\":\"Tiap kandang berisi 6 ekor kelinci\"},{\"id\":\"C3\",\"text\":\"Ada 12 bola pingpong putih\"},{\"id\":\"C4\",\"text\":\"Terdapat 7 kandang kelinci\"},{\"id\":\"C5\",\"text\":\"Berapa sisa kelinci di kandang?\"},{\"id\":\"C6\",\"text\":\"Hilang 4 kok bulu tangkis\"},{\"id\":\"C7\",\"text\":\"Kotak kue diikat pita merah\"}]', '[[\"C4\",\"C2\",\"C1\",\"C5\"],[\"C2\",\"C4\",\"C1\",\"C5\"]]'),
(21, 4, 2, 'Berapa yang hasilnya sama seperti (45 : 9) - 1 = 4 ?', '[{\"id\":\"C1\",\"text\":\"Donat dikemas rata ke dalam 9 kotak\"},{\"id\":\"C2\",\"text\":\"Sisa dari kue donat di kotak adalah 4\"},{\"id\":\"C3\",\"text\":\"Ada 5 bungkus mi instan\"},{\"id\":\"C4\",\"text\":\"Sebanyak 1 donat di kotak dimakan ayah\"},{\"id\":\"C5\",\"text\":\"Tersedia 45 buah kue donat\"},{\"id\":\"C6\",\"text\":\"Dimasak 2 butir telur ayam\"},{\"id\":\"C7\",\"text\":\"Celengan disimpan di lemari\"}]', '[[\"C5\",\"C1\",\"C4\",\"C2\"],[\"C1\",\"C5\",\"C4\",\"C2\"]]'),
(22, 4, 2, 'Berapa yang hasilnya sama seperti (8 x 9) + 15 = ?', '[{\"id\":\"C1\",\"text\":\"Datang kiriman 15 jeruk lagi\"},{\"id\":\"C2\",\"text\":\"Ada 8 keranjang buah jeruk\"},{\"id\":\"C3\",\"text\":\"Ada 10 kelereng warna-warni\"},{\"id\":\"C4\",\"text\":\"Tiap keranjang berisi 9 jeruk\"},{\"id\":\"C5\",\"text\":\"Berapa total jeruk seluruhnya?\"},{\"id\":\"C6\",\"text\":\"Sisa 3 gundu besar\"},{\"id\":\"C7\",\"text\":\"Tanah disiram setiap sore\"}]', '[[\"C2\",\"C4\",\"C1\",\"C5\"],[\"C4\",\"C2\",\"C1\",\"C5\"]]'),
(23, 4, 2, 'Berapa yang hasilnya sama seperti (54 : 6) + 3 = 12 ?', '[{\"id\":\"C1\",\"text\":\"Bibit ditanam rata dalam 6 baris\"},{\"id\":\"C2\",\"text\":\"Baris pertama ditambah 3 bibit lagi\"},{\"id\":\"C3\",\"text\":\"Ada 11 semangka bulat\"},{\"id\":\"C4\",\"text\":\"Tersedia 54 bibit pohon\"},{\"id\":\"C5\",\"text\":\"Total dari bibit baris pertama adalah 12\"},{\"id\":\"C6\",\"text\":\"Terjual 4 sisir pisang\"},{\"id\":\"C7\",\"text\":\"Toko buka sejak pukul tujuh\"}]', '[[\"C4\",\"C1\",\"C2\",\"C5\"],[\"C1\",\"C4\",\"C2\",\"C5\"]]'),
(24, 4, 2, 'Berapa yang hasilnya sama seperti 9 x 8 = ?', '[{\"id\":\"C1\",\"text\":\"Tiap baris terdiri dari 8 kursi\"},{\"id\":\"C2\",\"text\":\"Terdapat 9 baris kursi tamu\"},{\"id\":\"C3\",\"text\":\"Semua kursi siap digunakan\"},{\"id\":\"C4\",\"text\":\"Berapa jumlah seluruh kursi tamu?\"},{\"id\":\"C5\",\"text\":\"Ada 14 bangku kayu panjang\"},{\"id\":\"C6\",\"text\":\"Tersedia 6 papan tulis kapur\"},{\"id\":\"C7\",\"text\":\"Upacara berlangsung tertib\"}]', '[[\"C2\",\"C1\",\"C3\",\"C4\"],[\"C1\",\"C2\",\"C3\",\"C4\"]]'),
(25, 4, 3, 'Andi memiliki 144 kelereng yang disimpan rata ke dalam 12 toples, lalu ia memberikan 5 toples kepada Bima dan 4 toples kepada Citra. Berapa sisa kelereng Andi?', '[{\"id\":\"C1\",\"text\":\"Dikirim 4 dus ke warung\"},{\"id\":\"C2\",\"text\":\"Ada 15 karung beras putih\"},{\"id\":\"C3\",\"text\":\"Tersedia 144 botol minuman\"},{\"id\":\"C4\",\"text\":\"Berapa sisa botol minuman sekarang?\"},{\"id\":\"C5\",\"text\":\"Botol dikemas rata ke dalam 12 dus\"},{\"id\":\"C6\",\"text\":\"Terjual 8 liter minyak goreng\"},{\"id\":\"C7\",\"text\":\"Dikirim 5 dus ke toko\"},{\"id\":\"C8\",\"text\":\"Gudang memiliki 3 pintu besi\"},{\"id\":\"C9\",\"text\":\"Truk berangkat pagi hari\"}]', '[[\"C3\",\"C5\",\"C7\",\"C1\",\"C4\"],[\"C5\",\"C3\",\"C7\",\"C1\",\"C4\"],[\"C3\",\"C5\",\"C1\",\"C7\",\"C4\"],[\"C5\",\"C3\",\"C1\",\"C7\",\"C4\"]]'),
(26, 4, 3, 'Bu Sari membeli 16 pak pensil warna, tiap pak berisi 15 batang, lalu dibagikan 80 batang kepada siswa kelas A dan 65 batang kepada siswa kelas B. Berapa sisa pensil warna Bu Sari?', '[{\"id\":\"C1\",\"text\":\"Terjual 65 buku di sore hari\"},{\"id\":\"C2\",\"text\":\"Ada 20 kaleng cat tembok\"},{\"id\":\"C3\",\"text\":\"Setiap ikat berisi 15 buku\"},{\"id\":\"C4\",\"text\":\"Dipakai 5 kuas lukis baru\"},{\"id\":\"C5\",\"text\":\"Dipesan 16 ikat buku tulis\"},{\"id\":\"C6\",\"text\":\"Berapa sisa buku tulis yang ada?\"},{\"id\":\"C7\",\"text\":\"Terjual 80 buku di pagi hari\"},{\"id\":\"C8\",\"text\":\"Dinding dicat warna biru\"},{\"id\":\"C9\",\"text\":\"Kasir menghitung uang receh\"}]', '[[\"C5\",\"C3\",\"C7\",\"C1\",\"C6\"],[\"C3\",\"C5\",\"C7\",\"C1\",\"C6\"],[\"C5\",\"C3\",\"C1\",\"C7\",\"C6\"],[\"C3\",\"C5\",\"C1\",\"C7\",\"C6\"]]'),
(27, 4, 3, 'Sebanyak 225 wisatawan dibagi rata ke dalam 15 bus pariwisata, lalu setiap bus ditambah 3 pemandu dan 2 sopir cadangan. Berapa total penumpang di setiap bus?', '[{\"id\":\"C1\",\"text\":\"Tiap regu ditambah 3 pembina\"},{\"id\":\"C2\",\"text\":\"Ada 18 tenda biru besar\"},{\"id\":\"C3\",\"text\":\"Berapa total anggota satu regu?\"},{\"id\":\"C4\",\"text\":\"Peserta dibagi rata menjadi 15 regu\"},{\"id\":\"C5\",\"text\":\"Bawa 30 senter baterai\"},{\"id\":\"C6\",\"text\":\"Ditambah lagi 2 orang panitia\"},{\"id\":\"C7\",\"text\":\"Total peserta ada 225 orang\"},{\"id\":\"C8\",\"text\":\"Api unggun menyala terang\"},{\"id\":\"C9\",\"text\":\"Lapangan rumput sangat luas\"}]', '[[\"C7\",\"C4\",\"C1\",\"C6\",\"C3\"],[\"C4\",\"C7\",\"C1\",\"C6\",\"C3\"],[\"C7\",\"C4\",\"C6\",\"C1\",\"C3\"],[\"C4\",\"C7\",\"C6\",\"C1\",\"C3\"]]'),
(28, 4, 3, 'Pak Budi memanen 18 keranjang jeruk, tiap keranjang berisi 24 buah, lalu dijual 120 buah di kios pagi dan 92 buah di kios sore. Berapa sisa jeruk Pak Budi?', '[{\"id\":\"C1\",\"text\":\"Turun 92 mangga di toko kota\"},{\"id\":\"C2\",\"text\":\"Ada 25 ban cadangan\"},{\"id\":\"C3\",\"text\":\"Setiap peti berisi 24 mangga\"},{\"id\":\"C4\",\"text\":\"Turun 120 mangga di pasar induk\"},{\"id\":\"C5\",\"text\":\"Isi 40 liter solar murni\"},{\"id\":\"C6\",\"text\":\"Berapa sisa mangga di dalam truk?\"},{\"id\":\"C7\",\"text\":\"Truk memuat 18 peti mangga\"},{\"id\":\"C8\",\"text\":\"Sopir beristirahat sebentar\"},{\"id\":\"C9\",\"text\":\"Timbangan duduk siap dipakai\"}]', '[[\"C7\",\"C3\",\"C4\",\"C1\",\"C6\"],[\"C3\",\"C7\",\"C4\",\"C1\",\"C6\"],[\"C7\",\"C3\",\"C1\",\"C4\",\"C6\"],[\"C3\",\"C7\",\"C1\",\"C4\",\"C6\"]]'),
(29, 4, 3, 'Rina menata 312 pot bunga ke dalam 13 rak secara merata, lalu di rak paling atas ditambahkan 4 pot anggrek dan 2 pot mawar. Berapa jumlah pot di rak paling atas?', '[{\"id\":\"C1\",\"text\":\"Ditambah 4 kursi tamu di baris satu\"},{\"id\":\"C2\",\"text\":\"Ada 14 meja prasmanan\"},{\"id\":\"C3\",\"text\":\"Kursi disusun rata menjadi 13 baris\"},{\"id\":\"C4\",\"text\":\"Berapa jumlah kursi di baris satu?\"},{\"id\":\"C5\",\"text\":\"Siap 50 piring makan bersih\"},{\"id\":\"C6\",\"text\":\"Tersedia 312 buah kursi\"},{\"id\":\"C7\",\"text\":\"Ditambah 2 kursi undangan lagi\"},{\"id\":\"C8\",\"text\":\"Panggung dihias pita merah\"},{\"id\":\"C9\",\"text\":\"Lampu aula menyala terang\"}]', '[[\"C6\",\"C3\",\"C1\",\"C7\",\"C4\"],[\"C3\",\"C6\",\"C1\",\"C7\",\"C4\"],[\"C6\",\"C3\",\"C7\",\"C1\",\"C4\"],[\"C3\",\"C6\",\"C7\",\"C1\",\"C4\"]]'),
(30, 4, 3, 'Deni memiliki 24 album foto, setiap album dapat memuat 35 lembar foto, lalu ia mengisi 340 foto liburan dan 260 foto keluarga. Berapa sisa tempat foto yang kosong?', '[{\"id\":\"C1\",\"text\":\"Diisi 260 buku cerita anak\"},{\"id\":\"C2\",\"text\":\"Ada 19 komputer meja\"},{\"id\":\"C3\",\"text\":\"Tiap rak muat 35 buku\"},{\"id\":\"C4\",\"text\":\"Rusak 3 papan ketik\"},{\"id\":\"C5\",\"text\":\"Tersedia 24 unit rak baru\"},{\"id\":\"C6\",\"text\":\"Berapa sisa kapasitas rak yang kosong?\"},{\"id\":\"C7\",\"text\":\"Diisi 340 buku pelajaran\"},{\"id\":\"C8\",\"text\":\"Kartu anggota dicetak baru\"},{\"id\":\"C9\",\"text\":\"Ruang baca berpendingin udara\"}]', '[[\"C5\",\"C3\",\"C7\",\"C1\",\"C6\"],[\"C3\",\"C5\",\"C7\",\"C1\",\"C6\"],[\"C5\",\"C3\",\"C1\",\"C7\",\"C6\"],[\"C3\",\"C5\",\"C1\",\"C7\",\"C6\"]]'),
(31, 4, 3, 'Paman Doni membagi 378 ekor ayam ke dalam 14 kandang sama banyak, lalu di kandang pertama ditambah 13 ekor lagi dan dijual 5 ekor. Berapa jumlah ayam di kandang pertama sekarang?', '[{\"id\":\"C1\",\"text\":\"Kolam satu ditambah 13 bibit\"},{\"id\":\"C2\",\"text\":\"Ada 16 karung pakan bebek\"},{\"id\":\"C3\",\"text\":\"Bibit ditebar rata ke 14 kolam\"},{\"id\":\"C4\",\"text\":\"Berapa jumlah bibit lele di kolam satu?\"},{\"id\":\"C5\",\"text\":\"Sisa 9 ember plastik\"},{\"id\":\"C6\",\"text\":\"Ada 378 ekor bibit lele\"},{\"id\":\"C7\",\"text\":\"Diambil 5 bibit lele dari kolam satu\"},{\"id\":\"C8\",\"text\":\"Air kolam diganti rutin\"},{\"id\":\"C9\",\"text\":\"Jaring ikan dijemur di pagar\"}]', '[[\"C6\",\"C3\",\"C1\",\"C7\",\"C4\"],[\"C3\",\"C6\",\"C1\",\"C7\",\"C4\"],[\"C6\",\"C3\",\"C7\",\"C1\",\"C4\"],[\"C3\",\"C6\",\"C7\",\"C1\",\"C4\"]]'),
(32, 4, 3, 'Gedung bioskop memiliki 14 studio dengan kapasitas 48 kursi per studio, lalu terisi 320 penonton pria dan 190 penonton wanita. Berapa kursi kosong di bioskop?', '[{\"id\":\"C1\",\"text\":\"Terisi 190 penumpang anak\"},{\"id\":\"C2\",\"text\":\"Ada 22 koper bawaan\"},{\"id\":\"C3\",\"text\":\"Tiap gerbong muat 48 orang\"},{\"id\":\"C4\",\"text\":\"Hilang 4 tiket perjalanan\"},{\"id\":\"C5\",\"text\":\"Kereta terdiri dari 14 gerbong\"},{\"id\":\"C6\",\"text\":\"Berapa sisa tempat duduk kosong?\"},{\"id\":\"C7\",\"text\":\"Terisi 320 penumpang dewasa\"},{\"id\":\"C8\",\"text\":\"Lokomotif berbunyi nyaring\"},{\"id\":\"C9\",\"text\":\"Stasiun ramai pengunjung\"}]', '[[\"C5\",\"C3\",\"C7\",\"C1\",\"C6\"],[\"C3\",\"C5\",\"C7\",\"C1\",\"C6\"],[\"C5\",\"C3\",\"C1\",\"C7\",\"C6\"],[\"C3\",\"C5\",\"C1\",\"C7\",\"C6\"]]'),
(33, 4, 3, 'Lani membagikan 432 bungkus roti sama rata kepada 18 panti asuhan, lalu Panti Melati mendapat tambahan 11 bungkus dan memakan 15 bungkus. Berapa sisa roti di Panti Melati?', '[{\"id\":\"C1\",\"text\":\"Desa Makmur dapat 11 paket lagi\"},{\"id\":\"C2\",\"text\":\"Ada 27 galon air mineral\"},{\"id\":\"C3\",\"text\":\"Paket dibagi merata ke 18 desa\"},{\"id\":\"C4\",\"text\":\"Berapa sisa paket di balai desa?\"},{\"id\":\"C5\",\"text\":\"Kirim 11 kardus mi instan\"},{\"id\":\"C6\",\"text\":\"Stok gudang 432 paket sembako\"},{\"id\":\"C7\",\"text\":\"Dibagikan ke warga 15 paket\"},{\"id\":\"C8\",\"text\":\"Relawan mencatat daftar nama\"},{\"id\":\"C9\",\"text\":\"Balai desa dibuka sejak pagi\"}]', '[[\"C6\",\"C3\",\"C1\",\"C7\",\"C4\"],[\"C3\",\"C6\",\"C1\",\"C7\",\"C4\"],[\"C6\",\"C3\",\"C7\",\"C1\",\"C4\"],[\"C3\",\"C6\",\"C7\",\"C1\",\"C4\"]]'),
(34, 4, 3, 'Toko Kue Lezat membuat 25 loyang donat, setiap loyang berisi 12 donat, lalu terjual 140 donat di pagi hari dan 95 donat di siang hari. Berapa sisa donat di toko?', '[{\"id\":\"C1\",\"text\":\"Terjual 95 batang hari Selasa\"},{\"id\":\"C2\",\"text\":\"Ada 30 kotak kelereng\"},{\"id\":\"C3\",\"text\":\"Setiap 1 lusin berisi 12 batang\"},{\"id\":\"C4\",\"text\":\"Terjual 15 rautan baru\"},{\"id\":\"C5\",\"text\":\"Dibeli 25 lusin pensil\"},{\"id\":\"C6\",\"text\":\"Berapa sisa pensil pedagang itu?\"},{\"id\":\"C7\",\"text\":\"Terjual 140 batang hari Senin\"},{\"id\":\"C8\",\"text\":\"Etalase kaca dilap bersih\"},{\"id\":\"C9\",\"text\":\"Nota penjualan disimpan rapi\"}]', '[[\"C5\",\"C3\",\"C7\",\"C1\",\"C6\"],[\"C3\",\"C5\",\"C7\",\"C1\",\"C6\"],[\"C5\",\"C3\",\"C1\",\"C7\",\"C6\"],[\"C3\",\"C5\",\"C1\",\"C7\",\"C6\"]]'),
(35, 4, 3, 'Dinas olahraga menyalurkan 480 bola basket merata ke 16 sekolah, lalu SMP Harapan meminjam 8 bola dari gudang dan mengembalikan 3 bola kempes. Berapa jumlah bola di SMP Harapan sekarang?', '[{\"id\":\"C1\",\"text\":\"Kelas empat pinjam 8 buku lagi\"},{\"id\":\"C2\",\"text\":\"Ada 24 papan klip ujian\"},{\"id\":\"C3\",\"text\":\"Buku dibagi rata ke 16 kelas\"},{\"id\":\"C4\",\"text\":\"Berapa total buku di kelas empat?\"},{\"id\":\"C5\",\"text\":\"Tersedia 12 kotak kapur\"},{\"id\":\"C6\",\"text\":\"Tersedia 480 buku paket\"},{\"id\":\"C7\",\"text\":\"Dikembalikan 3 buku yang rusak\"},{\"id\":\"C8\",\"text\":\"Lemari ruangan dikunci rapat\"},{\"id\":\"C9\",\"text\":\"Jadwal pelajaran ditempel\"}]', '[[\"C6\",\"C3\",\"C1\",\"C7\",\"C4\"],[\"C3\",\"C6\",\"C1\",\"C7\",\"C4\"],[\"C6\",\"C3\",\"C7\",\"C1\",\"C4\"],[\"C3\",\"C6\",\"C7\",\"C1\",\"C4\"]]'),
(36, 4, 3, 'Koperasi tani mengemas 22 karung beras dengan berat 30 kilogram per karung, lalu 250 kilogram dibeli warga dan 180 kilogram dikirim ke pasar. Berapa sisa beras di koperasi?', '[{\"id\":\"C1\",\"text\":\"Dikirim 180 butir ke toko kue\"},{\"id\":\"C2\",\"text\":\"Ada 17 ikat dedak padi\"},{\"id\":\"C3\",\"text\":\"Tiap rak berisi 30 butir telur\"},{\"id\":\"C4\",\"text\":\"Terbeli 9 tempat minum ayam\"},{\"id\":\"C5\",\"text\":\"Terkumpul 22 rak telur ayam\"},{\"id\":\"C6\",\"text\":\"Berapa sisa telur peternak sekarang?\"},{\"id\":\"C7\",\"text\":\"Dijual 250 butir ke warung\"},{\"id\":\"C8\",\"text\":\"Kandang dibersihkan sore hari\"},{\"id\":\"C9\",\"text\":\"Mobil bak parkir di halaman\"}]', '[[\"C5\",\"C3\",\"C7\",\"C1\",\"C6\"],[\"C3\",\"C5\",\"C7\",\"C1\",\"C6\"],[\"C5\",\"C3\",\"C1\",\"C7\",\"C6\"],[\"C3\",\"C5\",\"C1\",\"C7\",\"C6\"]]'),
(37, 4, 1, 'Berapa yang hasilnya sama seperti 14 - 5 = 9 ?', '[{\"id\":\"C1\",\"text\":\"Sebanyak 5 mangga dimakan kakak\"},{\"id\":\"C2\",\"text\":\"Ada 8 ekor burung di pohon\"},{\"id\":\"C3\",\"text\":\"Di keranjang ada 14 buah mangga\"},{\"id\":\"C4\",\"text\":\"Membeli 3 buku gambar baru\"},{\"id\":\"C5\",\"text\":\"Sisa dari mangga adalah 9\"}]', '[[\"C3\",\"C1\",\"C5\"],[\"C1\",\"C3\",\"C5\"]]'),
(38, 4, 2, 'Berapa yang hasilnya sama seperti (18 : 3) + 4 = ?', '[{\"id\":\"C1\",\"text\":\"Ada 9 gelas jus alpukat\"},{\"id\":\"C2\",\"text\":\"Permen dibagikan rata kepada 3 anak\"},{\"id\":\"C3\",\"text\":\"Berapa jumlah permen satu anak sekarang?\"},{\"id\":\"C4\",\"text\":\"Hilang 2 penghapus karet\"},{\"id\":\"C5\",\"text\":\"Tersedia 18 butir permen cokelat\"},{\"id\":\"C6\",\"text\":\"Ibu menyapu halaman rumah\"},{\"id\":\"C7\",\"text\":\"Tiap anak diberi lagi 4 permen\"}]', '[[\"C5\",\"C2\",\"C7\",\"C3\"],[\"C2\",\"C5\",\"C7\",\"C3\"]]'),
(39, 4, 3, 'Dina membeli 8 pak buku tulis, tiap pak berisi 10 buku, lalu ia membagikan 25 buku kepada panti asuhan dan 15 buku kepada adiknya. Berapa sisa buku tulis Dina?', '[{\"id\":\"C1\",\"text\":\"Ada 12 pot bunga anggrek\"},{\"id\":\"C2\",\"text\":\"Terjual 25 buah jeruk di pagi hari\"},{\"id\":\"C3\",\"text\":\"Membeli 6 liter minyak goreng\"},{\"id\":\"C4\",\"text\":\"Panen menghasilkan 8 karung jeruk\"},{\"id\":\"C5\",\"text\":\"Pagar rumah dicat warna hijau\"},{\"id\":\"C6\",\"text\":\"Terjual 15 buah jeruk di sore hari\"},{\"id\":\"C7\",\"text\":\"Tumpah 3 botol air mineral\"},{\"id\":\"C8\",\"text\":\"Tiap karung berisi 10 buah jeruk\"},{\"id\":\"C9\",\"text\":\"Berapa sisa jeruk yang belum terjual?\"}]', '[[\"C4\",\"C8\",\"C2\",\"C6\",\"C9\"],[\"C8\",\"C4\",\"C2\",\"C6\",\"C9\"],[\"C4\",\"C8\",\"C6\",\"C2\",\"C9\"],[\"C8\",\"C4\",\"C6\",\"C2\",\"C9\"]]');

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
(19, 'nejad', 3, 1, 10, '2026-12-03 11:39:29'),
(31, 'nejad123', 1, 2, 20, '2026-12-01 10:47:11'),
(35, 'nezhad', 1, 1, 10, '2026-12-02 01:02:18'),
(38, 'nejda', 1, 0, 0, '2026-12-02 08:24:18'),
(46, 'masha', 2, 1, 10, '2026-12-02 08:43:24'),
(48, 'koko', 1, 0, 0, '2026-12-02 08:45:03'),
(49, 'jojo', 1, 0, 0, '2026-12-02 08:48:39'),
(55, 'nejaad', 1, 0, 0, '2026-12-03 11:08:00');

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
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=40;

--
-- AUTO_INCREMENT untuk tabel `student_rankings`
--
ALTER TABLE `student_rankings`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=61;

--
-- AUTO_INCREMENT untuk tabel `teachers`
--
ALTER TABLE `teachers`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=16;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
