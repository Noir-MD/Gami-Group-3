# Skrip & Storyboard Video Pitching (Target Durasi: ~9 Menit 15 Detik)

> **Catatan Rekam (Baca Cepat):**
> - **Orientasi:** Landscape **16:9** (`1920x1080`), zoom browser **100%**.
> - **Buka prototipe:** Jalankan `python -m http.server 8000` di folder proyek lalu buka `http://localhost:8000` (atau buka `index.html` langsung).
> - **Mode Panel:**
>   - Saat rekam **Hook / Thumbnail**, klik **`Sembunyikan panel demo`** di kanan atas agar layar HP tampil bersih di tengah.
>   - Saat rekam **Demo Gamifikasi (Segmen 5)**, klik **`Tampilkan panel demo`** lalu klik **`Reset`** sebelum mulai.
> - **Pembagian Suara (Bebas Ditukar):** `[P1]` = Avicenna · `[P2]` = Dakenza · `[P3]` = Dwiky.

---

## Segmen 1 — Hook Sekilas Produk (`0:00 - 0:25`)

| Waktu & Aksi Layar | Ucapan Singkat (Lisan) |
| :--- | :--- |
| **`0:00`** `[KLIK]` **`Sembunyikan panel demo`**.<br>Tampilkan tab **`Rute Rutin`** → **`Jadwal Tiba`** (slot *Lega vs Padat*). | **`[P1]`** *"Aplikasi Trans Jatim sudah punya peta bus dan tiket QRIS. Tapi kenapa banyak pelajar masih ragu menjadikannya rutinitas harian?"* |
| **`0:10`** `[KLIK]` **`4. Hari ke-2 (Win-State)`** (sembunyikan panel lagi), tampilkan modal **`Win-State 2/2 Tercapai`** lalu tab **`Peta Koridor`**. | **`[P1]`** *"Ini cara kami mengubah AJAIB dari sekadar alat info menjadi kebiasaan harian—mulai dari atur cadangan waktu, stempel halte, sampai eksplorasi koridor se-Jawa Timur."* |

---

## Segmen 2 — Bumper / Intro (`0:25 - 0:45`)

| Waktu & Aksi Layar | Ucapan Singkat (Lisan) |
| :--- | :--- |
| **`0:25`** `[SLIDE]` Bumper Judul:<br>**Pengembangan TRANSJATIM-AJAIB untuk Membangun Rutinitas Harian Pengguna**<br>*Increasing TransJatim Usage With Gamification and Octalysis Framework* | **`[P1]`** *"Halo semuanya, kami dari Kelompok INT 3. Hari ini kami memaparkan rancangan gamifikasi untuk meningkatkan penggunaan rutin bus Trans Jatim pada aplikasi AJAIB menggunakan framework Octalysis."* |

---

## Segmen 3 — Latar Belakang Masalah (`0:45 - 2:15`)

| Waktu & Aksi Layar | Ucapan Singkat (Lisan) |
| :--- | :--- |
| **`0:45`** `[SLIDE]` Tampilkan **screenshot AJAIB 2.0 asli** (Beranda, Live Map, Tiket). | **`[P2]`** *"Saat ini aplikasi TRANSJATIM-AJAIB 2.0 sudah lengkap secara fungsi: ada live tracking, info rute, AR Shelter, sampai tiket QRIS. Tapi pendekatannya masih function-focused."* |
| **`1:10`** `[SLIDE]` Sorot temuan **Harjon (2026) — Studi Kasus Koridor I Malang Raya (n=100)**. | **`[P2]`** *"Aplikasi mengasumsikan pengguna mau rutin naik bus cukup dengan diberi posisi armada. Padahal dari studi kasus sekunder Harjon (2026) pada Koridor I Malang Raya, ketepatan estimasi kedatangan, konsistensi waktu tempuh, dan kepadatan jam sibuk hingga 120% masih jadi hambatan utama."* |
| **`1:35`** `[SLIDE]` Poin **Fokus Awal Pelajar & Mahasiswa**. | **`[P2]`** *"Ketidakpastian itu membuat penumpang baru balik lagi ke motor pribadi. Tahap awal ini kami fokuskan ke pelajar dan mahasiswa karena tarifnya sudah Rp2.500, jadwal berangkatnya rutin, dan terbiasa memakai aplikasi. Namun nama fitur di dalam aplikasi sengaja dibuat umum supaya ke depan mudah diperluas ke pekerja komuter."* |

---

## Segmen 4 — Desain Berbasis Octalysis (`2:15 - 4:15`)

| Waktu & Aksi Layar | Ucapan Singkat (Lisan) |
| :--- | :--- |
| **`2:15`** `[SLIDE]` **5 Pilar Strategy Dashboard** + Target `40% retensi 14 hari`. | **`[P3]`** *"Kami tidak membuat aplikasi baru, melainkan menyisipkan modul Rute Rutin ke dalam AJAIB agar pengguna lama tidak bingung. Target uji cobanya: 40% pengguna baru kembali naik bus pada hari berbeda dalam 14 hari."* |
| **`2:45`** `[SLIDE]` **Inspirasi Transit Jepang** (*JR East EKITAG* & *Tokyo Nudge*). | **`[P3]`** *"Alurnya terinspirasi dari sistem transit Jepang seperti EKITAG dan Tokyo Nudge: ada koleksi stempel halte, info kepadatan bus, dan dorongan memilih jam yang lebih lega."* |
| **`3:10`** `[SLIDE]` **Octalysis Radar Chart (Skor 339)** + **8 Core Drives**. | **`[P3]`** *"Desain kami mengutamakan White Hat pada CD1, CD2, dan CD3 agar pengguna merasa mampu dan punya kendali. Black Hat di CD6, CD7, dan CD8 dipakai ringan tanpa hukuman poin. Poin dan badge tetap ada sebagai pelengkap, bukan penggerak tunggal, sehingga terhindar dari PBL Fallacy."* |
| **`3:50`** `[SLIDE]` Diagram **4 Experience Phases** (*Discovery → Onboarding → Scaffolding → Endgame*). | **`[P3]`** *"Sekarang kita lihat langsung bagaimana keempat fase ini berjalan di prototipe."* |

---

## Segmen 5 — Demo Gamifikasi (`4:15 - 7:45` · Inti Video)

> **Sebelum bicara:** Pastikan **`Tampilkan panel demo`** aktif dan klik **`Reset`**.

### 5A. Phase 1 — Discovery (`4:15 - 4:40`)
| Waktu & Aksi Klik | Ucapan Singkat (Lisan) |
| :--- | :--- |
| **`4:15`** Tunjukkan layar **`Beranda`** (header `AJAIB`, hero halte, grid menu lama). | **`[P1]`** *"Di Beranda, pengguna lama tetap melihat tampilan AJAIB yang familier. Bedanya, tepat di bawah kolom pencarian ada kartu baru: Mulai Rute Rutin di AJAIB."* |
| **`4:28`** `[TUNJUK]` Kartu share teman (`Hemat Rp7.500 & 0,40 kg CO2`) → `[KLIK]` **`Mulai rute pertama`**. | **`[P1]`** *"Cuplikan hemat dari teman memicu rasa penasaran dan bukti sosial di fase Discovery. Kita klik Mulai rute pertama untuk masuk ke Onboarding."* |

### 5B. Phase 2 — Onboarding & Perencana Jadwal Tiba (`4:40 - 5:35`)
| Waktu & Aksi Klik | Ucapan Singkat (Lisan) |
| :--- | :--- |
| **`4:40`** `[KLIK]` **`Panduan 30 dtk`** → `[TUNJUK]` 3 langkah → `[KLIK]` **`Saya paham`**. | **`[P1]`** *"Kalau pengguna baru masih canggung, tersedia video panduan singkat yang ramah—bukan sistem pendamping fisik yang merepotkan."* |
| **`4:55`** `[TUNJUK]` Dropdown **`Koridor Trans Jatim`** (`Koridor I Malang Raya`).<br>`[GESER]` Slider **`Cadangan waktu aman`** (`25 mnt` → `30 mnt` → `25 mnt`). | **`[P1]`** *"Di Jadwal Tiba, pilihan rutenya mendukung koridor Trans Jatim di Jawa Timur, default-nya Koridor I Malang. Saat slider cadangan waktu digeser, tiga opsi keberangkatan otomatis dihitung ulang."* |
| **`5:12`** `[KLIK]` Slot **`Paling aman`** (`Lega, 88% tepat waktu`).<br>`[KLIK]` **`Ajak teman`** → `[KLIK]` **`Salin tautan ajakan`**. | **`[P1]`** *"Penumpang melihat bukti sosial kepadatan dan ketepatan waktu dari pengguna lain. Mereka juga bisa mengajak teman sejalur sebelum menekan Glowing Choice: Simpan Rute Rutinku."* |
| **`5:28`** `[KLIK]` **`Simpan Rute Rutinku`**. | *(Layar otomatis kembali ke Beranda dengan rute tersimpan).* |

### 5C. Pengingat CD8 & Perjalanan Pertama (`5:35 - 6:25`)
| Waktu & Aksi Klik | Ucapan Singkat (Lisan) |
| :--- | :--- |
| **`5:35`** `[KLIK]` **`Simulasi 8 mnt sebelum bus`** di Panel Demo kanan.<br>`[TUNJUK]` Banner oranye **`Cadangan waktu tinggal 8 menit`** & angka `1` di lonceng. | **`[P2]`** *"Menjelang jam berangkat, pengguna yang menyalakan pengingat menerima notifikasi tenang saat cadangan waktu tinggal 8 menit. Tidak ada hukuman jika ingin menggeser slot."* |
| **`5:50`** `[KLIK]` **`Berangkat sekarang`** (atau buka tab **`Tiket`** → **`Simulasi scan dan catat tiba`**). | **`[P2]`** *"Setelah naik bus memakai tiket QRIS dan tiba di halte tujuan, pengguna menekan Catat tiba."* |
| **`6:00`** `[TUNJUK]` Modal: **`Rencana vs Aktual`**, **`Ringkasan Hemat`**, & **`Stempel Terbuka: Halte Veteran`**.<br>`[KLIK]` **`Simpan kalibrasi`**. | **`[P2]`** *"Sistem membandingkan waktu rencana dan aktual untuk mengkalibrasi rute—ini penerapan Alfred Effect. Sekaligus membuka Ringkasan Hemat dan satu Stempel Halte."* |
| **`6:15`** `[KLIK]` Tab **`Rute Rutin`** → subtab **`Stempel Halte`**. | **`[P2]`** *"Di buku stempel, maksimal hanya 1 stempel baru yang bisa dibuka per hari agar pengguna terdorong kembali di hari berbeda."* |

### 5D. Phase 3 — Hari ke-2 & Win-State 2/2 (`6:25 - 6:55`)
| Waktu & Aksi Klik | Ucapan Singkat (Lisan) |
| :--- | :--- |
| **`6:25`** `[KLIK]` **`4. Hari ke-2 (Win-State)`** di Panel Demo kanan.<br>`[TUNJUK]` Progres **`1 dari 2 hari berbeda (rute terkalibrasi)`**. | **`[P2]`** *"Kita lompat ke Hari ke-2. Rute sudah terkalibrasi otomatis, dan progres menunjukkan 1 dari 2 hari berbeda dalam jendela 14 hari."* |
| **`6:38`** `[KLIK]` **`Catat tiba hari ke-2`** → `[TUNJUK]` **`Win-State 2/2 Tercapai`** & **`Halte Landungsari`** → `[KLIK]` **`Selesai`**. | **`[P2]`** *"Saat perjalanan kedua tercatat, Win-State 2/2 tercapai, stempel Halte Landungsari terbuka, dan lencana Rute Teruji aktif."* |

### 5E. Phase 4 — Endgame (`6:55 - 7:45`)
| Waktu & Aksi Klik | Ucapan Singkat (Lisan) |
| :--- | :--- |
| **`6:55`** `[KLIK]` **`5. Endgame`** di Panel Demo kanan.<br>`[KLIK]` **`Bus Lega`** pada poling 1 ketuk. | **`[P3]`** *"Di fase Endgame, naik bus sudah jadi rutinitas. Pengguna cukup satu ketuk melaporkan kepadatan bus untuk membantu penumpang lain."* |
| **`7:10`** `[KLIK]` **`Buka Peta Koridor`** → `[KLIK]` **`Malang (M1)`** lalu `[KLIK]` **`Bangkalan`** atau **`Surabaya`**. | **`[P3]`** *"Sebagai konsep lanjutan, ada Peta Eksplorasi Koridor bergaya open-world. Koridor Malang sudah menyala, sementara koridor lain menunggu untuk dijelajahi."* |
| **`7:25`** `[KLIK]` Tab **`Profil`** → `[TUNJUK]` **`Ringkasan Hemat`** & **`Lencana Pencapaian`** → `[KLIK]` **`Klaim kupon mingguan`**.<br>`[TUNJUK]` Panel **`CD1–CD8`** di kanan sudah menyala semua. | **`[P3]`** *"Di Profil, pengguna melihat akumulasi penghematan biaya, waktu, dan CO2, serta promo loyalitas mitra pemerintah dengan kuota mingguan. Semua 8 Core Drives kini aktif dalam satu alur."* |

---

## Segmen 6 — Ekspektasi Gamifikasi (`7:45 - 8:55`)

| Waktu & Aksi Layar | Ucapan Singkat (Lisan) |
| :--- | :--- |
| **`7:45`** `[SLIDE]` Metrik Harapan & Dasar Ilmiah $\text{CO}_2$. | **`[P1]`** *"Dari desain ini, kami menargetkan 40% pengguna baru yang menyelesaikan perjalanan pertama mau mengulang di hari berbeda dalam 14 hari. Estimasi emisi CO2 mengacu pada faktor IPCC, KLHK, dan ITDP—sekitar 55 sampai 90 gram per penumpang-km untuk motor dibanding 20 sampai 50 gram pada bus yang terisi sehat."* |
| **`8:20`** `[SLIDE]` Kejujuran Batasan & Roadmap. | **`[P1]`** *"Sebagai catatan jujur, verifikasi tiket QRIS, posisi armada, dan laporan kepadatan di prototipe ini masih berupa simulasi lokal tanpa backend. Uji coba lapangan 14 hari dan perluasan preset untuk pekerja komuter menjadi langkah pengembangan berikutnya."* |

---

## Segmen 7 — Penutup + Tim (`8:55 - 9:20`)

| Waktu & Aksi Layar | Ucapan Singkat (Lisan) |
| :--- | :--- |
| **`8:55`** `[SLIDE]` Penutup + Nama & NIM Kelompok INT 3. | **`[P1]`** *"Dengan mengubah AJAIB dari alat informasi menjadi pendamping rutinitas harian, naik bus menjadi keputusan yang lebih pasti bagi pelajar dan mahasiswa. Terima kasih, kami Kelompok INT 3 pamit undur diri."* |

---

## Panduan Thumbnail & Pengumpulan UAS (GDrive)

- **Thumbnail Landscape (`1280x720` atau `1920x1080`):**
  1. Klik **`Sembunyikan panel demo`** di prototipe, buka tampilan **`Win-State 2/2`** atau **`Peta Koridor`**, lalu screenshot frame HP tersebut.
  2. Taruh screenshot HP di sisi kanan kanvas hijau-putih AJAIB, dan tulis judul besar di kiri (maksimal 5–6 kata, misalnya: **"Bikin Naik Trans Jatim Jadi Rutinitas"** + badge kecil **`AJAIB 2.0 · Octalysis`**).
- **Checklist Folder GDrive (Saat UAS):**
  - [ ] Dokumen Lembar Kerja (`INT_Gamifikasi_Kel_3 (2).xlsx` & `KONSEP_LENGKAP.md`)
  - [ ] Video Pitching MP4 (`16:9` landscape, `8–10 menit`)
  - [ ] Thumbnail Representatif (`16:9` landscape, `.png`/`.jpg`)
