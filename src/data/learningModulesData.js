export const learningModulesData = [
  {
    id: 1,
    cpmk: "CPMK 2",
    meeting: "Minggu 2–3 RPS | LK-01",
    title: "Identifikasi Peluang Bisnis Digital & Business Model Canvas (BMC)",
    badge: "Peluang Usaha & BMC",
    duration: "2 x 150 Menit",
    summary: "Memahami perbedaan usaha konvensional dan technopreneurship, mencari peluang usaha dari masalah nyata pada 6 divisi aktif PT WD Group Solo, serta menuangkannya ke dalam 9 blok Business Model Canvas (LK-01).",
    objectives: [
      "Membedakan karakteristik kewirausahaan biasa dengan technopreneurship.",
      "Menemukan peluang produk teknologi dari masalah operasional 6 divisi aktif PT WD Group Solo.",
      "Menyusun draf awal 9 blok Business Model Canvas (BMC) pada menu BMC Workspace dan Lembar Kerja LK-01."
    ],
    sections: [
      {
        heading: "1. Mengapa Harus Berangkat dari Masalah Nyata?",
        content: `Riset pada mahasiswa perguruan tinggi menunjukkan bahwa bagian mencari peluang usaha digital masih menjadi titik yang paling lemah—rata-rata skor benar hanya 34,5% pada survei Simovic et al. (2023) dan sekitar 30% pada studi Sánchez-Vera & López-Vicent (2024).

Karena itu, mahasiswa S1 Teknik Komputer Universitas Muhammadiyah Karanganyar (UMUKA) perlu membiasakan diri memulai ide produk dari masalah nyata yang ditemui pengguna di lapangan, bukan sekadar merakit alat canggih tanpa ada calon pembelinya.`
      },
      {
        heading: "2. Perbandingan Wirausaha Biasa vs Technopreneurship",
        comparison: [
          {
            aspect: "Modal Utama Bersaing",
            conventional: "Bersaing harga pada barang atau jasa umum yang sudah banyak dijual.",
            techno: "Mengandalkan solusi teknologi baru (IoT, sensor, sistem web) yang membuat kerja jauh lebih cepat dan hemat."
          },
          {
            aspect: "Peluang Berkembang",
            conventional: "Menambah omzet berarti harus menambah banyak toko atau tenaga manual.",
            techno: "Lebih mudah diperluas lewat sistem digital dan produksi komponen terstandar."
          },
          {
            aspect: "Nilai Pembeda",
            conventional: "Harga murah dan lokasi jualan.",
            techno: "Fitur praktis, otomatisasi, dan pemecahan masalah teknis khusus di industri."
          },
          {
            aspect: "Tantangan Utama",
            conventional: "Persaingan harga dengan penjual barang serupa.",
            techno: "Memastikan prototipe benar-benar dibutuhkan pasar dan stabil dipakai di lapangan."
          }
        ]
      },
      {
        heading: "3. Studi Kasus 6 Divisi Aktif PT WD Group Solo",
        content: `PT WD Group Solo mengelola 6 divisi aktif: WD Music Class, WD Event Organizer & WD Sky Organizer, WD Production & IT (fotografer, videografer, record music), WD Entertainment, WD Workshop, dan WD Les Pendidikan. Beberapa celah peluang nyata yang dapat diangkat mahasiswa antara lain:
1. **Alat Tata Cahaya Impor Terlalu Mahal (WD Production & IT & WD Event Organizer)**: Konsol lampu DMX impor harganya belasan juta rupiah dan sulit diservis di daerah. Peluangnya: merakit *Smart Stage Lighting Controller* lokal dengan boks buatan WD Workshop.
2. **Antrean Cek Tiket Konser & Acara (WD Event Organizer & WD Sky Organizer)**: Pengecekan manual memicu antrean panjang dan risiko tiket ganda. Peluangnya: membuat gerbang *IoT Smart Event Access Controller* berbasis QR & RFID.
3. **Kontrol Volume Aman di Studio & Panggung (WD Music Class & WD Entertainment)**: Sulit menjaga batas kebisingan suara agar nyaman bagi siswa kursus musik dan melindungi speaker. Peluangnya: alat *Digital Audio Level & Acoustic Monitor*.`
      },
      {
        heading: "4. Tugas Lembar Kerja LK-01 (Business Model Canvas 9 Blok)",
        content: `Tuangkan peluang usaha kelompok Anda ke dalam 9 kotak BMC Osterwalder (2010) di menu **BMC Workspace**: Customer Segments, Value Propositions, Channels, Customer Relationships, Revenue Streams, Key Resources, Key Activities, Key Partnerships, dan Cost Structure.`
      }
    ],
    checklist: [
      "Mampu menjelaskan beda usaha biasa dengan technopreneurship",
      "Mampu memilih 1 masalah operasional nyata dari 6 divisi PT WD Group Solo atau ide startup sendiri",
      "Mampu mengisi draf 9 kotak BMC pada LK-01 dan BMC Workspace"
    ],
    relatedProductId: "lighting-controller"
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
      "Mengenali peran inkubator bisnis, komunitas teknologi, pemasok komponen, mitra industri, dan pendanaan tahap awal.",
      "Merancang rencana promosi digital bagi produk teknologi maupun layanan kreatif.",
      "Memanfaatkan tampilan 3D/Web AR sebagai media demo yang membuat calon klien lebih mudah yakin."
    ],
    sections: [
      {
        heading: "1. Pihak Pendukung di Ekosistem Startup",
        content: `Usaha rintisan (startup) tidak berjalan sendirian. Di sekitarnya ada ekosistem yang saling membantu:
- **Inkubator Kampus & Mentor**: Tempat belajar validasi ide, bimbingan bisnis, dan uji coba produk awal.
- **Mitra Industri & Pemasok Komponen**: Seperti PT WD Group Solo (WD Workshop untuk boks/casing dan WD Production & IT untuk uji coba di acara nyata) serta pemasok modul elektronik.
- **Investor & Pendanaan Awal**: Mulai dari dana hibah kampus (PKM/P2MW), angel investor, hingga modal ventura ketika usaha siap diperluas.`
      },
      {
        heading: "2. Strategi Digital Marketing dengan Bantuan Web AR",
        content: `Penelitian Mardatillah et al. (2024) dan Putri et al. (2024) menunjukkan bahwa menampilkan produk memakai teknologi Augmented Reality membuat promosi digital lebih menarik, membantu calon pembeli membayangkan detail produk lebih dekat, dan memberi keunggulan dibanding sekadar foto 2D biasa.

Pada divisi jasa dan produk kreatif seperti **WD Sky Organizer** (wedding/event), **WD Music Class**, **WD Production & IT** (foto, video, rekaman), dan **WD Les Pendidikan**, promosi lewat media sosial dan Google Lokal dapat digabungkan dengan tautan katalog Web AR. Calon pelanggan cukup membuka link dari browser HP untuk melihat ukuran dan tampilan perangkat secara langsung sebelum memesan.`
      },
      {
        heading: "3. Tugas Lembar Kerja LK-02",
        content: `Petakan siapa saja mitra ekosistem proyek kelompok Anda, tentukan profil calon pembeli utamanya, susun rencana konten di media digital, lalu rancang bagaimana tautan Web AR KREAR dipakai saat menawarkan produk ke klien.`
      }
    ],
    checklist: [
      "Mampu memetakan mentor, pemasok komponen, dan mitra industri dalam proyek kelompok",
      "Mampu menentukan target pembeli dan media promosi digital yang tepat",
      "Mampu menyiapkan skenario demo produk memakai Web AR pada LK-02"
    ],
    relatedProductId: "event-access"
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
        content: `Studi Sánchez-Vera & López-Vicent (2024) menunjukkan mahasiswa juga masih perlu latihan menyusun langkah pelaksanaan bisnis secara nyata (capaian baru 42%). Untuk itu, proposal bisnis perlu memuat masalah, uraian cara kerja alat, analisis pesaing, BMC, tim pelaksana, dan perkiraan biaya HPP.

Dalam proyek kelompok, bagi tugas tim menjadi tiga peran utama:
- **Hacker**: Mengurus rangkaian perangkat keras, pemrograman mikrokontroler/sensor, dan sisi teknis web/sistem.
- **Hipster**: Merancang tampilan produk, tata letak tombol agar nyaman dipakai, dan desain presentasi.
- **Hustler**: Mengatur perhitungan biaya, strategi pemasaran, komunikasi dengan mitra industri, dan presentasi bisnis.`
      },
      {
        heading: "2. Alur Pitch Deck 10 Slide dalam 5 Menit",
        content: `Agar presentasi di depan dosen penguji dan mitra PT WD Group Solo tetap padat dan jelas:
1. **Menit 1 — Masalah & Pembuka**: Tunjukkan kendala nyata yang merugikan waktu atau biaya di lapangan.
2. **Menit 2 — Solusi & Demo 3D/AR**: Tampilkan model 3D atau proyeksi Web AR KREAR agar mitra langsung melihat wujud alatnya.
3. **Menit 3 — Pasar & 9 Blok BMC**: Jelaskan siapa pembelinya dan kenapa mereka mau memilih solusi kita.
4. **Menit 4 — Biaya & Harga Jual**: Paparkan modal bahan (BOM), harga jual, dan target balik modal.
5. **Menit 5 — Tim & Kerja Sama**: Kenalkan peran tim (Hacker–Hipster–Hustler) dan rencana uji coba produk.`
      }
    ],
    checklist: [
      "Tim sudah membagi peran Hacker, Hipster, dan Hustler secara tertulis",
      "Memahami isi wajib proposal bisnis dan kerangka Pitch Deck 10 slide (LK-03)",
      "Memahami cara membuka wawasan proses digitalisasi 3D pada menu Pipeline 3D sebagai pelengkap proposal"
    ],
    relatedProductId: "lighting-controller"
  },
  {
    id: 4,
    cpmk: "CPMK 6",
    meeting: "Minggu 13 RPS | LK-04",
    title: "Integrasi Teknologi (IoT, AI, Big Data) & Eksplorasi Prototipe 3D / Web AR",
    badge: "IoT/AI & Lab Web AR",
    duration: "150 Menit",
    summary: "Menganalisis penerapan teknologi cerdas (IoT, sensor, analitik data) dalam produk bisnis serta menguji langsung ukuran asli dan titik komponen 3 prototipe PT WD Group Solo di Laboratorium 3D & AR (LK-04).",
    objectives: [
      "Menjelaskan peran mikrokontroler/IoT, pembacaan sensor otomatis, dan pencatatan data dalam meningkatkan nilai jual produk.",
      "Memahami standar file web ringan (.glb kompresi Draco <= 5 MB dan .usdz) agar lancar dibuka di Wi-Fi kampus.",
      "Melakukan pengamatan 360 derajat, inspeksi 4 hotspot komponen, dan proyeksi Web AR 1:1 terhadap 3 produk PT WD Group Solo."
    ],
    sections: [
      {
        heading: "1. Mengapa Web AR Dipakai Tanpa Instal Aplikasi?",
        content: `Tinjauan sistematis Gonza Atarama et al. (2024) menunjukkan pemanfaatan Augmented Reality membantu pemahaman materi serta motivasi belajar mahasiswa dan menyarankan strategi pemakaian HP pribadi (BYOD), didukung temuan Putri et al. (2024) pada produk ekonomi kreatif. Selain itu, agar kuliah kewirausahaan digital tetap berjalan lancar dengan akses internet dan perangkat mahasiswa yang beragam (Fourqoniah et al., 2025), media perlu dibuat ringan dan mudah dibuka.

Oleh karena itu, media KREAR dibuat berbasis Web AR tanpa instalasi aplikasi tambahan. Model 3D dioptimasi di Blender 4.x memakai kompresi Draco agar ukuran file **.glb** di bawah **5 MB** (Google Developers, 2023) untuk laptop/Android serta format **.usdz** untuk Safari iPhone.`
      },
      {
        heading: "2. Praktik Eksplorasi 3 Produk PT WD Group Solo (LK-04)",
        content: `Buka menu **Laboratorium 3D & AR** lalu amati ketiga prototipe produk pilihan PT WD Group Solo:
1. **Smart Stage Lighting Controller** (WD Production & IT, WD Workshop & WD Event Organizer)
2. **IoT Smart Event Access Controller** (WD Event Organizer, WD Sky Organizer & WD Production & IT)
3. **Digital Audio Level & Acoustic Monitor** (WD Entertainment, WD Music Class & WD Production & IT [Record Music])

Putar objek 360°, klik keempat titik penjelas komponen (hotspot), lalu coba tekan **"PROYEKSI MEJA (WEB AR)"** di HP untuk melihat ukuran aslinya di atas meja kelas. Catat temuan dan ide fitur IoT/AI/Data baru pada **LK-04**.`
      }
    ],
    checklist: [
      "Mencoba putar 360° dan mengeklik seluruh 4 titik hotspot pada 3 produk PT WD Group Solo",
      "Mencoba proyeksi Web AR skala 1:1 di meja menggunakan HP (atau Mode 3D sentuh)",
      "Mengisi hasil evaluasi ukuran dan ide pengembangan IoT/AI/Data pada LK-04"
    ],
    relatedProductId: "audio-monitor"
  },
  {
    id: 5,
    cpmk: "CPMK 3–6",
    meeting: "Minggu 14–15 RPS | Finalisasi",
    title: "Finalisasi Proyek, Hitungan Kelayakan Usaha, Kuis, & Evaluasi Diri",
    badge: "Finansial & Evaluasi Akhir",
    duration: "2 x 150 Menit",
    summary: "Memeriksa kelengkapan akhir proyek bisnis, menghitung modal bahan (HPP), harga jual, serta titik balik modal (BEP), lalu menyelesaikan Kuis 15 Soal dan Evaluasi Diri 5 Dimensi Radar.",
    objectives: [
      "Menghitung modal komponen (COGS/HPP), menentukan harga jual berbasis manfaat (Value-Based Pricing), dan memperkirakan BEP.",
      "Memahami kriteria Product-Market Fit sebelum presentasi akhir.",
      "Mengerjakan 15 soal kuis formatif dan mengisi angket Evaluasi Diri 5 dimensi kompetensi di website."
    ],
    sections: [
      {
        heading: "1. Hitungan Modal, Harga Jual, dan Balik Modal (BEP)",
        content: `Menjelang presentasi proyek akhir, setiap kelompok memastikan perhitungan bisnisnya masuk akal:
- **Modal Produksi (COGS / HPP)**: Menjumlahkan harga komponen elektronik (Bill of Materials), pembuatan casing di WD Workshop, kabel/konektor, dan biaya perakitan.
- **Harga Jual (Value-Based Pricing)**: Menentukan harga bukan sekadar menutup biaya bahan, melainkan sesuai penghematan nyata yang dirasakan pembeli (misalnya jauh lebih murah daripada produk impor).
- **Titik Balik Modal (BEP) & Product-Market Fit**: Menghitung berapa unit yang harus terjual untuk balik modal dan memastikan calon pembeli benar-benar mau membayar solusi tersebut.`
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
    relatedProductId: "lighting-controller"
  }
];
