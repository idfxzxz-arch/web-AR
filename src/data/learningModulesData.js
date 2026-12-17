export const learningModulesData = [
  {
    id: 1,
    cpmk: "CPMK 2",
    meeting: "Minggu 2–3 RPS | LK-01",
    title: "Identifikasi Peluang Bisnis Digital & Business Model Canvas (BMC)",
    badge: "Peluang Usaha & BMC",
    duration: "2 x 150 Menit",
    summary: "Memahami perbedaan usaha konvensional dan technopreneurship, mencari peluang usaha dari masalah nyata pada layanan PT WD Group Solo, serta menuangkannya ke dalam 9 blok Business Model Canvas (LK-01).",
    objectives: [
      "Membedakan karakteristik kewirausahaan biasa dengan technopreneurship.",
      "Menemukan peluang produk teknologi/phygital dari masalah operasional 6 divisi aktif PT WD Group Solo.",
      "Menyusun draf awal 9 blok Business Model Canvas (BMC) pada menu BMC Workspace dan Lembar Kerja LK-01."
    ],
    sections: [
      {
        heading: "1. Mengapa Harus Berangkat dari Masalah Nyata?",
        content: `Riset pada mahasiswa perguruan tinggi menunjukkan bahwa bagian mencari peluang usaha digital masih menjadi titik yang paling lemah—rata-rata skor benar hanya 34,5% pada survei Simovic et al. (2023) dan sekitar 30% pada studi Sánchez-Vera & López-Vicent (2024).

Karena itu, mahasiswa S1 Teknik Komputer Universitas Muhammadiyah Karanganyar (UMUKA) perlu membiasakan diri memulai ide produk dari masalah nyata yang ditemui pengguna di lapangan, bukan sekadar membuat tampilan digital tanpa ada calon pembelinya.`
      },
      {
        heading: "2. Perbandingan Wirausaha Biasa vs Technopreneurship",
        comparison: [
          {
            aspect: "Modal Utama Bersaing",
            conventional: "Bersaing harga pada barang cetak atau jasa umum yang sudah banyak dijual.",
            techno: "Mengandalkan inovasi teknologi (3D/Web AR, QR/NFC, sistem RSVP & analitik data) yang memberi nilai tambah nyata."
          },
          {
            aspect: "Peluang Berkembang",
            conventional: "Menambah omzet berarti harus mencetak ulang banyak stok atau menambah tenaga manual.",
            techno: "Lebih mudah diperluas (scalable) lewat template digital, sistem langganan web, dan integrasi data."
          },
          {
            aspect: "Nilai Pembeda",
            conventional: "Harga murah dan desain cetak statis.",
            techno: "Pengalaman interaktif 3D/AR tanpa instalasi, otomasi data tamu, dan efisiensi anggaran klien."
          },
          {
            aspect: "Tantangan Utama",
            conventional: "Perang harga dengan vendor undangan atau EO serupa.",
            techno: "Memastikan produk phygital benar-benar dibutuhkan pasar dan berjalan mulus di berbagai perangkat tamu."
          }
        ]
      },
      {
        heading: "3. Studi Kasus PT WD Group Solo: Undangan Digital Web AR",
        content: `PT WD Group Solo mengelola 6 divisi aktif: WD Music Class, WD Event Organizer & WD Sky Organizer, WD Production & IT (fotografer, videografer, sistem IT), WD Entertainment, WD Workshop, dan WD Les Pendidikan.

Dari layanan nyata divisi acara & IT tersebut, diangkat **1 produk studi kasus unggulan**, yaitu **Undangan Digital Web AR (AR Pop-Up Card)** untuk menjawab:
1. **Biaya Cetak Mahal & Pemborosan Kertas**: Klien pernikahan/acara di WD Sky Organizer & WD Event Organizer butuh undangan berkesan tanpa cetak tebal.
2. **Kesulitan Mendata Tamu (RSVP) & Lokasi**: Integrasi modul RSVP online, buku tamu real-time, peta GPS, dan kalender pintar mempermudah panitia serta tamu.
3. **Diferensiasi Visual 3D/Web AR**: Miniatur venue/pelaminan pop-up 3D via QR/NFC langsung di browser HP menjadi nilai jual premium.`
      },
      {
        heading: "4. Tugas Lembar Kerja LK-01 (Business Model Canvas 9 Blok)",
        content: `Tuangkan peluang usaha kelompok Anda ke dalam 9 kotak BMC Osterwalder (2010) di menu **BMC Workspace**: Customer Segments, Value Propositions, Channels, Customer Relationships, Revenue Streams, Key Resources, Key Activities, Key Partnerships, dan Cost Structure.`
      }
    ],
    checklist: [
      "Mampu menjelaskan beda usaha biasa dengan technopreneurship",
      "Mampu membedah peluang bisnis Undangan Digital Web AR pada layanan PT WD Group Solo",
      "Mampu mengisi draf 9 kotak BMC pada LK-01 dan BMC Workspace"
    ],
    relatedProductId: "ar-popup-card"
  },
  {
    id: 2,
    cpmk: "CPMK 2 & 5",
    meeting: "Minggu 4–5 RPS | LK-02",
    title: "Ekosistem Startup Digital & Strategi Digital Marketing Berbasis AR",
    badge: "Ekosistem & Digital Marketing",
    duration: "2 x 150 Menit",
    summary: "Memetakan pihak pendukung dalam ekosistem startup digital serta menyusun rencana promosi digital yang memanfaatkan demo interaktif 3D dan Web AR (LK-02).",
    objectives: [
      "Mengenali peran inkubator bisnis, komunitas teknologi, penyedia percetakan/server cloud, mitra industri, dan pendanaan tahap awal.",
      "Merancang rencana promosi digital bagi produk undangan digital maupun layanan kreatif.",
      "Memanfaatkan tampilan 3D/Web AR sebagai media demo yang membuat calon klien lebih mudah yakin."
    ],
    sections: [
      {
        heading: "1. Pihak Pendukung di Ekosistem Startup",
        content: `Usaha rintisan (startup) tidak berjalan sendirian. Di sekitarnya ada ekosistem yang saling membantu:
- **Inkubator Kampus & Mentor**: Tempat belajar validasi ide, bimbingan bisnis, dan uji coba produk awal.
- **Mitra Industri & Penyedia Layanan**: Seperti PT WD Group Solo (WD Sky Organizer & WD Event Organizer sebagai pengguna layanan, WD Workshop untuk produksi kartu phygital, dan WD Production & IT untuk sistem web) serta layanan cloud/percetakan.
- **Investor & Pendanaan Awal**: Mulai dari dana hibah kampus (PKM/P2MW), angel investor, hingga modal ventura ketika usaha siap diperluas.`
      },
      {
        heading: "2. Strategi Digital Marketing dengan Bantuan Web AR",
        content: `Penelitian Mardatillah et al. (2024) dan Putri et al. (2024) menunjukkan bahwa menampilkan produk memakai teknologi Augmented Reality membuat promosi digital lebih menarik, membantu calon pembeli membayangkan detail produk lebih dekat, dan memberi keunggulan dibanding sekadar foto 2D biasa.

Pada divisi jasa dan produk kreatif seperti **WD Sky Organizer** (wedding/event), **WD Music Class**, **WD Production & IT** (foto, video, IT), dan **WD Les Pendidikan**, promosi lewat media sosial (Instagram/TikTok) dan Google Lokal dapat digabungkan dengan tautan demo Web AR. Calon pengantin atau klien acara cukup membuka link dari browser HP untuk melihat wujud 3D **Undangan Digital Web AR (AR Pop-Up Card)** sebelum memesan.`
      },
      {
        heading: "3. Tugas Lembar Kerja LK-02",
        content: `Petakan siapa saja mitra ekosistem proyek kelompok Anda, tentukan profil calon pembeli utamanya, susun rencana konten di media digital, lalu rancang bagaimana tautan Web AR KREAR dipakai saat menawarkan produk undangan digital atau layanan kreatif ke klien.`
      }
    ],
    checklist: [
      "Mampu memetakan mentor, penyedia layanan, dan mitra industri dalam proyek kelompok",
      "Mampu menentukan target pembeli dan media promosi digital yang tepat",
      "Mampu menyiapkan skenario demo produk memakai Web AR pada LK-02"
    ],
    relatedProductId: "ar-popup-card"
  },
  {
    id: 3,
    cpmk: "CPMK 3 & 4",
    meeting: "Minggu 6–7 RPS | LK-03",
    title: "Penyusunan Proposal Bisnis Digital & Teknik Presentasi Pitch Deck",
    badge: "Proposal & Pitch Deck",
    duration: "2 x 150 Menit",
    summary: "Mengubah rencana bisnis menjadi proposal yang runtut, membagi peran kolaborasi tim startup (Hacker–Hipster–Hustler), serta menyusun bahan presentasi Pitch Deck 10 slide (LK-03).",
    objectives: [
      "Menyusun struktur proposal bisnis digital dari analisis masalah sampai perkiraan biaya awal.",
      "Membagi tugas kolaborasi tim secara jelas antara peran Hacker, Hipster, dan Hustler.",
      "Merancang materi presentasi Pitch Deck singkat 10 slide selama 5 menit yang meyakinkan."
    ],
    sections: [
      {
        heading: "1. Struktur Proposal Bisnis & Peran Tim Startup",
        content: `Studi Sánchez-Vera & López-Vicent (2024) menunjukkan mahasiswa juga masih perlu latihan menyusun langkah pelaksanaan bisnis secara nyata (capaian baru 42%). Untuk itu, proposal bisnis perlu memuat masalah, uraian fitur produk digital/phygital, analisis pesaing, BMC, tim pelaksana, dan perkiraan biaya HPP.

Dalam proyek kelompok, bagi tugas tim menjadi tiga peran utama:
- **Hacker**: Mengurus arsitektur sistem web, integrasi QR/NFC, database RSVP/analitik tamu, dan penyematan aset 3D WebXR.
- **Hipster**: Merancang estetika desain 3D di Blender, tata letak kartu undangan, antarmuka pengguna (UI/UX), dan desain presentasi.
- **Hustler**: Mengatur perhitungan biaya paket, strategi pemasaran digital, kerja sama dengan mitra EO/percetakan, dan presentasi bisnis.`
      },
      {
        heading: "2. Alur Pitch Deck 10 Slide dalam 5 Menit",
        content: `Agar presentasi di depan dosen penguji dan mitra PT WD Group Solo tetap padat dan jelas:
1. **Menit 1 — Masalah & Pembuka**: Tunjukkan kendala nyata yang merugikan waktu atau biaya klien acara.
2. **Menit 2 — Solusi & Demo 3D/AR**: Tampilkan model 3D atau proyeksi Web AR KREAR agar mitra langsung melihat konsep Undangan Digital Web AR.
3. **Menit 3 — Pasar & 9 Blok BMC**: Jelaskan siapa pembelinya (calon pengantin, korporat, vendor EO) dan kenapa mereka memilih solusi kita.
4. **Menit 4 — Biaya & Harga Jual**: Paparkan modal produksi (desain 3D, server, cetak/NFC), harga jual paket, dan target balik modal.
5. **Menit 5 — Tim & Kerja Sama**: Kenalkan peran tim (Hacker–Hipster–Hustler) dan rencana uji coba produk.`
      }
    ],
    checklist: [
      "Tim sudah membagi peran Hacker, Hipster, dan Hustler secara tertulis",
      "Memahami isi wajib proposal bisnis dan kerangka Pitch Deck 10 slide (LK-03)",
      "Memahami cara membuka wawasan proses digitalisasi 3D pada menu Pipeline 3D sebagai pelengkap proposal"
    ],
    relatedProductId: "ar-popup-card"
  },
  {
    id: 4,
    cpmk: "CPMK 6",
    meeting: "Minggu 13 RPS | LK-04",
    title: "Integrasi Teknologi (Web AR, QR/NFC, AI, Data) & Eksplorasi Prototipe 3D",
    badge: "Teknologi Digital & Lab AR",
    duration: "150 Menit",
    summary: "Menganalisis penerapan teknologi digital (Web AR, QR/NFC, sistem RSVP, analitik tamu/AI) dalam produk bisnis serta menguji langsung ukuran asli dan 4 titik komponen Undangan Digital Web AR PT WD Group Solo di Laboratorium 3D & AR (LK-04).",
    objectives: [
      "Menjelaskan peran Web AR, QR/NFC, manajemen data RSVP, dan analitik tamu dalam meningkatkan nilai jual produk kreatif.",
      "Memahami standar file web ringan (.glb kompresi Draco <= 5 MB dan .usdz) agar lancar dibuka di Wi-Fi kampus.",
      "Melakukan pengamatan 360 derajat, inspeksi 4 titik komponen utama, dan proyeksi Web AR 1:1 terhadap produk Undangan Digital Web AR PT WD Group Solo."
    ],
    sections: [
      {
        heading: "1. Mengapa Web AR Dipakai Tanpa Instal Aplikasi?",
        content: `Tinjauan sistematis Gonza Atarama et al. (2024) menunjukkan pemanfaatan Augmented Reality membantu pemahaman materi serta motivasi belajar mahasiswa dan menyarankan strategi pemakaian HP pribadi (BYOD), didukung temuan Putri et al. (2024) pada produk ekonomi kreatif. Selain itu, agar kuliah kewirausahaan digital tetap berjalan lancar dengan akses internet dan perangkat mahasiswa yang beragam (Fourqoniah et al., 2025), media perlu dibuat ringan dan mudah dibuka.

Oleh karena itu, media KREAR dibuat berbasis Web AR tanpa instalasi aplikasi tambahan. Model 3D dioptimasi di Blender 4.x memakai kompresi Draco agar ukuran file **.glb** di bawah **5 MB** (Google Developers, 2023) untuk laptop/Android serta format **.usdz** untuk Safari iPhone.`
      },
      {
        heading: "2. Praktik Eksplorasi Undangan Digital Web AR PT WD Group Solo (LK-04)",
        content: `Buka menu **Laboratorium 3D & AR** lalu amati produk studi kasus **Undangan Digital Web AR (AR Pop-Up Card)** milik PT WD Group Solo (WD Sky Organizer, WD Event Organizer & WD Production & IT).

Putar objek 360°, klik keempat titik penjelas komponennya (**01. QR/Tag NFC Web AR**, **02. Miniatur Venue Pop-Up 3D**, **03. Modul RSVP & Buku Tamu**, dan **04. Navigasi GPS & Kalender**), lalu coba tekan **"PROYEKSI MEJA (WEB AR)"** di HP untuk melihat ukuran aslinya di atas meja kelas. Catat temuan dan ide fitur Web AR / AI / Data baru pada **LK-04**.`
      }
    ],
    checklist: [
      "Mencoba putar 360° dan mengeklik 4 titik penjelas komponen pada Undangan Digital Web AR",
      "Mencoba proyeksi Web AR skala 1:1 di meja menggunakan HP (atau Mode 3D sentuh)",
      "Mengisi hasil evaluasi skala & ide pengembangan Web AR/AI/Data pada LK-04"
    ],
    relatedProductId: "ar-popup-card"
  },
  {
    id: 5,
    cpmk: "CPMK 3–6",
    meeting: "Minggu 14–15 RPS | Finalisasi",
    title: "Finalisasi Proyek, Hitungan Kelayakan Usaha, Kuis, & Evaluasi Diri",
    badge: "Finansial & Evaluasi Akhir",
    duration: "2 x 150 Menit",
    summary: "Memeriksa kelengkapan akhir proyek bisnis, menghitung modal produksi (HPP), harga jual, serta titik balik modal (BEP), lalu menyelesaikan Kuis 15 Soal dan Evaluasi Diri 5 Dimensi Radar.",
    objectives: [
      "Menghitung modal produksi (COGS/HPP), menentukan harga jual berbasis manfaat (Value-Based Pricing), dan memperkirakan BEP.",
      "Memahami kriteria Product-Market Fit sebelum presentasi akhir.",
      "Mengerjakan 15 soal kuis formatif dan mengisi angket Evaluasi Diri 5 dimensi kompetensi di website."
    ],
    sections: [
      {
        heading: "1. Hitungan Modal, Harga Jual, dan Balik Modal (BEP)",
        content: `Menjelang presentasi proyek akhir, setiap kelompok memastikan perhitungan bisnisnya masuk akal:
- **Modal Produksi (COGS / HPP)**: Menjumlahkan biaya desain aset 3D, sewa server/cloud, pengadaan kartu/stiker NFC dan cetak kartu phygital di WD Workshop, serta biaya pengembangan sistem web.
- **Harga Jual (Value-Based Pricing)**: Menentukan harga paket bukan sekadar menutup biaya cetak/server, melainkan sesuai nilai eksklusivitas, penghematan kertas, dan kemudahan manajemen tamu yang dirasakan klien.
- **Titik Balik Modal (BEP) & Product-Market Fit**: Menghitung berapa paket yang harus terjual untuk balik modal dan memastikan calon klien benar-benar bersedia membayar solusi tersebut.`
      },
      {
        heading: "2. Evaluasi Pemahaman & Profil Kompetensi (5 Dimensi Radar)",
        content: `Setelah semua modul dan lembar kerja selesai:
1. Isi draf 9 blok kanvas, muat contoh studi kasus, lalu cetak atau simpan PDF ringkasan **BMC Workspace** untuk dilampirkan di laporan akhir kelompok.
2. Kerjakan **15 soal Kuis Formatif** untuk mengecek pemahaman dari Modul 1 sampai Modul 5.
3. Isi **Evaluasi Diri 5 Dimensi** (adaptasi Mashudi et al., 2025) di menu Evaluasi Radar untuk melihat grafik kekuatan dan aspek yang masih perlu ditingkatkan.`
      }
    ],
    checklist: [
      "Sudah menghitung HPP, harga jual, dan target BEP proyek kelompok",
      "Sudah mengerjakan 15 soal Kuis Formatif dengan hasil minimal 70%",
      "Sudah mengisi 15 butir Evaluasi Diri dan melihat grafik Radar 5 Dimensi"
    ],
    relatedProductId: "ar-popup-card"
  }
];
