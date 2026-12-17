# KREAR: Media Pembelajaran Web AR Technopreneurship

> **Judul Skripsi:** Pengembangan KREAR: Media Pembelajaran Berbasis Augmented Reality untuk Meningkatkan Kompetensi Technopreneurship Mahasiswa melalui Digitalisasi Produk Industri Kreatif  
> **Program Studi:** Pendidikan Teknik Informatika (PTI) FKIP Universitas Muhammadiyah Surakarta  
> **Subjek Pengguna:** 15 Mahasiswa S1 Teknik Komputer Universitas Muhammadiyah Karanganyar (UMUKA)  
> **Mitra Industri (DUDI):** PT WD Group Solo  
> **Dosen Pengampu:** Wildan Deni Fahrezi, S.Pd., M.Pd.  

---

## 🚀 Fitur Utama KREAR

1. **Laboratorium Spasial WebXR Interaktif (3D & Web AR)**:
   - Orbit 360°, zoom in/out, pan, reset camera, dan fullscreen view.
   - 4 Titik Hotspot anotasi pada setiap prototipe untuk membedah fungsi rekayasa perangkat keras dan nilai komersial bisnisnya.
   - Proyeksi spasial 1:1 di meja fisik kelas menggunakan WebXR / Scene Viewer (Android) dan AR Quick Look USDZ (iOS Safari) tanpa instalasi APK.
   - Modal QR Code otomatis untuk pengguna laptop/desktop agar dapat memindai dan membuka prototipe di ponsel cerdas secara instan.

2. **3 Prototipe Produk Studi Kasus PT WD Group Solo (6 Unit Usaha Aktif)**:
   - `WD-LC-01`: Smart Stage Lighting Controller (WD Production, WD Workshop & WD Event Organizer)
   - `WD-EA-02`: IoT Smart Event Access Controller (WD Event Organizer, WD Sky Organizer & WD IT)
   - `WD-AM-03`: Digital Audio Level & Acoustic Monitor (WD Entertainment, WD Music Class & WD Production [Record Music])

3. **5 Modul Pembelajaran & LK-01 s.d. LK-04 Sesuai RPS Resmi UMUKA (Technopreneur / FSTTK / Semester III)**:
   - Modul 1 (CPMK 2 / Minggu 2–3 RPS): Identifikasi Peluang Bisnis Digital & Business Model Canvas (BMC) + LK-01
   - Modul 2 (CPMK 2 & 5 / Minggu 4–5 RPS): Ekosistem Startup Digital & Strategi Digital Marketing Berbasis AR + LK-02
   - Modul 3 (CPMK 3 & 4 / Minggu 6–7 RPS): Penyusunan Proposal Bisnis Digital & Teknik Presentasi Pitch Deck + LK-03
   - Modul 4 (CPMK 6 / Minggu 13 RPS): Integrasi Teknologi (IoT, AI, Big Data) & Eksplorasi Prototipe 3D/Web AR + LK-04
   - Modul 5 (CPMK 3–6 / Minggu 14–15 RPS): Finalisasi Proyek, Hitungan Kelayakan Usaha, Kuis 15 Soal, & Evaluasi Diri

4. **Interactive BMC Workspace**:
   - Kanvas 9 blok Osterwalder dengan auto-save ke `localStorage` (`krear_bmc_data`).
   - Tombol "Muat Contoh WD Group" untuk studi kasus Smart Stage Lighting Controller.
   - Ekspor / Cetak Dokumen via `window.print()` dengan layout bersih khusus cetak.

5. **Kuis Formatif 15 Butir Soal Terintegrasi**:
   - Pengerjaan interaktif 15 butir soal pilihan ganda dengan navigasi nomor soal.
   - Kalkulasi skor otomatis (0–100), passing grade 70%, efek konfeti saat lulus.
   - Review jawaban mahasiswa vs kunci benar disertai pembahasan pedagogis mendalam.

6. **Angket Evaluasi Diri 5 Dimensi & Pentagon Radar Chart (Mashudi et al., 2025)**:
   - 15 butir skala Likert 1–5 terbagi rata dalam 5 dimensi kompetensi.
   - Kalkulasi otomatis persentase capaian per dimensi: $S_d = (\text{Skor Riil} / 15) \times 100\%$.
   - Kategori capaian: Sangat Tinggi ($\ge 80\%$), Tinggi ($60\% \le S_d < 80\%$), Cukup ($40\% \le S_d < 60\%$), dan Perlu Peningkatan ($< 40\%$).
   - Visualisasi Pentagon Radar Chart menggunakan Chart.js (`react-chartjs-2`).
   - Rekomendasi personalisasi pengembangan kompetensi dan cetak laporan hasil evaluasi.

---

## 🛠️ Panduan Menjalankan Proyek

### 1. Instalasi Dependensi
```bash
npm install
```

### 2. Menjalankan Server Pengembangan Lokal
```bash
npm run dev
```
Akses aplikasi melalui browser di `http://localhost:3000`.

### 3. Build untuk Produksi & Deployment
```bash
npm run build
```
Hasil kompilasi siap didistribusikan di folder `dist/` untuk hosting gratis di:
- **Vercel** (`npx vercel`)
- **Cloudflare Pages**
- **GitHub Pages**

# web-AR
