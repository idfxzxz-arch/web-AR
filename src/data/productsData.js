export const productsData = [
  {
    id: "ar-popup-card",
    name: "Undangan Digital Web AR (AR Pop-Up Card)",
    code: "WD-UD-01",
    division: "WD Sky Organizer, WD Event Organizer & WD Production & IT",
    category: "Undangan Digital Phygital 3D & Web AR",
    tagline: "Undangan Digital Split-Floral dengan Animasi 3D, QR/NFC & RSVP Otomatis",
    description: "Produk undangan digital phygital tema Split-Floral (studi kasus Steven & Bunga, Graha Saba Buana Solo) berbasis kartu cetak ber-QR yang memproyeksikan animasi 3D undangan pengantin lewat Web AR tanpa instalasi aplikasi.",
    specs: [
      "Kartu Undangan Phygital Cetak Ringkas (15 × 21 cm) + Lapisan Laminasi Doff",
      "Tag NFC & QR Code Dinamis Menuju Tautan Web AR Tanpa Instalasi Aplikasi",
      "Model Miniatur 3D Venue/Pelaminan Pop-Up (Format .glb Draco <= 5 MB & .usdz)",
      "Modul RSVP Online & Buku Tamu Otomatis Terhubung Database Kehadiran",
      "Integrasi Navigasi Peta GPS (Google Maps) & Pengingat Kalender Otomatis",
      "Galeri Foto/Video Pra-Acara & Pemutar Audio Latar Interaktif",
      "Dasbor Analitik Keterbacaan Undangan Real-Time untuk Klien EO"
    ],
    dimensions: "15 cm x 21 cm x 15 cm (Floating 3D)",
    estimatedCost: "Rp 450.000",
    sellingPrice: "Rp 1.500.000",
    businessValue: "Menggantikan undangan cetak tebal konvensional yang mahal dan sekali buang menjadi paket hybrid premium yang hemat kertas hingga 70%, interaktif lewat Web AR, serta membantu tim WD Sky Organizer mendata RSVP tamu secara akurat.",
    problemStatement: "Biaya cetak undangan fisik eksklusif yang mahal, pemborosan kertas, serta sulitnya melacak konfirmasi kehadiran (RSVP) dan membagikan denah lokasi interaktif kepada tamu undangan.",
    solution: "Menghadirkan produk undangan digital phygital ringkas dengan pemicu QR/NFC menuju pratinjau undangan 3D Web AR berlapis, konfirmasi RSVP otomatis, dan navigasi peta sekali klik di browser HP.",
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
        title: "Panel Undangan & Animasi 3D",
        subtitle: "Visualisasi Split-Floral Berlapis",
        slot: "hotspot-2",
        position: "0.0 0.135 -0.024",
        normal: "0 1 0",
        component: "Animated 3D Split-Floral Card & Rotating Gold Rings",
        technicalDetail: "Panel undangan Split-Floral dengan ornamen floral 3D dan cincin emas beranimasi putar otomatis (< 5 MB, kompresi Draco) agar hidup saat diputar 360° maupun diproyeksikan di meja.",
        businessFunction: "Menjadi nilai jual unik (Unique Value Proposition) yang estetik dan elegan bagi paket wedding/event WD Sky Organizer dibanding undangan 2D biasa."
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
