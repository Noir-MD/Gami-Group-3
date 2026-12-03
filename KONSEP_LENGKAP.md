# Pengembangan TRANSJATIM-AJAIB untuk Membangun Rutinitas Harian Pengguna

**Subjudul:** *Meningkatkan Penggunaan TransJatim dengan Gamification dan Octalysis Framework*

---

## 1. Latar Belakang & Evaluasi Sistem Saat Ini

Aplikasi resmi **TRANSJATIM-AJAIB 2.0** sudah menyediakan fitur operasional yang lengkap: pelacakan posisi bus (*live tracking*), daftar rute dan halte di 9 koridor aktif (Gerbangkertosusila Koridor I–VII dan Malang Raya Koridor I–II), pembelian tiket digital QRIS (tarif pelajar/mahasiswa Rp2.500 dan umum Rp5.000 dengan transit gratis di bawah 2 jam), *AR Shelter*, *Protect Me*, serta layanan aduan URC.

Meski fungsional, desain aplikasi saat ini masih **function-focused**. Aplikasi mengasumsikan calon penumpang akan rutin naik bus cukup dengan diberi peta armada dan tombol beli tiket. Kenyataannya, pengguna baru menghadapi hambatan psikologis sebelum dan saat perjalanan pertama: ragu apakah estimasi kedatangan akurat, khawatir bus jam sibuk sudah penuh, dan bingung kapan harus berangkat dari rumah.

Studi **Frederikus Harjon (2026)** pada pengguna Trans Jatim Koridor I Malang Raya (*Gajayana*, $n=100$) dipakai sebagai **studi kasus sekunder** untuk memvalidasi masalah ini. Hasil *Importance-Performance Analysis* (IPA) menempatkan **ketepatan waktu kedatangan bus sesuai aplikasi**, **konsistensi waktu tempuh**, dan **kepadatan jam sibuk** (*load factor* mencapai 120%) pada Kuadran I (prioritas perbaikan utama). Ketidakpastian inilah yang mendorong pengguna baru kembali memakai sepeda motor pribadi.

### Pemilihan Segmen Awal
Tahap awal difokuskan pada **pelajar dan mahasiswa** di koridor Trans Jatim Jawa Timur dengan tiga alasan:
1. Tarif pelajar sudah sangat terjangkau (Rp2.500) dibanding biaya BBM dan parkir motor harian.
2. Jadwal keberangkatan relatif tetap (jam masuk sekolah/kuliah), sehingga cocok untuk membangun kebiasaan.
3. Tingkat adopsi aplikasi digital tinggi.

Penamaan fitur di dalam aplikasi sengaja dibuat **umum** (`Jadwal Tiba`, `Rute Rutinku`, `Video Panduan Pemula`, `Stempel Halte`, `Ringkasan Hemat`, `Peta Koridor`) agar di pengembangan lanjutan dapat langsung diperluas ke pekerja komuter dan penumpang umum.

---

## 2. Inspirasi Sistem Transit Jepang

Rancangan kebiasaan dan eksplorasi rute dalam proyek ini terinspirasi dari praktik operator transit publik Jepang (seperti **JR East**):
- **JR East *EKITAG* (Digital *Eki Stamp*):** Tradisi stempel stasiun di Jepang didigitalkan menjadi koleksi stempel berbasis lokasi/NFC saat penumpang tiba di stasiun. Konsep ini diadaptasi menjadi **Stempel & Kartu Halte** (dengan batas klaim maksimal 1 kartu baru per hari) serta fitur sekunder **Peta Eksplorasi Koridor**.
- **Indikator Kepadatan & *Tokyo Nudge*:** Aplikasi komuter Jepang menampilkan tingkat kepadatan gerbong dan mendorong perjalanan di jam lengang (*off-peak*) lewat insentif mitra stasiun. Konsep ini diadaptasi menjadi indikator kepadatan bus dari laporan sesama penumpang, perencana cadangan waktu (*buffer*), dan skema penawaran loyalitas dari pemerintah daerah/mitra sekitar halte.

---

## 3. Dasar Ilmiah Estimasi Penghematan (Biaya, Waktu, & Emisi $\text{CO}_2$)

Untuk memperkuat **CD1 (Epic Meaning & Calling)** tanpa mengklaim angka asal-asalan, fitur **Ringkasan Hemat** menampilkan tiga estimasi transparan yang dibandingkan terhadap perjalanan menggunakan sepeda motor pribadi:

1. **Pengurangan Jejak Karbon ($\text{CO}_2$):**
   - Mengacu pada pedoman **IPCC 2006**, **KLHK**, dan studi **ITDP Indonesia**, sepeda motor bensin (100–150 cc, rata-rata okupansi ~1,1 orang) mengemisikan sekitar **55–90 $\text{g CO}_2/\text{passenger-km}$**.
   - Bus BRT dengan tingkat keterisian operasional yang sehat (30–50+ penumpang) mengemisikan sekitar **20–50 $\text{g CO}_2/\text{passenger-km}$**.
   - Selisih konservatif rata-rata adalah **$\approx 40\text{ g CO}_2/\text{passenger-km}$** (contoh: satu perjalanan 10 km menggantikan motor menghemat sekitar **0,4 kg $\text{CO}_2$**). Aplikasi menyertakan catatan bahwa angka bersifat estimasi dan bergantung pada jarak serta tingkat keterisian bus.
2. **Penghematan Biaya Perjalanan:**
   - Membandingkan tarif pelajar Trans Jatim **Rp2.500** (termasuk transit gratis $<2$ jam) terhadap perkiraan konsumsi BBM motor dan biaya parkir harian.
3. **Waktu Bebas Menyetir di Kemacetan:**
   - Menghitung total menit perjalanan di dalam bus yang dapat dipakai pengguna untuk beristirahat, membaca, atau menyiapkan materi tanpa harus fokus menyetir di kemacetan.

---

## 4. Pemetaan & Keseimbangan 8 Core Drives (Octalysis)

Setiap Core Drive dari buku *Actionable Gamification* (Yu-kai Chou) dipetakan ke mekanisme konkret yang bekerja secara implisit di dalam alur perjalanan AJAIB:

| Core Drive | Sifat (Hat / Brain) | Skor (0–10) | Mekanisme Utama | Teknik Game (Chou) |
| :--- | :--- | :---: | :--- | :--- |
| **CD1: Epic Meaning & Calling** | White Hat · Tengah | **6** | Kartu Kontribusi Perjalanan (estimasi $\text{CO}_2$, biaya, waktu) + penghitung kolektif sekoridor | *Narrative (#10)*, *Humanity Hero (#27)* |
| **CD2: Development & Accomplishment** | White Hat · Left Brain | **8** | Tantangan 14 hari (`1/2 → 2/2`), progress bar mingguan, tombol aksi utama yang disorot, badge bertahap | *Progress Bars (#4)*, *Achievement Symbols (#2)*, *Glowing Choice (#28)*, *Desert Oasis (#38)* |
| **CD3: Empowerment of Creativity & Feedback** | White Hat · Right Brain | **8** | Perencana `Jadwal Tiba` (slot lega vs padat), pengatur *buffer*, kalibrasi rencana vs aktual | *Meaningful Choices (#11)*, *Choice Perception (#89)*, *Milestone Unlock (#19)* |
| **CD4: Ownership & Possession** | Left Brain (Kontekstual) | **7** | `Rute Rutinku` dengan catatan halte & riwayat waktu tempuh + buku koleksi `Stempel Halte` & `Peta Koridor` | *Build-From-Scratch (#43)*, *Collection Sets (#16)*, *The Alfred Effect (#83)* |
| **CD5: Social Influence & Relatedness** | Right Brain (Kontekstual) | **7** | `Video Panduan Pemula` ramah dari sesama penumpang, bukti sosial kepadatan bus, tombol `Ajak Teman Sejalur` | *Mentorship (#61)*, *Conformity Anchor (#58)*, *Social Prods (#62)* |
| **CD6: Scarcity & Impatience** | Black Hat · Left Brain | **4** | Batas klaim 1 `Stempel Halte` baru per hari, slot tantangan jam lengang, pratinjau area peta terkunci, kuota promo mitra | *Magnetic Caps (#68)*, *Appointment Dynamics (#21)*, *Dangling (#44)* |
| **CD7: Unpredictability & Curiosity** | Black Hat · Right Brain | **6** | `Kartu Halte Kejutan` acak setelah tiba (kuliner hemat, jalur cepat kampus, fakta lokal) + mencocokkan prediksi tiba | *Mystery Boxes / Random Rewards (#72)*, *Easter Eggs (#30)*, *The Oracle Effect (#71)* |
| **CD8: Loss & Avoidance** | Black Hat · Tengah | **5** | Pengingat opsional (*opt-in*) saat cadangan waktu berangkat menipis + penanda sisa hari tantangan 14 hari (tanpa penalti poin) | *Countdown Timers (#65)*, *Evanescent Opportunities (#86)*, *Last Mile Drive (#53)* |

### Analisis Keseimbangan & Posisi PBL
- **Skor Octalysis Level 1:** Total jumlah kuadrat = $6^2 + 8^2 + 8^2 + 7^2 + 7^2 + 4^2 + 6^2 + 5^2 = \mathbf{339}$.
- **Dominasi White Hat (CD1, CD2, CD3):** Memberikan rasa mampu, kendali, dan makna jangka panjang tanpa memaksa pengguna.
- **Black Hat Terkendali (CD6, CD7, CD8):** Dipakai secukupnya untuk memecah keraguan awal, mendorong keberangkatan tepat waktu, dan menjaga rasa penasaran tanpa hukuman atau *dark pattern*.
- **Posisi PBL (*Points, Badges, Leaderboards*):** Poin dan badge tetap ada sebagai pelengkap pengakuan progres, bukan penggerak tunggal, sehingga desain terhindar dari *PBL Fallacy*.

---

## 5. Empat Fase Perjalanan Pengguna (*4 Experience Phases*)

1. **Discovery Phase:** Pengguna mengenal fitur baru lewat banner di AJAIB 2.0, kartu `Ringkasan Hemat` (ongkos Rp2.500 dan estimasi $\text{CO}_2$) yang dibagikan teman, cuplikan `Stempel Halte`, serta ajakan `Ajak Teman Sejalur`.
2. **Onboarding Phase:** Pengguna baru menonton `Video Panduan Pemula` singkat (opsional), mengatur `Jadwal Tiba` dengan tombol *Glowing Choice* `Simpan Rute Rutinku`, melihat indikator kepadatan dari penumpang lain, lalu menerima umpan balik perbandingan rencana vs aktual setelah perjalanan pertama.
3. **Scaffolding Phase:** Pengguna menuntaskan target `2/2` pada hari berbeda dalam 14 hari, menyesuaikan *buffer* waktu, memanfaatkan `Rute Rutinku` yang makin akurat (*The Alfred Effect*), menyalakan pengingat cadangan waktu (*opt-in*), dan membuka 1 `Stempel Halte` per hari perjalanan.
4. **Endgame Phase:** Saat naik Trans Jatim sudah menjadi rutinitas, fokus bergeser menjaga keterlibatan jangka panjang lewat:
   - **Kontributor 1-Ketuk:** Melaporkan tingkat kepadatan bus dan ketepatan waktu tiba untuk membantu pengguna lain.
   - **Insentif Loyalitas Pemerintah & Mitra:** Penawaran atau promo berkala dari pemerintah daerah dan UMKM sekitar halte bagi penumpang rutin.
   - **Peta Eksplorasi Koridor (Konsep Sekunder):** Mekanisme ala peta *open-world* yang membuka area koridor dan stempel halte baru di seluruh Jawa Timur ketika pengguna mencoba rute di luar kebiasaan hariannya.

---

## 6. Roadmap Pengembangan & Catatan Kejujuran Desain

- **Verifikasi Perjalanan:** Pada prototipe, status tiba disimulasikan lewat check-in tombol. Pada implementasi nyata di AJAIB 2.0, verifikasi terhubung langsung dengan tiket QRIS dan lokasi GPS halte tujuan.
- **Perluasan Segmen:** Setelah validasi awal pada segmen pelajar/mahasiswa, preset jadwal kerja dapat diaktifkan tanpa mengubah struktur antarmuka utama.
- **Keterbatasan Studi:** Target 40% retensi 14 hari dan skor Octalysis merupakan rancangan awal berbasis literatur yang perlu diuji langsung melalui uji coba pengguna.

---

## 7. Daftar Referensi

1. Chou, Yu-kai (2015). *Actionable Gamification: Beyond Points, Badges, and Leaderboards*. Octalysis Media. (Bab 2, 3, 5–14, 16 [Studi Kasus Waze], dan 17).
2. Harjon, Frederikus (2026). *Analisis Tingkat Kepuasan Pengguna Terhadap Pelayanan dan Fasilitas Bus Trans Jatim "Gajayana" Koridor I Rute Terminal Hamid Rusdi–Terminal Landungsari–Terminal Batu*. Repositori Universitas Tribhuwana Tunggadewi (UNITRI).
3. Dinas Perhubungan Provinsi Jawa Timur & Pemkot Malang (2025–2026). Informasi layanan koridor Trans Jatim dan fitur aplikasi TRANSJATIM-AJAIB 2.0.
4. IPCC (2006), Kementerian Lingkungan Hidup dan Kehutanan (KLHK), & ITDP Indonesia. Parameter faktor emisi transportasi darat perkotaan ($\text{g CO}_2/\text{passenger-km}$).
5. JR East. *EKITAG Digital Station Stamp* dan praktik manajemen kepadatan komuter berbasis data real-time.
