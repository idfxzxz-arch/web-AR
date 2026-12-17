export const learningModulesData = [
  {
    id: 1,
    cpmk: "CPMK 2",
    meeting: "Minggu 2–3 RPS | LK-01",
    title: "Identifikasi Peluang Bisnis Digital & Business Model Canvas (BMC)",
    badge: "Peluang Usaha & BMC",
    duration: "2 x 150 Menit",
    summary: "Memahami perbedaan usaha konvensional dan technopreneurship, mencari peluang usaha dari studi kasus nyata Undangan Digital Berbasis AR (Lini Layanan WD IT — PT WD Group Solo), serta menuangkannya ke dalam 9 blok Business Model Canvas (LK-01).",
    objectives: [
      "Membedakan karakteristik kewirausahaan biasa dengan technopreneurship.",
      "Menemukan peluang inovasi digital pada 1 produk studi kasus nyata: Undangan Digital Berbasis AR (Lini Layanan WD IT, PT WD Group Solo).",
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
        heading: "3. Studi Kasus PT WD Group Solo (Lini WD IT): Undangan Digital Berbasis AR",
        content: `PT WD Group Solo mengelola berbagai unit aktif di sektor kreatif dan teknologi, salah satunya lini layanan **WD IT** yang bergerak di ranah ekonomi kreatif (*e-craft & entertainment*).

Dari layanan nyata tersebut, dipilih **1 konteks studi kasus proyek**, yaitu **Undangan Digital Berbasis AR** berupa kartu cetak ber-QR/barcode yang saat dipindai lewat smartphone menampilkan dua opsi konten interaktif:
1. **Konten Video Personal**: Menampilkan video ucapan/undangan digital yang terintegrasi dengan halaman RSVP.
2. **Visualisasi / Animasi 3D Pasangan Pengantin**: Memproyeksikan kartu Split-Floral 3D, cincin berputar, kartu RSVP, dan peta lokasi secara langsung lewat Web AR tanpa instalasi aplikasi.

Fokus utama modul **KREAR** bukan sekadar membuat undangan untuk dijual, melainkan melatih mahasiswa mengeksplorasi peluang inovasi produk, menyusun BMC (LK-01), analisis pasar (LK-02), pitch deck (LK-03), dan analisis teknologi (LK-04).`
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
- **Mitra Industri & Penyedia Layanan**: Seperti PT WD Group Solo (Lini Layanan WD IT di ranah e-craft & entertainment), penyedia percetakan kartu ber-QR/barcode, asosiasi WO/EO, serta layanan cloud hosting.
- **Investor & Pendanaan Awal**: Mulai dari dana hibah kampus (PKM/P2MW), angel investor, hingga modal ventura ketika usaha siap diperluas.`
      },
      {
        heading: "2. Strategi Digital Marketing dengan Bantuan Web AR",
        content: `Penelitian Mardatillah et al. (2024) dan Putri et al. (2024) menunjukkan bahwa menampilkan produk memakai teknologi Augmented Reality membuat promosi digital lebih menarik, membantu calon pembeli membayangkan detail produk lebih dekat, dan memberi keunggulan dibanding sekadar foto 2D biasa.

Pada studi kasus **Undangan Digital Berbasis AR** dari lini layanan **WD IT (PT WD Group Solo)**, promosi lewat media sosial (Instagram/TikTok) dan Google Profil Bisnis dapat digabungkan dengan tautan demo Web AR. Calon pengantin atau klien acara cukup memindai QR atau membuka tautan dari browser HP untuk langsung melihat wujud 3D kartu Split-Floral dan pratinjau Video Personal sebelum memesan.`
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
- **Hacker**: Mengurus arsitektur sistem web, integrasi kode QR/barcode & Web AR, database RSVP/lokasi peta, serta penyematan aliran video overlay.
- **Hipster**: Merancang estetika desain 3D di Blender, tata letak kartu Split-Floral, antarmuka pengguna (UI/UX), dan desain presentasi.
- **Hustler**: Mengatur perhitungan biaya paket (Tier Ekonomis vs Tier Premium), strategi pemasaran digital, kerja sama dengan mitra WD IT/EO, dan presentasi bisnis.`
      },
      {
        heading: "2. Alur Pitch Deck 10 Slide dalam 5 Menit",
        content: `Agar presentasi di depan dosen penguji dan mitra PT WD Group Solo tetap padat dan jelas:
1. **Menit 1 — Masalah & Pembuka**: Tunjukkan kendala biaya cetak undangan konvensional, pemborosan kertas, dan sulitnya pendataan RSVP tamu.
2. **Menit 2 — Solusi & Demo 3D/AR**: Tampilkan model 3D Split-Floral dan layar Video Overlay di Web AR KREAR agar mitra melihat langsung wujud Undangan Digital WD IT.
3. **Menit 3 — Pasar & 9 Blok BMC**: Jelaskan segmen pembelinya (calon pengantin, WO/EO, instansi) dan proposisi nilai kedua paket inovasinya.
4. **Menit 4 — Biaya & Harga Jual**: Paparkan modal produksi (desain 3D/video, server, cetak QR), perbandingan harga Tier Ekonomis vs Tier Premium, dan target balik modal.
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
    title: "Integrasi Teknologi Digital (Web AR, Video Overlay, QR/Barcode) & Eksplorasi 3D",
    badge: "Teknologi Digital & Lab AR",
    duration: "150 Menit",
    summary: "Menganalisis penerapan teknologi digital (Web AR, Video Personal, Animasi 3D, QR/barcode, sistem RSVP) dalam produk bisnis serta menguji langsung studi kasus Undangan Digital WD IT (PT WD Group Solo) di Laboratorium 3D & AR (LK-04).",
    objectives: [
      "Menjelaskan peran Web AR, Konten Video Personal, Animasi 3D, QR/barcode, dan sistem RSVP dalam meningkatkan nilai jual produk ekonomi kreatif.",
      "Memahami standar file web ringan (.glb kompresi Draco <= 5 MB dan .usdz) agar lancar dibuka di Wi-Fi kampus.",
      "Melakukan pengamatan 360 derajat, inspeksi 4 titik komponen utama, pratinjau Video Personal, dan proyeksi Web AR 1:1 pada studi kasus Undangan Digital WD IT."
    ],
    sections: [
      {
        heading: "1. Mengapa Web AR Dipakai Tanpa Instal Aplikasi?",
        content: `Tinjauan sistematis Gonza Atarama et al. (2024) menunjukkan pemanfaatan Augmented Reality membantu pemahaman materi serta motivasi belajar mahasiswa dan menyarankan strategi pemakaian HP pribadi (BYOD), didukung temuan Putri et al. (2024) pada produk ekonomi kreatif. Selain itu, agar kuliah kewirausahaan digital tetap berjalan lancar dengan akses internet dan perangkat mahasiswa yang beragam (Fourqoniah et al., 2025), media perlu dibuat ringan dan mudah dibuka.

Oleh karena itu, media KREAR dibuat berbasis Web AR tanpa instalasi aplikasi tambahan. Model 3D dioptimasi di Blender 4.x memakai kompresi Draco agar ukuran file **.glb** di bawah **5 MB** (Google Developers, 2023) untuk laptop/Android serta format **.usdz** untuk Safari iPhone.`
      },
      {
        heading: "2. Praktik Eksplorasi Undangan Digital WD IT Berbasis AR (LK-04)",
        content: `Buka menu **Laboratorium 3D & AR** lalu amati konteks studi kasus **Undangan Digital Berbasis AR** dari mitra **PT WD Group Solo (lini layanan WD IT)**.

Cobalah dua opsi konten interaktif saat simulasi pemindaian QR/barcode: pratinjau **Konten Video Personal** serta **Visualisasi / Animasi 3D** tema Split-Floral. Putar objek 360°, klik keempat titik penjelas komponennya, lalu tekan **"PROYEKSI MEJA (WEB AR)"** di HP untuk melihat ukuran aslinya di atas meja kelas. Catat temuan dan ide inovasi produk pada **LK-04**.`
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
        heading: "1. Hitungan Modal, Harga Jual (2 Tier Paket), dan Balik Modal (BEP)",
        content: `Menjelang presentasi proyek akhir, setiap kelompok memastikan perhitungan bisnisnya membandingkan dua opsi paket Undangan Digital WD IT:
- **Paket Video Personal (AR Video Overlay — Tier Ekonomis)**: Menggunakan 1 file video singkat \`.mp4\` terkompresi ringan (30–60 detik) yang menempel di atas kartu dengan tombol overlay Google Maps & RSVP. Produksi lebih cepat dan fleksibel mengikuti foto/video klien.
- **Paket Visualisasi / Animasi 3D (AR 3D Miniatur — Tier Premium Value-Based Pricing)**: Menggunakan model 3D *stylized/low-poly* beranimasi ringan (salam, partikel, *floating text*, \`.glb\` Draco <= 5 MB / \`.usdz\`). Menawarkan efek *wow* 360° dengan harga premium berbasis nilai tambah.
- **Titik Balik Modal (BEP) & Product-Market Fit**: Menghitung berapa paket dari masing-masing tier yang harus terjual untuk menutup biaya produksi (HPP) dan memastikan calon klien bersedia membayar.`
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
