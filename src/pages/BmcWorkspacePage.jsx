import React, { useState, useEffect } from 'react';
import { 
  PenTool, 
  Printer, 
  RotateCcw, 
  Save, 
  Sparkles, 
  Users, 
  HeartHandshake, 
  Truck, 
  Award, 
  Activity, 
  Layers, 
  Building, 
  DollarSign, 
  CreditCard,
  FileCheck
} from 'lucide-react';
import BMCBlock from '../components/BMCBlock';
import { getItem, setItem, STORAGE_KEYS } from '../utils/storage';

const INITIAL_BMC_STATE = {
  keyPartners: '',
  keyActivities: '',
  keyResources: '',
  valuePropositions: '',
  customerRelationships: '',
  channels: '',
  customerSegments: '',
  costStructure: '',
  revenueStreams: ''
};

const SAMPLE_WD_GROUP_BMC = {
  keyPartners: `1. PT WD Group Solo (Lini Layanan WD IT, WD Sky & WD Event Organizer)
2. WD Workshop & Percetakan Lokal (Produksi Kartu Cetak Ringkas Ber-QR/Barcode)
3. Tim Desain 3D, Videografer & Web Hosting (Lini Layanan WD IT)
4. Vendor Stiker/Tag NFC & Supplier Kertas Art Carton Solo
5. Komunitas Vendor Wedding & Fotografer Soloraya`,
  keyActivities: `1. Pembuatan Aset Animasi 3D Pengantin (Blender 4.x) & Ekspor .glb/.usdz
2. Produksi Konten Video Personal Ucapan & Integrasi Halaman RSVP Web
3. Pencetakan Kartu Ber-QR/Barcode & Uji Pindai Lintas Perangkat (Android/iOS)
4. Optimasi Kecepatan Muat Web (< 3 Detik) & Kompresi Draco <= 5 MB
5. Pemasaran Digital & Demo Web AR ke Calon Pengantin serta Klien EO`,
  keyResources: `1. Pustaka Template Undangan Digital Split-Floral & Aset 3D KREAR
2. Infrastruktur Cloud Hosting, Domain, & Basis Data Tamu RSVP
3. Mahasiswa S1 Teknik Komputer UMUKA sebagai Developer & 3D Artist
4. Fasilitas Produksi Konten Digital & IT PT WD Group Solo (WD IT)
5. Media Web Interaktif KREAR untuk Katalog Demo Klien`,
  valuePropositions: `1. Kartu Cetak Ber-QR/Barcode dengan 2 Opsi Interaktif: Video Personal & Animasi 3D AR
2. Pengalaman Web AR Tanpa Instalasi Aplikasi (Langsung di Chrome/Safari HP)
3. Hemat Biaya Cetak & Kertas hingga 70% Dibanding Undangan Fisik Tebal Konvensional
4. Dilengkapi RSVP Otomatis, Navigasi Peta GPS, dan Pengingat Kalender Tamu`,
  customerRelationships: `1. Layanan Konsultasi & Revisi Desain Undangan hingga Hari-H Acara
2. Dukungan Teknis Live Monitoring RSVP & Buku Tamu Saat Acara
3. Paket Diskon Bundling dengan Jasa Dokumentasi/EO PT WD Group Solo
4. Pembaruan Fitur Template & Galeri Pasca-Acara Gratis 6 Bulan`,
  channels: `1. Penawaran Bundling Paket Pernikahan Lini Layanan WD IT & WD Sky Organizer
2. Media Web Interaktif KREAR (Tautan Demo Web AR 1:1 & Video Personal)
3. Promosi Konten Video Reels/TikTok & Google Bisnis Lokal Soloraya
4. Pameran Wedding Expo & Kerja Sama Vendor Dekorasi/WO
5. Katalog Digital WhatsApp Business & Landing Page Resmi`,
  customerSegments: `1. Calon Pengantin & Keluarga yang Menginginkan Undangan Modern Berkesan
2. Event Organizer (EO) & Wedding Organizer (WO) di Wilayah Soloraya
3. Perusahaan/Instansi Penyelenggara Seminar, Gala Dinner, & Tamu VIP
4. Vendor Percetakan Undangan yang Membutuhkan Layanan White-Label Digital`,
  costStructure: `1. Biaya Cetak Kartu Ringkas + Kode QR/Barcode (Rp 180.000 per paket 100 kartu)
2. Biaya Pemodelan Animasi 3D Blender & Editing Video Personal (Rp 150.000/proyek)
3. Biaya Server Cloud, Domain, & Basis Data RSVP (Rp 50.000/acara)
4. Biaya Pemasaran Digital & Komisi Mitra EO (Rp 70.000/paket)
Total HPP: ~Rp 450.000 per paket`,
  revenueStreams: `1. Penjualan Paket Undangan Digital WD IT Berbasis AR (Rp 1.500.000/paket, Margin 70%)
2. Biaya Langganan Sistem Manajemen Tamu & Dasbor RSVP Acara (SaaS)
3. Jasa Kustomisasi Konten Video Personal, Tema Desain & Animasi 3D Khusus
4. Paket Bundling Dokumentasi & Event Organizer PT WD Group Solo`
};

export default function BmcWorkspacePage({ setActivePage }) {
  const [bmcData, setBmcData] = useState(() => {
    return getItem(STORAGE_KEYS.BMC_DATA, INITIAL_BMC_STATE);
  });
  const [lastSaved, setLastSaved] = useState(null);
  const [showResetModal, setShowResetModal] = useState(false);
  const [notification, setNotification] = useState('');

  useEffect(() => {
    setItem(STORAGE_KEYS.BMC_DATA, bmcData);
    setLastSaved(new Date().toLocaleTimeString());
  }, [bmcData]);

  const handleChange = (blockId, value) => {
    setBmcData((prev) => ({
      ...prev,
      [blockId]: value
    }));
  };

  const handleLoadSample = () => {
    setBmcData(SAMPLE_WD_GROUP_BMC);
    setNotification('Studi Kasus PT WD Group berhasil dimuat ke seluruh 9 blok kanvas.');
    setTimeout(() => setNotification(''), 4000);
  };

  const handleResetCanvas = () => {
    setBmcData(INITIAL_BMC_STATE);
    setShowResetModal(false);
    setNotification('Kanvas berhasil dikosongkan.');
    setTimeout(() => setNotification(''), 3000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 font-sans">
      {/* Header - Technical Workbench Style */}
      <div className="bg-zinc-950 rounded-2xl p-6 sm:p-8 text-white border border-zinc-800 no-print">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex items-center gap-2 text-cyan-400 text-xs font-mono font-bold uppercase tracking-wider">
              <PenTool className="w-4 h-4" />
              <span>OSTERWALDER BUSINESS MODEL CANVAS // TECHNOPRENEURSHIP</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Kanvas Pemodelan Bisnis Produk Digital
            </h1>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Petakan kelayakan pasar, analisis kemitraan industri, struktur biaya, dan aliran pendapatan dari produk inovasi digital/phygital Anda.
            </p>
          </div>

          {/* Action Toolbar */}
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            <button
              onClick={handleLoadSample}
              className="px-3.5 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-lg transition-colors flex items-center gap-1.5 shadow-sm"
              title="Muat contoh lengkap BMC produk Undangan Digital Web AR (AR Pop-Up Card)"
            >
              <span>MUAT CONTOH WD GROUP</span>
            </button>

            <button
              onClick={handlePrint}
              className="px-3.5 py-2 bg-zinc-900 hover:bg-zinc-800 text-zinc-200 font-semibold rounded-lg border border-zinc-700 transition-colors flex items-center gap-1.5"
            >
              <Printer className="w-4 h-4" />
              <span>CETAK / PDF</span>
            </button>

            <button
              onClick={() => setShowResetModal(true)}
              className="px-3 py-2 bg-zinc-900 hover:bg-rose-950 text-rose-300 font-semibold rounded-lg border border-zinc-800 hover:border-rose-800 transition-colors flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>RESET</span>
            </button>
          </div>
        </div>

        {/* Status Line */}
        <div className="mt-4 pt-3 border-t border-zinc-800 flex justify-between items-center text-[11px] font-mono text-zinc-400">
          <div className="flex items-center gap-2">
            <Save className="w-3.5 h-3.5 text-emerald-400" />
            <span>Penyimpanan Otomatis (LocalStorage: `krear_bmc_data`)</span>
            {lastSaved && <span className="text-zinc-500">• {lastSaved}</span>}
          </div>
          {notification && (
            <span className="text-cyan-300 font-semibold">
              {notification}
            </span>
          )}
        </div>
      </div>

      {/* Print Academic Header */}
      <div className="hidden print-only mb-6 border-b-2 border-black pb-4 font-mono">
        <h2 className="text-xl font-bold uppercase">
          LEMBAR KERJA BUSINESS MODEL CANVAS (KREAR)
        </h2>
        <p className="text-xs text-zinc-600 mt-1 font-sans">
          Pendidikan Teknik Informatika (PTI) FKIP UMS × S1 Teknik Komputer UMUKA
        </p>
        <div className="mt-2 text-xs flex justify-between text-zinc-800">
          <span>Mitra: PT WD Group Solo</span>
          <span>Dosen: Wildan Deni Fahrezi, M.Pd.</span>
          <span>Tanggal: {new Date().toLocaleDateString('id-ID')}</span>
        </div>
      </div>

      {/* 9 Blocks Grid */}
      <div className="space-y-3">
        {/* Top 5 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-3">
          <div className="lg:col-span-1">
            <BMCBlock
              id="keyPartners"
              title="Key Partners"
              subTitle="Mitra Kunci Strategis"
              icon={Building}
              questionPrompt="Siapa mitra pihak luar penentu pasokan cetak, teknologi, & distribusi?"
              examples="PT WD Group Solo, percetakan digital, supplier tag NFC, asosiasi WO/EO."
              value={bmcData.keyPartners}
              onChange={handleChange}
              colorScheme="purple"
              minHeight="min-h-[380px]"
            />
          </div>

          <div className="lg:col-span-1 space-y-3">
            <BMCBlock
              id="keyActivities"
              title="Key Activities"
              subTitle="Aktivitas Kunci"
              icon={Activity}
              questionPrompt="Aktivitas vital apa yang wajib dilakukan untuk merancang & menjalankan layanan?"
              examples="Pemodelan 3D Blender, integrasi Web AR & RSVP, uji coba lintas perangkat."
              value={bmcData.keyActivities}
              onChange={handleChange}
              colorScheme="blue"
              minHeight="min-h-[160px]"
            />
            <BMCBlock
              id="keyResources"
              title="Key Resources"
              subTitle="Sumber Daya Kunci"
              icon={Layers}
              questionPrompt="Aset digital, infrastruktur web, dan keahlian apa yang mutlak dimiliki?"
              examples="Template aset 3D, server/cloud RSVP, keahlian UI/UX, media Web AR."
              value={bmcData.keyResources}
              onChange={handleChange}
              colorScheme="blue"
              minHeight="min-h-[160px]"
            />
          </div>

          <div className="lg:col-span-1">
            <BMCBlock
              id="valuePropositions"
              title="Value Propositions"
              subTitle="Proposisi Nilai Unik"
              icon={Award}
              questionPrompt="Apa keunggulan mutlak yang membuat konsumen memilih produk kita?"
              examples="Undangan Web AR tanpa instal aplikasi, hemat kertas 70%, RSVP & peta otomatis."
              value={bmcData.valuePropositions}
              onChange={handleChange}
              colorScheme="amber"
              minHeight="min-h-[380px]"
            />
          </div>

          <div className="lg:col-span-1 space-y-3">
            <BMCBlock
              id="customerRelationships"
              title="Customer Relationships"
              subTitle="Hubungan Pelanggan"
              icon={HeartHandshake}
              questionPrompt="Bagaimana menjaga loyalitas pembeli dan melayani purna jual?"
              examples="Revisi desain hingga hari-H, pantau RSVP real-time, bundling paket dokumentasi."
              value={bmcData.customerRelationships}
              onChange={handleChange}
              colorScheme="emerald"
              minHeight="min-h-[160px]"
            />
            <BMCBlock
              id="channels"
              title="Channels"
              subTitle="Saluran Distribusi"
              icon={Truck}
              questionPrompt="Lewat kanal apa calon pembeli mengenal dan memesan produk ini?"
              examples="Bundling WD Sky Organizer, demo Web AR 1:1, Instagram/TikTok, wedding expo."
              value={bmcData.channels}
              onChange={handleChange}
              colorScheme="emerald"
              minHeight="min-h-[160px]"
            />
          </div>

          <div className="lg:col-span-1">
            <BMCBlock
              id="customerSegments"
              title="Customer Segments"
              subTitle="Segmen Pelanggan"
              icon={Users}
              questionPrompt="Siapa target pengguna yang paling membutuhkan produk ini?"
              examples="Calon pengantin Soloraya, EO/WO, perusahaan acara VIP, vendor percetakan."
              value={bmcData.customerSegments}
              onChange={handleChange}
              colorScheme="rose"
              minHeight="min-h-[380px]"
            />
          </div>
        </div>

        {/* Bottom 2 Financial Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <BMCBlock
            id="costStructure"
            title="Cost Structure"
            subTitle="Struktur Biaya Pengeluaran (HPP)"
            icon={CreditCard}
            questionPrompt="Komponen biaya terbesar apa saja dalam memproduksi dan memasarkan produk?"
            examples="Cetak & tag NFC (Rp 180 rb), desain 3D (Rp 150 rb), cloud/server RSVP (Rp 50 rb)."
            value={bmcData.costStructure}
            onChange={handleChange}
            colorScheme="rose"
            minHeight="min-h-[160px]"
          />
          <BMCBlock
            id="revenueStreams"
            title="Revenue Streams"
            subTitle="Aliran Pendapatan Masuk"
            icon={DollarSign}
            questionPrompt="Bagaimana model bisnis menghasilkan kas masuk secara berkelanjutan?"
            examples="Paket Undangan Digital Web AR (Rp 1,5 jt), langganan dasbor RSVP, custom venue 3D."
            value={bmcData.revenueStreams}
            onChange={handleChange}
            colorScheme="emerald"
            minHeight="min-h-[160px]"
          />
        </div>
      </div>

      {/* Reset Confirmation Modal */}
      {showResetModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/75 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 border border-zinc-300 text-center space-y-4">
            <div className="w-10 h-10 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mx-auto">
              <RotateCcw className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-zinc-900">
                Kosongkan Seluruh Kanvas?
              </h3>
              <p className="text-xs text-zinc-500 mt-1">
                Tindakan ini akan mengosongkan seluruh teks di ke-9 blok BMC yang tersimpan.
              </p>
            </div>
            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => setShowResetModal(false)}
                className="flex-1 py-2 px-4 bg-zinc-100 hover:bg-zinc-200 text-zinc-700 text-xs font-semibold rounded-lg"
              >
                Batal
              </button>
              <button
                onClick={handleResetCanvas}
                className="flex-1 py-2 px-4 bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold rounded-lg"
              >
                Ya, Kosongkan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
