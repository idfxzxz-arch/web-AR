export const productsData = [
  {
    id: "ar-popup-card",
    name: "Undangan Digital Web AR (AR Pop-Up Card)",
    code: "WD-UD-01",
    division: "Lini Layanan WD IT (PT WD Group Solo) — E-Craft & Entertainment",
    category: "Undangan Digital Berbasis AR (Visualisasi / Animasi 3D)",
    tagline: "Undangan Cetak QR/Barcode dengan Visualisasi / Animasi 3D Pasangan Pengantin",
    description: "Konteks studi kasus nyata dari mitra PT WD Group Solo (lini layanan WD IT) pada bidang ekonomi kreatif (e-craft & entertainment): undangan cetak/kartu ber-QR/barcode (tema Split-Floral Steven & Bunga, Graha Saba Buana Solo) yang saat dipindai lewat smartphone menampilkan Visualisasi / Animasi 3D pasangan pengantin melalui Web AR tanpa instalasi aplikasi.",
    specs: [
      "Kartu Undangan Cetak Ringkas (15 × 21 cm) Ber-QR / Tag NFC Web AR",
      "Visualisasi / Animasi 3D (AR 3D Miniatur): Model stylized low-poly beranimasi salam, aksen partikel bunga/hati & floating text (.glb Draco <= 5 MB & .usdz)",
      "Mendukung Rotasi 360°, Zoom & Proyeksi Meja Fisik Skala 1:1 (Android WebXR/Scene Viewer & iOS Quick Look)",
      "Modul RSVP Online & Buku Tamu Otomatis Terhubung Database Kehadiran",
      "Integrasi Navigasi Peta GPS (Graha Saba Buana Solo) & Pengingat Kalender",
      "Galeri Pra-Acara & Tautan Langsung ke Undangan Web RSVP WD IT",
      "Dasbor Analitik Keterbacaan Undangan Real-Time untuk Klien EO"
    ],
    dimensions: "15 cm x 21 cm x 15 cm (Floating 3D)",
    estimatedCost: "Rp 450.000",
    sellingPrice: "Rp 1.500.000",
    businessValue: "Mengubah undangan cetak tebal sekali buang menjadi inovasi ekonomi kreatif bernilai tambah tinggi: kartu ringkas ber-QR/barcode yang hemat kertas sekaligus menghadirkan Visualisasi / Animasi 3D Web AR dengan strategi penetapan harga berbasis nilai (value-based pricing) untuk memperkuat posisi bisnis layanan WD IT (PT WD Group Solo).",
    problemStatement: "Biaya cetak undangan fisik eksklusif yang mahal, pemborosan kertas, minimnya diferensiasi visual undangan konvensional, serta sulitnya melacak konfirmasi kehadiran (RSVP) dan denah lokasi tamu.",
    solution: "Menghadirkan Undangan Digital WD IT berbasis AR pada kartu cetak ber-QR/barcode: saat dipindai lewat smartphone, tamu langsung melihat Visualisasi / Animasi 3D pasangan pengantin secara interaktif 360° sekaligus dapat mengisi RSVP dan membuka peta GPS.",
    modelUrl: "/models/ar-popup-card.glb",
    usdzUrl: "/models/ar-popup-card.usdz",
    poster: "/models/posters/ar-popup-card.jpg",
    cameraDefaults: {
      orbit: "10deg 68deg auto",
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
        title: "Panel Undangan & Animasi 3D",
        subtitle: "Split-Floral & Visualisasi 3D Pengantin",
        slot: "hotspot-2",
        position: "0.0 0.135 -0.024",
        normal: "0 1 0",
        component: "AR 3D Miniatur Pasangan Pengantin (Stylized Low-Poly .glb/.usdz)",
        technicalDetail: "Menampilkan panel Split-Floral berbingkai emas serta karakter/miniatur 3D stylized low-poly dengan animasi salam/lambaian tangan, aksen partikel ringan, dan floating text nama serta tanggal acara (.glb kompresi Draco <= 5 MB & .usdz Safari iOS).",
        businessFunction: "Menghadirkan efek kebaruan visual (novelty) 360° tanpa instalasi aplikasi guna mendukung strategi penetapan harga berbasis nilai (value-based pricing) pada layanan WD IT."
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
