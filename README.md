# Pengembangan TRANSJATIM-AJAIB untuk Membangun Rutinitas Harian Pengguna

*Increasing TransJatim Usage With Gamification and Octalysis Framework*

Prototipe interaktif berbasis web untuk proyek akhir mata kuliah Gamifikasi (Kelompok INT 3). Desain ini menambahkan modul kebiasaan harian ke dalam tampilan **TRANSJATIM-AJAIB 2.0** yang sudah dikenal penumpang, dengan fokus awal pada pelajar dan mahasiswa serta penamaan fitur yang siap diperluas ke penumpang umum.

**Anggota Kelompok INT 3:**
1. Avicenna Al Ghifari Maljum Benamen (240535605316) 
2. Dakenza Choiruna Aqeelashafiq (240535607597)
3. Achmad Dwiky Fajarsyahputra (240535605526)

---

## Cara Menjalankan Prototipe

Prototipe ini memakai HTML, CSS, dan JavaScript statis tanpa dependensi tambahan.

1. **Buka langsung di browser:** klik dua kali file `index.html` di folder proyek.
2. **Atau jalankan server lokal (disarankan untuk rekam demo):**
   ```bash
   python -m http.server 8000
   ```
   Lalu buka `http://localhost:8000` di browser desktop (tampilan 16:9 dengan Panel Kontrol Demo) atau di ponsel (tampilan aplikasi penuh).

---

## Cara Menggunakan Aplikasi

Navigasi utama berada di 4 tab bawah:

1. **Beranda**
   - Ketuk bilah **Cari tujuan dan atur jadwal tiba** atau tombol **Mulai rute pertama** pada kartu di bawahnya.
   - Setelah rute tersimpan, kartu ini menampilkan progres kebiasaan 14 hari (`1 dari 2 hari berbeda`), pengingat cadangan waktu (jika diaktifkan), dan tombol **Catat tiba**.
   - Ikon bulat di bawahnya tetap mempertahankan menu AJAIB yang sudah familier (`Tiket Bus`, `Tiket Luxury`, `Info Koridor`, `Peta Koridor`, `Panduan Pemula`, `Stempel Halte`, `Halte AR`, `Layanan URC`).
2. **Rute Rutin**
   - **Jadwal Tiba:** pilih koridor Trans Jatim (`Koridor I Malang Raya`, `Koridor 1 Sda–Sby–Gresik`, atau `Koridor 5 Surabaya–Bangkalan`), atur jam tiba, dan geser slider **Cadangan waktu aman** untuk membandingkan slot berangkat *Lega*, *Sedang*, dan *Padat*. Ketuk **Simpan Rute Rutinku** untuk menyimpan jadwal, atau **Ajak teman** untuk berbagi rencana berangkat.
   - **Stempel Halte:** lihat koleksi kartu stempel halte. Setiap hari perjalanan membuka maksimal 1 stempel baru berisi info praktis di sekitar halte.
   - **Peta Koridor:** ketuk wilayah koridor di peta Jawa Timur untuk melihat halte yang sudah terbuka maupun pratinjau stempel pada koridor yang masih terkunci.
3. **Tiket**
   - Menampilkan simulasi tiket pelajar QRIS (`Rp2.500`, transit gratis di bawah 2 jam) beserta tombol **Simulasi scan dan catat tiba** untuk memicu evaluasi waktu rencana vs aktual dan membuka stempel.
4. **Profil**
   - Menampilkan **Ringkasan Hemat** (estimasi penghematan biaya, waktu bebas menyetir, dan pengurangan emisi $\text{CO}_2$ dibanding motor pribadi berdasarkan faktor IPCC/KLHK/ITDP), lencana pencapaian, serta **Promo Loyalitas Mitra Halte**.

---

## Cara Memakai Panel Kontrol Demo (Untuk Video Pitching 16:9)

Di layar desktop, sebelah kanan frame ponsel tersedia **Kontrol Demo** agar alur presentasi berjalan cepat tanpa perlu mengulang dari awal:

- **Tombol Fase 1–5 (`1. Discovery` sampai `5. Endgame`):** melompat langsung ke kondisi data di tiap fase perjalanan pengguna.
- **Simulasi 8 mnt sebelum bus:** memunculkan banner pengingat opsional (CD8) di Beranda dan angka pada ikon lonceng.
- **Indikator Core Drive (`CD1`–`CD8`):** menyala otomatis sesuai mekanisme yang baru saja dipicu saat demo.
- **Sembunyikan panel demo:** tombol di kanan atas layar untuk menyembunyikan panel kontrol saat merekam cuplikan layar HP bersih (misalnya untuk *hook* atau *thumbnail*).
- **Reset:** mengembalikan simulasi ke kondisi awal (*Discovery*).

---

## Isi Dokumen di Repositori

- `index.html`, `styles.css`, `app.js` — kode prototipe interaktif AJAIB 2.0.
- `INT_Gamifikasi_Kel_3 (2).xlsx` — lembar kerja resmi (Strategy Dashboard, Matrix 8 Core Drives, 4 Experience Phases, dan Rubrik Penilaian).
- `KONSEP_LENGKAP.md` — dokumentasi lengkap latar belakang, studi kasus Harjon (2026), inspirasi transit Jepang, dasar ilmiah estimasi $\text{CO}_2$, dan skor Octalysis.

> **Catatan:** Verifikasi tiket QRIS, posisi bus, dan laporan kepadatan pada prototipe ini bersifat simulasi lokal di browser tanpa backend.
