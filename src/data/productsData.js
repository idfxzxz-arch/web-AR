export const productsData = [
  {
    id: "ar-popup-card",
    name: "Undangan Digital Web AR (AR Pop-Up Card)",
    code: "WD-UD-01",
    division: "Lini Layanan WD IT (PT WD Group Solo) — E-Craft & Entertainment",
    category: "Undangan Digital Berbasis AR (Video Personal & Animasi 3D)",
    tagline: "Undangan Cetak QR/Barcode: Opsi Konten Video Personal & Visualisasi Animasi 3D Pengantin",
    description: "Konteks studi kasus nyata dari mitra PT WD Group Solo (lini layanan WD IT) pada bidang ekonomi kreatif (e-craft & entertainment): undangan cetak/kartu ber-QR/barcode (tema Split-Floral Steven & Bunga, Graha Saba Buana Solo) yang saat dipindai lewat smartphone menampilkan dua opsi konten interaktif, yakni (1) Konten Video Personal dan (2) Visualisasi / Animasi 3D pasangan pengantin melalui Web AR tanpa instalasi aplikasi.",
    specs: [
      "Kartu Undangan Cetak Ringkas (15 × 21 cm) Ber-QR / Marker Web AR",
      "Paket 1 — AR Video Overlay: Video personal .mp4 (30–60 dtk) menempel di atas kartu + tombol overlay Google Maps & RSVP (Tier Ekonomis)",
      "Paket 2 — AR 3D Miniatur: Karakter/kartu 3D stylized low-poly beranimasi salam, aksen partikel & floating text (.glb Draco <= 5 MB & .usdz, Tier Premium)",
      "Modul RSVP Online & Buku Tamu Otomatis Terhubung Database Kehadiran",
      "Integrasi Navigasi Peta GPS (Graha Saba Buana Solo) & Pengingat Kalender",
      "Galeri Pra-Acara & Tautan Langsung ke Undangan Web RSVP WD IT",
      "Dasbor Analitik Keterbacaan Undangan Real-Time untuk Klien EO"
    ],
    dimensions: "15 cm x 21 cm x 15 cm (Floating 3D)",
    estimatedCost: "Rp 450.000",
    sellingPrice: "Rp 1.500.000",
    businessValue: "Mengubah undangan cetak tebal sekali buang menjadi inovasi ekonomi kreatif bernilai tambah tinggi: kartu ringkas ber-QR/barcode yang hemat kertas sekaligus memadukan Konten Video Personal dan Animasi 3D Web AR untuk memperkuat posisi bisnis layanan WD IT (PT WD Group Solo).",
    problemStatement: "Biaya cetak undangan fisik eksklusif yang mahal, pemborosan kertas, minimnya diferensiasi visual undangan konvensional, serta sulitnya melacak konfirmasi kehadiran (RSVP) dan denah lokasi tamu.",
    solution: "Menghadirkan Undangan Digital WD IT berbasis AR pada kartu cetak ber-QR/barcode: saat dipindai lewat smartphone, tamu dapat memilih Konten Video Personal maupun Visualisasi/Animasi 3D pasangan pengantin, sekaligus mengisi RSVP dan membuka peta GPS.",
    modelUrl: "/models/ar-popup-card.glb",
    usdzUrl: "/models/ar-popup-card.usdz",
    poster: "/models/posters/ar-popup-card.jpg",
    cameraDefaults: {
      orbit: "18deg 66deg auto",
      target: "auto auto auto"
    },
    hotspots: [
      {
        id: "hotspot-1",
        title: "QR / Tag NFC Web AR",
        subtitle: "Pemicu Akses Tanpa Aplikasi",
        slot: "hotspot-1",
        position: "-0.048 0.012 0.072",
        normal: "0 1 0",
        component: "Dynamic QR Code & Passive NFC NTAG213 Trigger",
        technicalDetail: "Mengarahkan smartphone langsung ke halaman Web AR berbasis Google Model Viewer (.glb/.usdz) dalam < 3 detik tanpa perlu mengunduh aplikasi tambahan.",
        businessFunction: "Memangkas jumlah halaman cetak undangan fisik hingga 70% sekaligus memberi pengalaman modern yang berkesan bagi tamu."
      },
      {
        id: "hotspot-2",
        title: "Panel Undangan, Video & Animasi 3D",
        subtitle: "Split-Floral & Opsi Konten Interaktif",
        slot: "hotspot-2",
        position: "0.0 0.135 -0.024",
        normal: "0 1 0",
        component: "AR Video Overlay (.mp4 30–60s) & AR 3D Miniatur (Low-Poly .glb/.usdz)",
        technicalDetail: "Opsi Video Personal memutar bingkai .mp4 di atas kertas kartu lengkap dengan tombol overlay Google Maps & RSVP (tier ekonomis). Opsi Animasi 3D menampilkan miniatur stylized low-poly dengan animasi salam, aksen partikel ringan, dan floating text <= 5 MB (tier premium).",
        businessFunction: "Membantu mahasiswa membandingkan biaya produksi dan strategi Value-Based Pricing antara paket tier ekonomis (AR Video Overlay) dan tier premium (AR 3D Miniatur) pada layanan WD IT."
      },
      {
        id: "hotspot-3",
        title: "Modul RSVP & Buku Tamu",
        subtitle: "Otomasi Data Kehadiran",
        slot: "hotspot-3",
        position: "0.048 0.046 0.036",
        normal: "0 0 1",
        component: "Web Form RSVP + Real-Time Guest Count API",
        technicalDetail: "Mencatat konfirmasi hadir/tidak hadir, jumlah pendamping, dan ucapan tamu secara langsung ke basis data acara.",
        businessFunction: "Membantu klien dan WO menghitung estimasi porsi katering dan tata kursi secara tepat guna mencegah pemborosan anggaran."
      },
      {
        id: "hotspot-4",
        title: "Peta GPS 3D & Kalender",
        subtitle: "Integrasi Lokasi & Pengingat",
        slot: "hotspot-4",
        position: "-0.042 0.064 0.008",
        normal: "0 1 0",
        component: "3D Mini-Map Pin, Geo Coordinates & ICS Calendar",
        technicalDetail: "Menghasilkan rute arah gedung otomatis lewat Google Maps serta menyimpan jadwal acara langsung ke kalender ponsel tamu.",
        businessFunction: "Mengurangi risiko tamu tersesat atau lupa jadwal acara sehingga tingkat kehadiran tepat waktu meningkat."
      }
    ]
  }
];
