import React, { useState, useEffect } from 'react';
import { 
  Box, 
  Smartphone, 
  CheckCircle2, 
  Cpu, 
  TrendingUp, 
  AlertTriangle, 
  PenTool, 
  ArrowRight, 
  Sliders, 
  DollarSign, 
  Compass, 
  Layers, 
  Wrench, 
  Activity,
  Film,
  Sparkles,
  ExternalLink,
  QrCode
} from 'lucide-react';
import ModelViewer from '../components/ModelViewer';
import HotspotModal from '../components/HotspotModal';
import { productsData } from '../data/productsData';

export default function ArGalleryPage({ activeProductId, setActiveProductId, setActivePage }) {
  const [selectedProduct, setSelectedProduct] = useState(
    productsData.find((p) => p.id === activeProductId) || productsData[0]
  );
  const [activeHotspot, setActiveHotspot] = useState(null);
  const [mobileTab, setMobileTab] = useState('specs'); // 'specs' or 'business'
  const [scanContentMode, setScanContentMode] = useState('3d'); // '3d' or 'video'
  const [videoPlaying, setVideoPlaying] = useState(false);

  useEffect(() => {
    if (activeProductId) {
      const match = productsData.find((p) => p.id === activeProductId);
      if (match) setSelectedProduct(match);
    }
  }, [activeProductId]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('ar') === 'true') {
        setTimeout(() => {
          const el = document.getElementById('model-viewer-container');
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 400);
      }
    }
  }, []);

  const handleSelectProduct = (product) => {
    setSelectedProduct(product);
    if (setActiveProductId) {
      setActiveProductId(product.id);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-3 sm:py-6 space-y-3 sm:space-y-5 font-sans">
      {/* Precision Compact Header */}
      <div className="bg-zinc-950 rounded-xl sm:rounded-2xl p-3.5 sm:p-5 text-white border border-zinc-800 shadow-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <div className="flex items-center gap-1.5 text-cyan-400 text-[10px] font-mono font-bold uppercase tracking-wider mb-0.5">
              <Activity className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
              <span>Laboratorium Spasial WebXR // Skala 1:1</span>
            </div>
            <h1 className="text-base sm:text-2xl font-black text-white tracking-tight">
              Inspeksi 3D & Validasi Meja AR
            </h1>
          </div>
          <div className="inline-flex items-center gap-1.5 font-mono text-[10px] sm:text-xs bg-zinc-900 border border-zinc-800 px-2.5 py-1 rounded-md text-zinc-300 self-start sm:self-auto shrink-0">
            <Smartphone className="w-3.5 h-3.5 text-cyan-400" />
            <span>Android & iOS Ready</span>
          </div>
        </div>
      </div>

      {/* Single Product Identity Bar */}
      <div className="bg-white rounded-xl p-3 sm:p-4 border border-zinc-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span className="px-2 py-0.5 rounded text-xs font-mono font-bold bg-zinc-950 text-cyan-300">
            {selectedProduct.code}
          </span>
          <div>
            <h2 className="text-xs sm:text-sm font-bold text-zinc-950">
              {selectedProduct.name}
            </h2>
            <p className="text-[10px] sm:text-[11px] font-mono text-zinc-500">
              Studi Kasus PT WD Group Solo ({selectedProduct.division})
            </p>
          </div>
        </div>
        <span className="text-[10px] sm:text-[11px] font-mono font-bold text-blue-700 bg-blue-50 border border-blue-200 px-2.5 py-1 rounded-md self-start sm:self-auto">
          {selectedProduct.category}
        </span>
      </div>

      {/* 2 Interactive QR Scan Content Options Bar */}
      <div className="bg-zinc-50 rounded-xl p-2.5 sm:p-3 border border-zinc-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 text-xs font-mono">
          <QrCode className="w-4 h-4 text-blue-600 shrink-0" />
          <div>
            <span className="font-bold text-zinc-900 block text-[11px] sm:text-xs">
              SIMULASI 2 OPSI KONTEN HASIL SCAN QR/BARCODE
            </span>
            <span className="text-[10px] text-zinc-500">
              Pilih konten interaktif yang muncul di smartphone tamu saat memindai kartu cetak WD IT:
            </span>
          </div>
        </div>
        <div className="flex items-center gap-1.5 bg-zinc-200/80 p-1 rounded-lg font-mono text-[11px] shrink-0">
          <button
            onClick={() => setScanContentMode('3d')}
            className={`px-3 py-1.5 rounded-md font-bold flex items-center gap-1.5 transition-all ${
              scanContentMode === '3d'
                ? 'bg-zinc-950 text-cyan-300 shadow-sm'
                : 'text-zinc-600 hover:text-zinc-900'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Animasi 3D (Web AR)</span>
          </button>
          <button
            onClick={() => setScanContentMode('video')}
            className={`px-3 py-1.5 rounded-md font-bold flex items-center gap-1.5 transition-all ${
              scanContentMode === 'video'
                ? 'bg-zinc-950 text-amber-300 shadow-sm'
                : 'text-zinc-600 hover:text-zinc-900'
            }`}
          >
            <Film className="w-3.5 h-3.5" />
            <span>Konten Video Personal</span>
          </button>
        </div>
      </div>

      {/* 3D Calibration Viewport OR Video Personal Preview */}
      {scanContentMode === '3d' ? (
        <div className="space-y-1.5 sm:space-y-2">
          <div className="flex justify-between items-center px-1 text-[10px] sm:text-xs font-mono">
            <span className="font-bold text-zinc-700 uppercase tracking-wider flex items-center gap-1.5">
              <Box className="w-3.5 h-3.5 text-zinc-900 shrink-0" />
              <span>OPSI 2: VISUALISASI &amp; ANIMASI 3D PASANGAN PENGANTIN</span>
            </span>
            <span className="text-zinc-500 text-[10px] sm:text-xs whitespace-nowrap">
              DIM: <strong className="text-zinc-900 font-bold">{selectedProduct.dimensions}</strong>
            </span>
          </div>

          <ModelViewer 
            product={selectedProduct} 
            onSelectHotspot={(hotspot) => setActiveHotspot(hotspot)} 
          />
        </div>
      ) : (
        <div className="bg-zinc-950 rounded-2xl border border-zinc-800 p-4 sm:p-6 text-white space-y-4 shadow-lg">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-800 pb-3">
            <div>
              <span className="text-[10px] font-mono font-bold text-amber-400 uppercase tracking-wider">
                OPSI 1 SCAN QR // KONTEN VIDEO PERSONAL WD IT
              </span>
              <h3 className="text-base sm:text-lg font-bold text-white mt-0.5">
                Pratinjau Video Ucapan &amp; Undangan Digital — Steven &amp; Bunga
              </h3>
            </div>
            <a
              href="https://rsvp.wdgroupcompany.biz.id/invitation/steven-bunga?theme=split-floral&demo=true"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/15 border border-amber-400/40 text-amber-300 hover:bg-amber-500/25 font-mono text-[11px] font-bold self-start sm:self-auto"
            >
              <span>Buka Demo RSVP Live WD IT</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            <div className="md:col-span-7 relative rounded-xl overflow-hidden border border-amber-500/30 bg-gradient-to-br from-[#231910] via-[#18120c] to-zinc-950 aspect-video flex flex-col items-center justify-center p-5 text-center">
              <div className="text-[10px] font-mono uppercase tracking-[0.22em] text-amber-300/80 mb-1.5">
                AR Video Overlay // Menempel di Atas Kartu Cetak (.mp4 30–60 dtk)
              </div>
              <div className="text-2xl sm:text-3xl font-serif font-bold text-[#f5ecd9] tracking-wide">
                Steven &amp; Bunga
              </div>
              <p className="text-xs text-amber-200/80 mt-1 font-mono">
                Sapaan Lisan Pengantin • Cuplikan Pre-Wedding • Graha Saba Buana, 12 Des 2026
              </p>
              <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2">
                <button
                  onClick={() => setVideoPlaying((prev) => !prev)}
                  className="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-zinc-950 font-mono text-xs font-bold flex items-center gap-1.5 transition-colors"
                >
                  <Film className="w-3.5 h-3.5" />
                  <span>{videoPlaying ? 'Jeda Simulasi Overlay' : 'Putar AR Video Overlay'}</span>
                </button>
                <a
                  href="https://maps.google.com/?q=Graha+Saba+Buana+Solo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-emerald-300 font-mono text-[11px] font-bold border border-emerald-500/30"
                >
                  Overlay: Buka Google Maps
                </a>
                <a
                  href="https://rsvp.wdgroupcompany.biz.id/invitation/steven-bunga?theme=split-floral&demo=true"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-cyan-300 font-mono text-[11px] font-bold border border-cyan-500/30"
                >
                  Overlay: Konfirmasi RSVP
                </a>
              </div>
              {videoPlaying && (
                <div className="mt-3 px-3 py-1.5 rounded-md bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-[11px] font-mono">
                  ▶ Simulasi AR Video Overlay aktif: bingkai .mp4 terputar di atas penanda kartu + tombol cepat Maps &amp; RSVP.
                </div>
              )}
            </div>

            <div className="md:col-span-5 space-y-2.5 text-xs">
              <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 space-y-1">
                <strong className="text-amber-300 font-mono text-[11px] block">
                  1. Paket Video Personal (Tier Ekonomis)
                </strong>
                <p className="text-zinc-300 leading-relaxed text-[11px]">
                  Menggunakan 1 berkas <code className="text-amber-200">.mp4</code> ringan (30–60 detik) yang menempel di atas kartu saat dipindai kamera. Cepat diproduksi dari stok video klien &amp; hemat kertas.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 space-y-1">
                <strong className="text-cyan-300 font-mono text-[11px] block">
                  2. Bandingkan dengan Paket Animasi 3D (Tier Premium)
                </strong>
                <p className="text-zinc-300 leading-relaxed text-[11px]">
                  Paket 3D memakai miniatur <em>stylized low-poly</em> (<code className="text-cyan-200">.glb/.usdz &lt;= 5 MB</code>) beranimasi salam, partikel &amp; <em>floating text</em> 360° untuk strategi <em>Value-Based Pricing</em>.
                </p>
              </div>
              <button
                onClick={() => setScanContentMode('3d')}
                className="w-full py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-cyan-300 font-mono text-[11px] font-bold border border-zinc-700 transition-colors"
              >
                ← Kembali ke Visualisasi / Animasi 3D (Web AR)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Component Bench Strip (Direct Access) */}
      <div className="bg-white rounded-xl p-3 sm:p-4 border border-zinc-200 space-y-2 sm:space-y-3 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-0.5 text-xs font-mono">
          <span className="font-bold text-zinc-800 uppercase tracking-wider flex items-center gap-1.5 text-[10px] sm:text-xs">
            <Sliders className="w-3.5 h-3.5 text-blue-600 shrink-0" />
            <span>TITIK KOMPONEN TEKNIS & BISNIS:</span>
          </span>
          <span className="text-zinc-500 text-[10px] sm:text-[11px]">
            Sentuh komponen untuk lembar analisis
          </span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
          {selectedProduct.hotspots.map((hs, index) => (
            <button
              key={hs.id}
              onClick={() => setActiveHotspot(hs)}
              className="p-2 sm:p-2.5 bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 rounded-lg text-left transition-colors flex items-start gap-2 font-mono group"
            >
              <span className="w-5 h-5 rounded bg-zinc-950 group-hover:bg-blue-600 text-white font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                {`0${index + 1}`}
              </span>
              <div className="flex-1 min-w-0">
                <h5 className="text-[11px] sm:text-xs font-bold text-zinc-900 group-hover:text-blue-700 transition-colors truncate font-sans">
                  {hs.title}
                </h5>
                <p className="text-[9px] sm:text-[10px] text-zinc-500 truncate mt-0.5">
                  {hs.subtitle}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Mobile Segmented Tab Switcher (Specs vs Business) */}
      <div className="lg:hidden flex rounded-xl bg-zinc-200/80 p-1 font-mono text-xs">
        <button
          onClick={() => setMobileTab('specs')}
          className={`flex-1 py-2 rounded-lg font-bold text-center transition-all ${
            mobileTab === 'specs'
              ? 'bg-white text-zinc-950 shadow-sm'
              : 'text-zinc-600 hover:text-zinc-950'
          }`}
        >
          Spesifikasi Produk
        </button>
        <button
          onClick={() => setMobileTab('business')}
          className={`flex-1 py-2 rounded-lg font-bold text-center transition-all ${
            mobileTab === 'business'
              ? 'bg-white text-zinc-950 shadow-sm'
              : 'text-zinc-600 hover:text-zinc-950'
          }`}
        >
          Kelayakan Bisnis PT WD
        </button>
      </div>

      {/* Technical Engineering Specifications & DUDI Commercial Value */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-6 items-start">
        {/* Left: Engineering Hardware BOM */}
        <div className={`bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-zinc-200 shadow-sm space-y-3.5 sm:space-y-5 ${
          mobileTab !== 'specs' ? 'hidden lg:block' : ''
        }`}>
          <div className="space-y-0.5">
            <div className="flex items-center gap-1.5 text-[10px] sm:text-xs font-mono font-bold text-blue-700 uppercase tracking-wider">
              <Cpu className="w-3.5 h-3.5" />
              <span>ARSITEKTUR SISTEM & FITUR PRODUK</span>
            </div>
            <h3 className="text-base sm:text-lg font-bold text-zinc-950">
              Spesifikasi Teknis & Fitur Digital
            </h3>
            <p className="text-[11px] sm:text-xs font-mono text-zinc-500">
              Kategori: {selectedProduct.category}
            </p>
          </div>

          <div className="space-y-1.5 sm:space-y-2">
            {selectedProduct.specs.map((item, idx) => (
              <div key={idx} className="flex items-start gap-2 text-xs text-zinc-800 bg-zinc-50 p-2 sm:p-2.5 rounded-lg border border-zinc-200/80 font-mono">
                <span className="text-zinc-400 shrink-0">{`0${idx+1}.`}</span>
                <span className="leading-relaxed font-sans text-[11px] sm:text-xs">{item}</span>
              </div>
            ))}
          </div>

          {/* Pricing Ledger */}
          <div className="p-3 sm:p-4 rounded-xl bg-zinc-950 text-white font-mono text-xs flex justify-between items-center gap-2">
            <div>
              <span className="text-zinc-400 block text-[9px] sm:text-[10px]">BIAYA PRODUKSI (HPP):</span>
              <strong className="text-xs sm:text-sm font-bold text-white">{selectedProduct.estimatedCost}</strong>
            </div>
            <div className="text-right">
              <span className="text-zinc-400 block text-[9px] sm:text-[10px]">REKOMENDASI HARGA:</span>
              <strong className="text-xs sm:text-sm font-bold text-emerald-400">{selectedProduct.sellingPrice}</strong>
            </div>
          </div>
        </div>

        {/* Right: DUDI Problem Statement & Solution */}
        <div className={`bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-zinc-200 shadow-sm space-y-3.5 sm:space-y-5 ${
          mobileTab !== 'business' ? 'hidden lg:block' : ''
        }`}>
          <div className="space-y-0.5">
            <div className="flex items-center gap-1.5 text-[10px] sm:text-xs font-mono font-bold text-emerald-700 uppercase tracking-wider">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>STUDI KELAYAKAN BISNIS MITRA INDUSTRI</span>
            </div>
            <h3 className="text-base sm:text-lg font-bold text-zinc-950">
              Problem-Solution Fit PT WD Group Solo
            </h3>
            <p className="text-[11px] sm:text-xs font-mono text-zinc-500">
              Divisi: {selectedProduct.division}
            </p>
          </div>

          {/* Problem Card */}
          <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200 space-y-1">
            <div className="flex items-center gap-1.5 text-[10px] sm:text-xs font-mono font-bold text-amber-900 uppercase">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
              <span>Kendala Operasional Nyata (Pain Point)</span>
            </div>
            <p className="text-[11px] sm:text-xs text-amber-950 leading-relaxed font-sans">
              {selectedProduct.problemStatement}
            </p>
          </div>

          {/* Solution Card */}
          <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-1">
            <div className="flex items-center gap-1.5 text-[10px] sm:text-xs font-mono font-bold text-emerald-900 uppercase">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>Solusi Rekayasa Komputer Tepat Guna</span>
            </div>
            <p className="text-[11px] sm:text-xs text-emerald-950 leading-relaxed font-sans">
              {selectedProduct.solution}
            </p>
          </div>

          {/* Value Proposition */}
          <div className="p-3 rounded-xl bg-zinc-50 border border-zinc-200 space-y-1">
            <div className="text-[9px] sm:text-[10px] font-mono font-bold text-zinc-500 uppercase tracking-wider">
              Value Proposition Komersial:
            </div>
            <p className="text-[11px] sm:text-xs font-semibold text-zinc-900 leading-relaxed">
              "{selectedProduct.businessValue}"
            </p>
          </div>

          <button
            onClick={() => {
              setActivePage('bmc');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="w-full py-2.5 bg-zinc-950 hover:bg-zinc-800 text-white font-mono text-xs font-bold rounded-lg flex items-center justify-center gap-2 transition-colors"
          >
            <PenTool className="w-4 h-4 text-cyan-400" />
            <span>PETAKAN KE BUSINESS MODEL CANVAS (BMC)</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Guided Student Laboratory Activity */}
      <div className="bg-zinc-50 rounded-xl sm:rounded-2xl p-3.5 sm:p-5 border border-zinc-200 space-y-2.5 font-mono text-xs">
        <div className="flex items-center gap-2 text-zinc-800 font-bold uppercase tracking-wider text-[10px] sm:text-xs">
          <Compass className="w-3.5 h-3.5 text-blue-600 shrink-0" />
          <span>LEMBAR KERJA PRAKTIK (LK-04) MAHASISWA S1 TEKNIK KOMPUTER UMUKA:</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2 sm:gap-3 text-zinc-600 font-sans">
          <div className="bg-white p-2.5 sm:p-3 rounded-xl border border-zinc-200 space-y-0.5">
            <strong className="text-zinc-900 font-mono text-xs block">01. Observasi Geometri 3D</strong>
            <p className="text-[11px] leading-relaxed">Rotasi orbit 360°, periksa bentuk kemasan, penempatan QR/NFC, dan elemen 3D pada viewport.</p>
          </div>
          <div className="bg-white p-2.5 sm:p-3 rounded-xl border border-zinc-200 space-y-0.5">
            <strong className="text-zinc-900 font-mono text-xs block">02. Uji Ergonomi Web AR</strong>
            <p className="text-[11px] leading-relaxed">Sentuh tombol proyeksi meja untuk menempatkan prototipe skala 1:1 di meja fisik kelas.</p>
          </div>
          <div className="bg-white p-2.5 sm:p-3 rounded-xl border border-zinc-200 space-y-0.5">
            <strong className="text-zinc-900 font-mono text-xs block">03. Evaluasi Kelayakan BMC</strong>
            <p className="text-[11px] leading-relaxed">Buka lembar kerja BMC Workspace untuk menyusun struktur biaya dan margin laba.</p>
          </div>
        </div>
      </div>

      {/* Hotspot Modal Inspector */}
      <HotspotModal
        hotspot={activeHotspot}
        onClose={() => setActiveHotspot(null)}
        productName={selectedProduct.name}
      />
    </div>
  );
}
