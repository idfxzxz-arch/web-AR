export const productsData = [
  {
    id: "lighting-controller",
    name: "Smart Stage Lighting Controller",
    code: "WD-LC-01",
    division: "WD Production & IT, WD Workshop & WD Event Organizer",
    category: "Tata Panggung & Otomasi DMX-512",
    tagline: "Konsol Pengendali Pencahayaan Panggung Fleksibel & Terjangkau",
    description: "Sistem otomasi pencahayaan panggung cerdas berbasis mikrokontroler dengan protokol komunikasi industri DMX-512, fader presisi geser 10K, dan layar pemantau status OLED.",
    specs: [
      "Mikrokontroler ESP32 / Arduino Nano presisi tinggi",
      "IC Driver Transceiver DMX-512 (MAX485)",
      "Potensiometer Fader Geser 10K (Pengaturan redup cahaya halus)",
      "Display OLED 0.96 inci I2C (Alamat Kanal DMX & Status Warna)",
      "Sakelar Preset Warna RGBW (Strobe, Blackout, Fade, Chase)",
      "Terminal Port XLR 3-pin Output Standar Industri Panggung",
      "Catu Daya 12V DC dengan Pengaman Tegangan Balik"
    ],
    dimensions: "24 cm x 15 cm x 6 cm",
    estimatedCost: "Rp 650.000",
    sellingPrice: "Rp 1.850.000",
    businessValue: "Alternatif ekonomis pengganti mixer lampu panggung impor yang harganya mencapai Rp 8–15 juta; casing bisa dirakit mandiri di WD Workshop sehingga mudah perawatan dan cocok untuk rental sound-lighting serta EO lokal.",
    problemStatement: "Pengusaha panggung dan EO lokal sering terbebani harga mixer lampu DMX impor yang mahal, rumit pengoperasiannya, dan sulit diperbaiki ketika terkena lonjakan arus genset lapangan.",
    solution: "Menghadirkan controller DMX-512 rakitan lokal yang tangguh, memakai boks buatan WD Workshop, mudah diganti suku cadangnya, dan praktis lewat tombol preset warna instan.",
    modelUrl: "/models/lighting-controller.glb",
    usdzUrl: "/models/lighting-controller.usdz",
    poster: "/models/posters/lighting-controller.jpg",
    cameraDefaults: {
      orbit: "0deg 55deg auto",
      target: "auto auto auto"
    },
    hotspots: [
      {
        id: "hotspot-1",
        title: "Fader Geser 10K",
        subtitle: "Kontrol Analog Presisi",
        slot: "hotspot-1",
        position: "-0.045 0.058 0.01",
        normal: "0 1 0",
        component: "Linear Slide Potentiometer 10K Ohm",
        technicalDetail: "Mengirimkan sinyal analog yang dibaca ADC 12-bit mikrokontroler agar peredupan (dimming) lampu LED panggung berjalan halus tanpa berkedip.",
        businessFunction: "Kontrol intensitas cahaya yang halus memberi hasil visual panggung lebih rapi dan profesional saat acara konser."
      },
      {
        id: "hotspot-2",
        title: "OLED Display 0.96\"",
        subtitle: "Layar Pemantau Status",
        slot: "hotspot-2",
        position: "0.05 0.052 -0.02",
        normal: "0 1 0",
        component: "Monochrome OLED 128x64 I2C Display",
        technicalDetail: "Menampilkan alamat kanal DMX (1–512), nilai master fader, status channel aktif, dan mode preset warna secara langsung.",
        businessFunction: "Memudahkan operator memantau alamat DMX dan mode warna di ruangan gelap tanpa perlu membawa laptop tambahan."
      },
      {
        id: "hotspot-3",
        title: "IC Driver MAX485",
        subtitle: "Pengubah Sinyal Standar DMX",
        slot: "hotspot-3",
        position: "0.05 0.052 0.03",
        normal: "0 1 0",
        component: "MAX485 Differential Bus Transceiver IC",
        technicalDetail: "Mengonversi sinyal UART mikrokontroler menjadi sinyal diferensial RS-485 standar DMX-512 hingga jarak kabel 300 meter.",
        businessFunction: "Memastikan produk kompatibel langsung dengan berbagai merk lampu panggung moving head maupun par LED standar industri."
      },
      {
        id: "hotspot-4",
        title: "Terminal Port XLR 3-Pin",
        subtitle: "Konektor Output Panggung",
        slot: "hotspot-4",
        position: "0.07 0.025 0.076",
        normal: "0 0 1",
        component: "Standard 3-Pin XLR Female Chassis Connector",
        technicalDetail: "Konektor output balanced standar kabel DMX (Pin 1: Ground, Pin 2: Data -, Pin 3: Data +) lengkap dengan pengunci klip.",
        businessFunction: "Sambungan kabel panggung yang kuat, tidak mudah lepas saat terkena getaran acara outdoor."
      }
    ]
  },
  {
    id: "event-access",
    name: "IoT Smart Event Access Controller",
    code: "WD-EA-02",
    division: "WD Event Organizer, WD Sky Organizer & WD Production & IT",
    category: "Sistem Akses Cerdas & Validasi Tiket",
    tagline: "Gerbang Cek Tiket Digital & Gelang RFID Cepat Tanpa Antrean",
    description: "Pedestal validasi tiket otomatis berbasis ESP32 Wi-Fi/BLE dengan pemindai QR Code 2D cepat, pembaca RFID 13.56 MHz untuk gelang VIP/panitia, layar IPS 2.4\", dan pengunci pintu solenoid.",
    specs: [
      "Modul Pemindai Barcode / QR Code 2D GM66",
      "Modul RFID RC522 (13.56 MHz Kartu / Gelang VIP)",
      "Mikrokontroler ESP32 Wi-Fi & Bluetooth dengan Enkripsi SHA-256",
      "Layar IPS LCD 2.4 inci Full Color SPI",
      "Indikator Buzzer & LED Status (Hijau/Merah)",
      "Modul Solenoid Barrier Lock Trigger 12V DC",
      "Boks Pedestal Metal Tahan Cuaca Luar Ruang"
    ],
    dimensions: "30 cm x 25 cm x 110 cm",
    estimatedCost: "Rp 1.150.000",
    sellingPrice: "Rp 3.500.000",
    businessValue: "Mempercepat pengecekan tiket masuk acara kurang dari 1 detik, mengurangi antrean pintu masuk konser/wedding di WD Event Organizer & WD Sky Organizer, serta mencegah tiket ganda atau palsu.",
    problemStatement: "Pemeriksaan tiket manual di pintu masuk konser maupun gedung acara sering menimbulkan antrean panjang, rawan tiket duplikat, dan sulit mengawasi akses area VIP.",
    solution: "Sistem pemindai mandiri di pintu masuk yang memvalidasi e-ticket QR maupun gelang RFID kurang dari 1 detik sekaligus mencatat jumlah pengunjung secara otomatis.",
    modelUrl: "/models/event-access.glb",
    usdzUrl: "/models/event-access.usdz",
    poster: "/models/posters/event-access.jpg",
    cameraDefaults: {
      orbit: "0deg 70deg auto",
      target: "auto auto auto"
    },
    hotspots: [
      {
        id: "hotspot-1",
        title: "QR Scanner GM66",
        subtitle: "Pemindai Optik Tiket HP",
        slot: "hotspot-1",
        position: "0.0 0.98 -0.10",
        normal: "0 1 -1",
        component: "GM66 2D CMOS Image Barcode/QR Code Scanner",
        technicalDetail: "Membaca kode QR dari layar HP dalam waktu kurang dari 200 ms meski kecerahan layar rendah, terhubung lewat UART serial.",
        businessFunction: "Pemindai e-voucher HP cepat (< 1 detik) yang mengurangi kepadatan antrean pengunjung acara."
      },
      {
        id: "hotspot-2",
        title: "RFID Reader RC522",
        subtitle: "Pembaca Kartu/Gelang 13.56 MHz",
        slot: "hotspot-2",
        position: "0.08 0.95 -0.08",
        normal: "1 1 0",
        component: "MFRC522 High-Integration Reader/Writer IC",
        technicalDetail: "Bekerja pada frekuensi 13.56 MHz dengan jarak baca 3–5 cm, mendukung gelang atau kartu Mifare Classic 1K.",
        businessFunction: "Mempermudah validasi akses panitia dan tamu VIP di acara pernikahan maupun konser sekali tempel."
      },
      {
        id: "hotspot-3",
        title: "Layar IPS LCD 2.4\"",
        subtitle: "Layar Informasi Pengunjung",
        slot: "hotspot-3",
        position: "0.0 0.92 -0.09",
        normal: "0 1 -1",
        component: "2.4\" TFT SPI LCD 240x320 Pixels 65K Color",
        technicalDetail: "Menampilkan status visual centang hijau beserta nama pengunjung saat valid, atau silang merah jika tiket sudah pernah dipakai.",
        businessFunction: "Memberi informasi status tiket secara jelas dan ramah langsung di depan pengunjung."
      },
      {
        id: "hotspot-4",
        title: "Solenoid Lock Driver",
        subtitle: "Pengunci Mekanik Gerbang",
        slot: "hotspot-4",
        position: "-0.11 0.48 0.0",
        normal: "-1 0 0",
        component: "Heavy Duty 12V DC Solenoid Bolt Lock with Flyback Diode",
        technicalDetail: "Membuka kunci palang pintu selama 3 detik saat tiket dinyatakan valid oleh sistem dan otomatis mengunci setelah 1 orang lewat.",
        businessFunction: "Memastikan hanya pengunjung dengan tiket sah yang bisa masuk area acara tanpa dijaga banyak petugas."
      }
    ]
  },
  {
    id: "audio-monitor",
    name: "Digital Audio Level & Acoustic Monitor",
    code: "WD-AM-03",
    division: "WD Entertainment, WD Music Class & WD Production & IT (Record Music)",
    category: "Tata Suara & Pemantau Kebisingan Audio",
    tagline: "Alat Ukur Desibel Ruangan & Indikator VU Meter Presisi Studio",
    description: "Alat pemantau tingkat kebisingan (dBA SPL) dan batas aman audio panggung maupun studio rekaman dengan sensor mikrofon kondensor, penguat Op-Amp, LED VU meter 10-segmen, dan layar LCD 16x2.",
    specs: [
      "Sensor Suara Mikrofon Kondensor Presisi dengan Penguat Op-Amp MAX4466",
      "Mikrokontroler Arduino Nano / ATmega328P 16 MHz",
      "Display Bar LED VU Meter 10-Segmen Stereo (Hijau, Kuning, Merah)",
      "Display LCD 16x2 I2C Penampil Nilai Desibel (dBA SPL) & Peak Hold",
      "Sakelar Kalibrasi Sensitivitas (Multi-Turn Trimpot)",
      "Input Audio Jack 6.35 mm & XLR Balanced",
      "Casing Aluminium Rackmount 1U Standar Audio"
    ],
    dimensions: "48 cm x 18 cm x 4.4 cm (1U Rack)",
    estimatedCost: "Rp 550.000",
    sellingPrice: "Rp 1.600.000",
    businessValue: "Membantu mengontrol batas aman volume suara di studio rekaman, ruang latihan kursus musik (WD Music Class), dan panggung hiburan (WD Entertainment), sekaligus melindungi speaker mahal dari kerusakan akibat distorsi.",
    problemStatement: "Pengelola studio musik, ruang kursus vokal/instrumen, maupun konser kerap kesulitan memantau tingkat kebisingan secara objektif sehingga berisiko merusak speaker atau mengganggu kenyamanan lingkungan.",
    solution: "Menyediakan unit pengukur desibel dan lampu indikator VU meter yang ringkas di meja sound/studio, mudah dikalibrasi, dan jauh lebih hemat dibanding alat standar impor.",
    modelUrl: "/models/audio-monitor.glb",
    usdzUrl: "/models/audio-monitor.usdz",
    poster: "/models/posters/audio-monitor.jpg",
    cameraDefaults: {
      orbit: "0deg 75deg auto",
      target: "auto auto auto"
    },
    hotspots: [
      {
        id: "hotspot-1",
        title: "Mikrofon & Preamp MAX4466",
        subtitle: "Sensor Penangkap Suara",
        slot: "hotspot-1",
        position: "-0.16 0.022 -0.095",
        normal: "0 0 -1",
        component: "Electret Capsule with MAX4466 Adjustable Gain Op-Amp",
        technicalDetail: "Menangkap rentang frekuensi audio 20 Hz – 20 kHz dengan peredam gangguan daya yang baik di lingkungan panggung maupun studio.",
        businessFunction: "Menjamin pembacaan tingkat kekerasan suara tetap akurat sebagai dasar pengawasan akustik ruangan."
      },
      {
        id: "hotspot-2",
        title: "LED VU Meter 10-Segment",
        subtitle: "Lampu Indikator Puncak Suara",
        slot: "hotspot-2",
        position: "-0.05 0.022 -0.092",
        normal: "0 0 -1",
        component: "Dual 10-Bar Step LED Array with LM3914 Drivers",
        technicalDetail: "Menampilkan skala level suara -20 dB sampai +3 dB dengan kode warna Hijau (aman), Kuning (peringatan), dan Merah (berlebih).",
        businessFunction: "Memberi peringatan cepat kepada teknisi audio atau instruktur musik sebelum suara pecah atau merusak speaker."
      },
      {
        id: "hotspot-3",
        title: "Display LCD 16x2",
        subtitle: "Layar Angka Desibel Digital",
        slot: "hotspot-3",
        position: "0.06 0.022 -0.092",
        normal: "0 0 -1",
        component: "HD44780-Compatible 1602 LCD with PCF8574 I2C Adapter",
        technicalDetail: "Menampilkan nilai dBA Leq dan puncak (Peak dBA) yang diperbarui setiap 250 milidetik secara real-time.",
        businessFunction: "Menyajikan angka desibel terukur untuk menjaga kenyamanan pendengaran peserta kursus dan penonton."
      },
      {
        id: "hotspot-4",
        title: "Trimmer Kalibrasi Presisi",
        subtitle: "Pengatur Kepekaan Sensor",
        slot: "hotspot-4",
        position: "0.17 0.022 -0.095",
        normal: "0 0 -1",
        component: "Bourns 3296 Multi-turn Trimmer Potentiometer",
        technicalDetail: "Memungkinkan penyetelan sensitivitas mikrofon menyesuaikan ukuran ruang studio musik atau panggung terbuka.",
        businessFunction: "Membuat alat tetap akurat digunakan di berbagai jenis ruangan, dari ruang kursus kecil sampai panggung konser."
      }
    ]
  }
];
