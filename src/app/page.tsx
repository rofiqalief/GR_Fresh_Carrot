'use client';

import Navbar from '@/components/Navbar';
import Image from 'next/image';
import { Bebas_Neue, Plus_Jakarta_Sans } from 'next/font/google';
import { ShieldCheck, Truck, Sprout, Target, Heart, Leaf, Package, Eye, Zap, Sparkles, CheckCircle2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import db from '@/data/database.json';
import ProsesSection from '@/components/ProsesSection';

const bebasNeue = Bebas_Neue({
  subsets: ['latin'],
  weight: '400',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
});

export default function HomePage() {
  const [expandedCard, setExpandedCard] = useState<number | null>(null);
  const [selectedStep, setSelectedStep] = useState<number | null>(null);
  const [maxUnlocked, setMaxUnlocked] = useState<number>(0);
  const [isSpinning, setIsSpinning] = useState<any>(null);
  const { company } = db;

  const products = [
    { 
      name: "Wortel Grade A (Premium)", 
      tag: "Kualitas Utama", 
      desc: "Ukuran seragam, mulus, segar, dan sangat cocok untuk kebutuhan supermarket, restoran, hotel, serta pasar modern dengan standar penampilan terbaik.",
      image: "/images/mentahanproduk.jpg",
      packaging: "Karung / Box Higienis (10kg - 50kg)",
      isAvailable: true // 👈 Ubah jadi false kalau hari ini stoknya kosong/habis
    },
    { 
      name: "Wortel Grade B (Standar)", 
      tag: "Kualitas Reguler", 
      desc: "Kualitas segar dan bergizi tinggi dengan ukuran bervariasi, sangat pas untuk kebutuhan pasar tradisional, industri kuliner harian, maupun pengolahan makanan.",
      image: "/images/mentahanproduk.jpg",
      packaging: "Karung Standar Industri",
      isAvailable: true // 👈 Ubah jadi false kalau hari ini stoknya kosong/habis
    },
  ];

  const benefits = [
    { title: "Kaya Beta-Karoten & Vitamin A", desc: "Mendukung kesehatan mata secara optimal dan menjaga sistem kekebalan tubuh tetap prima setiap hari melalui pasokan nutrisi alami berkualitas tinggi.", icon: Eye },
    { title: "Menjaga Kesehatan Jantung", desc: "Kandungan antioksidan yang kaya serta kalium alami berperan aktif dalam menjaga tekanan darah agar tetap stabil sekaligus melancarkan sirkulasi darah untuk kesehatan jantung.", icon: Heart },
    { title: "Serat Tinggi untuk Pencernaan", desc: "Kandungan serat pangan yang tinggi membantu menjaga kelancaran fungsi pencernaan harian sekaligus mendukung proses metabolisme tubuh agar tetap aktif, dan seimbang.", icon: Zap },
    { title: "Nutrisi Alami Tanpa Pengawet", desc: "Dipanen langsung dari kebun subur di Muntilan dengan kesegaran yang terjaga utuh.", icon: ShieldCheck },
  ];

  const steps = [
    { num: "01", title: "Pemanenan", desc: "Wortel dipetik langsung dari kebun pada waktu yang tepat dengan tingkat kematangan optimal." },
    { num: "02", title: "Sortasi & Pembersihan", desc: "Dilakukan pemilihan ukuran, pembersihan dari sisa tanah, dan sortir kualitas secara teliti." },
    { num: "03", title: "Grading & Packing", desc: "Wortel dikelompokkan ke dalam Grade A & B, lalu dikemas rapi menjaga kesegarannya." },
    { num: "04", title: "Distribusi", desc: "Pengiriman cepat dan aman langsung menuju tempat atau gudang mitra langganan." },
  ];

  return (
    <div className="w-full flex flex-col bg-white">
      <Navbar />

     {/* ================= SECTION 1: BERANDA (HERO VIDEO + BOTTOM-LEFT 2-LINE HEADLINE + DARK SHADOW) ================= */}
      <section
        id="beranda"
        className="relative w-full h-screen min-h-[680px] flex flex-col justify-end overflow-hidden pt-20 md:pt-24 bg-emerald-950"
      >
        {/* Background Video */}
        <video
          src="/video/OpeningVideo.mp4"
          poster="/images/OriginalLandingPage.jpeg"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover object-center z-0"
        />

        {/* Overlay atas tipis + shadow bawah hitam */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/15 to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-[50%] bg-gradient-to-t from-black/95 via-black/60 to-transparent z-10 pointer-events-none" />

        {/* Blok Headline (2 Baris) + Deskripsi di Pojok Kiri Bawah */}
        <div className="relative z-20 w-full pl-6 sm:pl-10 lg:pl-14 pr-20 sm:pr-24 pb-8 sm:pb-12">
          <div className="text-left space-y-3 sm:space-y-4 animate-cinematic">
            <h1
              className={`${bebasNeue.className} text-3xl sm:text-5xl md:text-6xl lg:text-[4.5rem] xl:text-[5rem] tracking-wide leading-[0.98] drop-shadow-[0_6px_24px_rgba(0,0,0,0.9)]`}
            >
              <span className="text-white block sm:whitespace-nowrap">
                GROWING BEYOND BOUNDARIES,
              </span>
              <span className="text-amber-400 block sm:whitespace-nowrap mt-1">
                DELIVERING QUALITY AND TRUST.
              </span>
            </h1>

            <p className="max-w-xl text-xs sm:text-sm md:text-base text-white/95 font-medium leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)] animate-cinematic-delayed">
              Penyedia wortel segar pilihan kualitas terbaik. Menjaga rantai pasok higienis langsung dari ladang subur pegunungan untuk kebutuhan harian maupun bisnis Anda.
            </p>
          </div>
        </div>
      </section>

      {/* ================= SECTION 2: TENTANG KAMI (RESPONSIVE FIXED FOR MOBILE & DESKTOP) ================= */}
      <section id="tentang-kami" className={`relative w-full min-h-screen flex items-center justify-center py-20 md:py-28 px-4 sm:px-8 md:px-12 lg:px-16 bg-gray-50/60 overflow-hidden ${plusJakarta.className}`}>
        
        {/* ================= BACKGROUND SILUET CANDI BOROBUDUR (ANTENG & MULUS) ================= */}
        <div className="absolute inset-0 pointer-events-none z-0 flex items-center justify-center opacity-[0.07] transition-opacity duration-1000">
          <Image alt="Siluet Candi Borobudur" className="w-full h-full object-cover object-center scale-105" fill src="/images/CandiBorobudur.png"/>
        </div>

        <div className="relative z-10 w-full max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* KOLOM KIRI: Abstrak Perusahaan & 3 Statistik */}
          <div className="lg:col-span-4 space-y-6 -mt-5 text-center lg:text-left flex flex-col items-center lg:items-start">
            <div className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-800 text-[11px] font-semibold px-3 py-1 rounded-full border border-emerald-100">
            </div>

            <h2 className="text-3xl sm:text-4xl tracking-tight leading-tight bg-gradient-to-r from-emerald-950 via-emerald-800 to-emerald-600 bg-clip-text text-transparent" style={{ fontWeight: 900 }}>
              Standar Mutu Hortikultura dari Medan
            </h2>

            {/* Abstrak Perusahaan (2 Paragraf) */}
            <div className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium bg-emerald-50/50 border border-emerald-100/60 p-4 rounded-2xl shadow-xs space-y-2 text-left w-full">
              <p>
                GR Fresh Carrot merupakan usaha distribusi hortikultura yang berfokus pada penyediaan wortel Berastagi berkualitas unggulan. Berbasis operasional di Medan, Sumatra Utara, kami menghadirkan hasil panen terbaik langsung dari sentra pertanian dataran tinggi yang diproses dengan standar ketat pada kebersihan, kesegaran, dan mutu produk.              </p>
              <p>
                Kami mengutamakan fleksibilitas dalam skema penawaran produk maupun kerja sama sesuai kebutuhan mitra bisnis, serta berkomitmen terus memperkuat kapasitas pasokan, sistem logistik, dan jaringan kemitraan guna menjangkau pasar yang lebih luas.              </p>
            </div>

            {/* Grid 3 Statistik Utama (Berderet ke Bawah & Ukuran Kompak - Rata Tengah di HP) */}
            <div className="flex flex-col items-center lg:items-start gap-3 pt-2 w-full">
              <div className="bg-white p-3 sm:p-4 rounded-2xl border border-gray-100 shadow-sm transition-transform duration-300 hover:scale-105 text-center w-full max-w-xs mx-auto lg:mx-0">
                <CounterStat target="100%" duration={1500} />
                <p className="text-[10px] sm:text-[11px] text-gray-500 font-semibold mt-0.5 leading-tight">Mutu Alami</p>
              </div>
              <div className="bg-white p-3 sm:p-4 rounded-2xl border border-gray-100 shadow-sm transition-transform duration-300 hover:scale-105 text-center w-full max-w-xs mx-auto lg:mx-0">
                <CounterStat target="1+ Ton" duration={1500} />
                <p className="text-[10px] sm:text-[11px] text-gray-500 font-semibold mt-0.5 leading-tight">Suplai Bulanan</p>
              </div>
              <div className="bg-white p-3 sm:p-4 rounded-2xl border border-gray-100 shadow-sm transition-transform duration-300 hover:scale-105 text-center w-full max-w-xs mx-auto lg:mx-0">
                <CounterStat target="3+ Kota" duration={1500} />
                <p className="text-[10px] sm:text-[11px] text-gray-500 font-semibold mt-0.5 leading-tight">Distribusi</p>
              </div>
            </div>
          </div>

          {/* KOLOM TENGAH: Kolase Foto (Responsive: Grid rapi di HP, Absolute di Desktop) */}
          <div className="lg:col-span-5 relative flex mt-10 lg:mt-20 items-center justify-center py-6">
            
            {/* Tampilan Mobile: Grid Stack Rapi */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-md block lg:hidden">
              <div className="relative w-full h-56 rounded-2xl overflow-hidden shadow-lg border-4 border-white">
                <Image src="/images/nyabutwortel.jpg" alt="Wortel Segar" fill className="object-cover" />
              </div>
              <div className="relative w-full h-56 rounded-2xl overflow-hidden shadow-lg border-4 border-white">
                <Image src="/images/rawatwortel.jpg" alt="Proses Panen" fill className="object-cover" />
              </div>
              <div className="relative w-full h-56 sm:col-span-2 rounded-2xl overflow-hidden shadow-lg border-4 border-white">
                <Image src="/images/peti.jpg" alt="Kebun Muntilan" fill className="object-cover" />
              </div>
            </div>

            {/* Tampilan Desktop: Absolute Layout Semula */}
            <div className="relative w-full max-w-lg h-[460px] sm:h-[500px] hidden lg:flex items-center justify-center">
              
              {/* 1. Foto Bawah (Posisi Bawah-Kiri) */}
              <div className="absolute bottom-5 -left-40 w-56 sm:w-64 h-36 sm:h-40 rounded-3xl overflow-hidden shadow-2xl border-7 border-white z-10">
                <Image
                  src="/images/rawatwortel.jpg"
                  alt="Proses Panen Wortel"
                  fill
                  className="object-cover"
                />
              </div>

              {/* 2. Foto Tengah Utama */}
              <div className="absolute top-8 left-10 sm:-left-11 md:-left-8 w-80 sm:w-[380px] md:w-[420px] h-72 sm:h-80 md:h-[350px] rounded-3xl overflow-hidden shadow-2xl border-7 border-white z-20">
                <Image
                  src="/images/nyabutwortel.jpg"
                  alt="Wortel Segar Golden Roots"
                  fill
                  className="object-cover object-[center_-80px]"
                />
              </div>

              {/* 3. Foto Atas (Posisi Atas-Kanan) */}
              <div className="absolute -top-15 right-0 w-56 sm:w-64 h-36 sm:h-40 rounded-3xl overflow-hidden shadow-2xl border-7 border-white z-30">
                <Image
                  src="/images/peti.jpg"
                  alt="Kebun Wortel Muntilan"
                  fill
                  className="object-cover"
                />
              </div>

              {/* 4. Badge Hijau Aksen */}
              <div className="absolute top-40 right-4 sm:right-8 w-36 sm:w-40 bg-emerald-900 text-white p-3.5 rounded-2xl shadow-xl z-40 flex flex-col justify-center space-y-1 border-4 border-white">
                
                <p className="font-bold text-[11px] sm:text-xs tracking-tight leading-snug">Kesegaran Alami Pegunungan</p>
              </div>

            </div>
          </div>

          {/* KOLOM KANAN: Visi & Misi */}
          <div className="lg:col-span-3 space-y-6 text-left">
  <div className="space-y-2">
    <h3 className="text-xl sm:text-2xl tracking-tight bg-gradient-to-r from-amber-600 via-orange-500 to-amber-500 bg-clip-text text-transparent" style={{ fontWeight: 900 }}>
      Visi 
    </h3>
    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed bg-white border border-gray-100 p-4 rounded-2xl shadow-sm">
      Menjadi perusahaan perdagangan dan distribusi hortikultura terdepan yang memiliki daya saing nasional, unggul dalam kualitas, kuat dalam jaringan kemitraan, serta berperan dalam membangun rantai pasok pangan yang berkualitas dan berkelanjutan.
    </p>
  </div>
  <div className="space-y-3">
    <h3 className="text-xl sm:text-2xl tracking-tight bg-gradient-to-r from-amber-600 via-orange-500 to-amber-500 bg-clip-text text-transparent" style={{ fontWeight: 900 }}>
      Misi
    </h3>
    <div className="bg-white border border-gray-100 p-5 rounded-2xl shadow-sm space-y-3">
      
      <div className="flex items-start gap-3">
        <span className="w-6 h-6 rounded-full bg-emerald-50 text-emerald-700 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">1</span>
        <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
          <strong className="text-gray-900">Menjaga Kualitas Produk:</strong> Menyediakan produk hortikultura yang segar dan berkualitas melalui proses pemilihan serta pengendalian kualitas yang baik.
        </p>
      </div>

      <div className="flex items-start gap-3">
        <span className="w-6 h-6 rounded-full bg-emerald-50 text-emerald-700 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">2</span>
        <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
          <strong className="text-gray-900">Membangun Distribusi yang Konsisten:</strong> Mengembangkan sistem pengadaan, penyimpanan, dan distribusi untuk memastikan ketersediaan produk sesuai kebutuhan pelanggan.
        </p>
      </div>

      <div className="flex items-start gap-3">
        <span className="w-6 h-6 rounded-full bg-emerald-50 text-emerald-700 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">3</span>
        <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
          <strong className="text-gray-900">Memberikan Harga yang Kompetitif:</strong> Menghadirkan produk dengan harga yang kompetitif tanpa mengabaikan kualitas dan kepuasan pelanggan.
        </p>
      </div>

      <div className="flex items-start gap-3">
        <span className="w-6 h-6 rounded-full bg-emerald-50 text-emerald-700 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">4</span>
        <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
          <strong className="text-gray-900">Memperluas Jaringan Kemitraan:</strong> Membangun hubungan kerja sama jangka panjang dengan petani, pedagang, distributor, serta pelaku usaha di sektor pangan.
        </p>
      </div>

      <div className="flex items-start gap-3">
        <span className="w-6 h-6 rounded-full bg-emerald-50 text-emerald-700 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">5</span>
        <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
          <strong className="text-gray-900">Mengembangkan Usaha Secara Berkelanjutan:</strong> Meningkatkan kapasitas usaha melalui pengelolaan operasional yang efektif, inovasi, dan perluasan jangkauan pasar.
        </p>
      </div>

    </div>
  </div>
</div>

        </div>
      </section>

      {/* ================= SECTION 3: PRODUK (NATURAL LEAF BACKGROUND) ================= */}
      <section 
        id="produk" 
        className="w-full min-h-screen flex items-center justify-center py-24 px-4 sm:px-8 md:px-12 lg:px-16 relative overflow-hidden bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/backgroundproduk.jpg')" }}
      >
        
        {/* Overlay Gelap Semi-Transparan (Biar Card & Teks Kontras dan Terbaca Jelas) */}
        <div className="absolute inset-0 bg-emerald-950/85 backdrop-blur-[2px]"></div>

        <div className="max-w-7xl w-full mx-auto relative z-10">
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 items-center">
            
            {/* 1. KOLOM KIRI: GRADE A */}
            <div className="bg-white/95 backdrop-blur-md border border-white/20 rounded-3xl shadow-2xl transition-all duration-500 hover:scale-[1.01] flex flex-col justify-between h-full overflow-hidden group">
              <div className="p-8 sm:p-10 space-y-4">
                <h3 className="text-3xl text-emerald-950 tracking-tight" style={{ fontWeight: 900 }}>
                  Grade A
                </h3>

                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed text-justify font-medium">
                  Spesifikasi premium dengan kalibrasi ukuran seragam, kulit mulus, warna jingga cerah alami, serta tingkat kesegaran tinggi. Dirancang untuk memenuhi standar visual dan mutu ketat supermarket, ritel modern, hotel, dan restoran.
                </p>
              </div>

              {/* Gambar Full-Frame Tanpa Celah */}
              <div className="relative w-full h-64 sm:h-72 overflow-hidden bg-gray-100">
                <Image
                  src="/images/GA.jpeg"
                  alt="Wortel Grade A"
                  fill
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>

            {/* 2. KOLOM TENGAH: GRADE B */}
            <div className="bg-white/95 backdrop-blur-md border border-white/20 rounded-3xl shadow-2xl transition-all duration-500 hover:scale-[1.01] flex flex-col justify-between h-full overflow-hidden group">
              
              {/* Gambar Full-Frame Tanpa Celah */}
              <div className="relative w-full h-64 sm:h-72 overflow-hidden bg-gray-100">
                <Image
                  src="/images/GB.jpeg"
                  alt="Wortel Grade B"
                  fill
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <div className="p-8 sm:p-10 space-y-4">
                <h3 className="text-3xl text-emerald-950 tracking-tight" style={{ fontWeight: 900 }}>
                  Grade B
                </h3>

                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed text-justify font-medium">
                  Spesifikasi reguler dengan kepadatan daging umbi dan kandungan nutrisi yang tetap optimal serta variasi ukuran terkendali. Efisien dan ekonomis untuk kebutuhan pasokan pasar induk, katering, industri pengolahan pangan, dan dapur komersial.
                </p>
              </div>
            </div>

            {/* 3. KOLOM KANAN: JUDUL & DESKRIPSI UTAMA */}
            <div className="lg:pl-20 lg:pr-2 border-l-0 lg:border-l-2 border-emerald-500/30 space-y-6 text-left py-6 text-white">
              <h2 className="text-4xl sm:text-6xl tracking-tight leading-tight bg-gradient-to-r from-amber-400 via-orange-500 to-amber-600 bg-clip-text text-transparent" style={{ fontWeight: 900 }}>
                Produk Wortel Pilihan
              </h2>

              <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed font-medium">
                Dipasok dari sentra hortikultura dataran tinggi dengan operasional distribusi berbasis Medan dan standar sortasi terukur. Kami membagi pasokan ke dalam dua grade utama agar kebutuhan ritel, kuliner, maupun industri berjalan konsisten.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* ================= SECTION 4: MANFAAT (SMOOTH EXPANDABLE CAPSULES) ================= */}
      <section id="manfaat" className="w-full min-h-screen flex flex-col justify-center py-20 px-4 sm:px-8 md:px-12 lg:px-16 bg-white relative overflow-hidden">
        <div className="max-w-7xl w-full mx-auto space-y-12">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* KONTEN TEKS UTAMA DI KIRI (Col Span 5) */}
            <div className="lg:col-span-5 space-y-6 text-left lg:pr-6">
              <div className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-800 text-[11px] font-semibold px-3 py-1 rounded-full border border-emerald-100">
              </div>

              <h2 className="text-3xl sm:text-5xl tracking-tight leading-tight bg-gradient-to-r from-emerald-950 via-emerald-800 to-emerald-600 bg-clip-text text-transparent" style={{ fontWeight: 900 }}>
                Kebaikan Alami Wortel Pilihan
              </h2>

              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
                Nutrisi esensial yang langsung Anda dapatkan dari setiap gigitan wortel hasil panen terbaik lereng Muntilan. Dipelihara secara alami untuk menjaga kandungan vitamin, antioksidan, dan kesegarannya bagi kesehatan tubuh Anda.
              </p>
            </div>

            {/* KELOMPOK KARTU KAPSUL VERTIKAL DI KANAN (Col Span 7) */}
            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {benefits.map((item, idx) => {
                const isExpanded = expandedCard === idx;
                const benefitImages = [
                  "/images/VitaminA.jpg",
                  "/images/KesehatanJantung.jpg",
                  "/images/Pencernaan.jpeg",
                  "/images/NutrisiAlami.jpg"
                ];
                
                return (
                  <div 
                    key={idx} 
                    onClick={() => setExpandedCard(isExpanded ? null : idx)}
                    className={`relative rounded-t-[120px] rounded-b-3xl overflow-hidden shadow-2xl group flex flex-col justify-end p-6 bg-emerald-950 transition-all duration-500 ease-in-out cursor-pointer ${
                      isExpanded ? 'h-[560px] sm:h-[620px]' : 'h-[480px] sm:h-[540px]'
                    } hover:-translate-y-2`}
                  >
                    {/* Background Image dengan Zoom Effect */}
                    <div className="absolute inset-0 z-0">
                      <Image
                        src={benefitImages[idx % benefitImages.length]}
                        alt={item.title}
                        fill
                        className="object-cover object-center transition-transform duration-700 group-hover:scale-110 opacity-75"
                      />
                      {/* Gradient Overlay Terbatas di ~48% Bawah Frame */}
                      <div className="absolute inset-x-0 bottom-0 h-[48%] bg-gradient-to-t from-emerald-950 via-emerald-950/80 to-transparent"></div>
                    </div>

                    {/* Konten di Dalam Kartu dengan Animasi Halus */}
                    <div className="relative z-10 space-y-2 text-left pb-4">
                      <h3 className="font-extrabold text-white text-sm sm:text-base leading-snug">
                        {item.title}
                      </h3>
                      
                      {/* Wrapper Teks dengan Transisi Max-Height dan Opacity Mulus */}
                      <div className={`transition-all duration-500 ease-in-out overflow-hidden ${
                        isExpanded ? 'max-h-40 opacity-100' : 'max-h-[4.5em] opacity-90'
                      }`}>
                        <p className="text-[11px] text-emerald-100/90 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>

                      {/* Indikator Tombol */}
                      <span className="inline-block text-[10px] text-emerald-300 font-semibold pt-1 underline underline-offset-2 transition-colors duration-300">
                        {isExpanded ? 'Tutup ▲' : 'Baca selengkapnya ▼'}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>

        </div>
      </section>

        {/* ================= SECTION 5: ALUR KERJA OPERASIONAL ================= */}
<ProsesSection />


      {/* ================= FOOTER PROFESIONAL ================= */}
      <footer className="w-full bg-[#f8fafc] border-t border-gray-200 py-12 px-4 sm:px-8 md:px-12 lg:px-16">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Kolom 1: Logo, Deskripsi, & Ikon Sosmed */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full overflow-hidden shrink-0 border border-emerald-600/30 shadow-sm bg-emerald-50">
                <Image
                  src="/images/LogoGRFreshCarrot.png"
                  alt="Logo GR Fresh Carrot"
                  width={44}
                  height={44}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-sm tracking-tight text-emerald-800">
                  Golden Roots
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-600">
                  Fresh Carrot
                </span>
              </div>
            </div>
            
            <p className="text-xs text-gray-500 leading-relaxed">
              Sociopreneur on Agriculture. Memajukan sektor agribisnis dan rantai pasok hortikultura langsung dari Muntilan, Magelang.
            </p>

            {/* Logo WhatsApp, Facebook, & Threads Tepat di Bawah Deskripsi */}
            <div className="flex items-center gap-2.5 pt-1">
              {/* WhatsApp Icon */}
              <a 
                href="https://wa.me/6282276441587" 
                target="_blank" 
                rel="noreferrer" 
                className="w-9 h-9 rounded-xl bg-gray-200/80 hover:bg-emerald-600 hover:text-white flex items-center justify-center text-gray-700 transition-colors shadow-xs"
                title="WhatsApp"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
                </svg>
              </a>

              {/* Facebook Icon */}
              <a 
                href="#" 
                target="_blank" 
                rel="noreferrer" 
                className="w-9 h-9 rounded-xl bg-gray-200/80 hover:bg-emerald-600 hover:text-white flex items-center justify-center text-gray-700 transition-colors shadow-xs"
                title="Facebook"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.37 14.5 5 15.5 5H18V0h-3.808C10.559 0 9 1.571 9 4.75V8z"/>
                </svg>
              </a>

              {/* Threads Icon */}
              <a 
                href="#" 
                target="_blank" 
                rel="noreferrer" 
                className="w-9 h-9 rounded-xl bg-gray-200/80 hover:bg-emerald-600 hover:text-white flex items-center justify-center text-gray-700 transition-colors shadow-xs"
                title="Threads"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 192 192" aria-hidden="true">
                  <path d="M141.537 88.988a66.667 66.667 0 0 0-2.518-1.143c-1.482-27.307-16.403-42.94-41.457-43.1h-.34c-14.986 0-27.449 6.396-35.12 18.036l13.779 9.452c5.73-8.695 14.724-10.548 21.348-10.548h.229c8.249.053 14.474 2.452 18.503 7.129 2.932 3.405 4.893 8.111 5.864 14.05-7.314-1.243-15.224-1.626-23.68-1.14-23.82 1.371-39.134 15.264-38.105 34.568.522 9.792 5.4 18.216 13.735 23.719 7.047 4.652 16.124 6.927 25.557 6.412 12.458-.683 22.231-5.436 29.049-14.127 5.178-6.6 8.453-15.153 9.899-25.93 5.937 3.583 10.337 8.298 12.767 13.966 4.132 9.635 4.373 25.468-8.546 38.376-11.319 11.308-24.925 16.2-45.488 16.351-22.809-.169-40.06-7.484-51.275-21.742C35.236 139.966 29.808 120.682 29.605 96c.203-24.682 5.63-43.966 16.133-57.317C56.954 24.425 74.204 17.11 97.013 16.94c22.975.17 40.526 7.52 52.171 21.847 5.71 7.026 10.015 15.86 12.853 26.162l16.147-4.308c-3.44-12.68-8.853-23.606-16.219-32.668C147.036 9.607 125.202.195 97.07 0h-.113C68.882.194 47.292 9.642 32.788 28.08 19.882 44.485 13.224 67.315 13.001 95.932L13 96v.067c.224 28.617 6.882 51.447 19.788 67.854C47.292 182.358 68.882 191.806 96.957 192h.113c24.96-.173 42.554-6.708 57.048-21.189 18.963-18.945 18.392-42.692 12.142-57.27-4.484-10.454-13.033-18.945-24.723-24.553ZM98.44 129.507c-10.44.588-21.286-4.098-21.82-14.135-.397-7.442 5.296-15.746 22.461-16.735 1.966-.114 3.895-.169 5.79-.169 6.235 0 12.068.606 17.371 1.765-1.978 24.702-13.58 28.713-23.802 29.274Z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Kolom 2: Products */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-800">Products</h4>
            <ul className="space-y-2 text-xs text-gray-600">
              <li><a href="#produk" className="hover:text-emerald-700 transition-colors">Wortel Grade A</a></li>
              <li><a href="#produk" className="hover:text-emerald-700 transition-colors">Wortel Grade B</a></li>
            </ul>
          </div>

          {/* Kolom 3: Services */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-800">Services</h4>
            <ul className="space-y-2 text-xs text-gray-600">
              <li><a href="#proses" className="hover:text-emerald-700 transition-colors">Suplai Pasar Harian</a></li>
              <li><a href="#proses" className="hover:text-emerald-700 transition-colors">Kemitraan Bisnis Kuliner</a></li>
              <li><a href="#proses" className="hover:text-emerald-700 transition-colors">Distribusi Antar-Kota</a></li>
            </ul>
          </div>

          {/* Kolom 4: Connect */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-800">Connect</h4>
            <ul className="space-y-2 text-xs text-gray-600">
              <li><a href="https://wa.me/6282276441587" target="_blank" rel="noreferrer" className="hover:text-emerald-700 transition-colors">Whatsapp</a></li>
              <li><a href="#" target="_blank" rel="noreferrer" className="hover:text-emerald-700 transition-colors">Facebook</a></li>
              <li><a href="#" target="_blank" rel="noreferrer" className="hover:text-emerald-700 transition-colors">Threads</a></li>
            </ul>
          </div>

        </div>

        <div className="max-w-6xl mx-auto mt-10 pt-6 border-t border-gray-200 text-center text-xs text-gray-400">
          © 2026 Golden Roots Fresh Carrot. Seluruh hak cipta dilindungi.
        </div>
      </footer>
    </div> 
  );
}

// ==========================================
// HELPER COMPONENT UNTUK EFEK ANGKA COUNTER
// ==========================================
function CounterStat({ target, duration = 1500 }: { target: string; duration?: number }) {
  const [displayValue, setDisplayValue] = useState<string>('0');

  useEffect(() => {
    let startTime: number | null = null;
    const numericTarget = parseInt(target.replace(/[^0-9]/g, '')) || 0;
    const suffix = target.replace(/[0-9]/g, '');

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const currentVal = Math.floor(progress * numericTarget);
      
      if (progress < 1) {
        const randomGlitch = Math.floor(Math.random() * numericTarget);
        setDisplayValue(progress < 0.7 ? `${randomGlitch}` : `${currentVal}`);
        requestAnimationFrame(animate);
      } else {
        setDisplayValue(`${numericTarget}${suffix}`);
      }
    };

    requestAnimationFrame(animate);
  }, [target, duration]);

  return (
    <p className="text-xl sm:text-2xl font-extrabold text-emerald-800" style={{ fontWeight: 900 }}>
      {displayValue}
    </p>
  );
}