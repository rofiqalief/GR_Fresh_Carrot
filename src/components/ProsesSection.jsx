"use client";

import { useState } from "react";
import Image from "next/image";

const PROCESS_COLUMNS = [
  {
    step: "1",
    title: "Pemanenan",
    desc: "Wortel dipanen terpilih dengan standar sortasi awal agar kesegaran dan mutu alami umbi tetap terjaga sejak dari lahan.",
    image: "/images/panenwortel.jpg",
  },
  {
    step: "2",
    title: "Sortasi & Pembersihan",
    desc: "Dilakukan pemilihan ukuran serta pembersihan dari sisa tanah secara higienis; alur teknis di tahap ini adaptif menyesuaikan kondisi stok.",
    image: "/images/sortirwortel.jpg",
  },
  {
    step: "3",
    title: "Grading & Packing",
    desc: "Produk dikelompokkan ke dalam Grade A & B lalu dikemas rapi sesuai kategori ukuran dan kebutuhan masing-masing mitra.",
    image: "/images/packingwortel.jpg",
  },
  {
    step: "4",
    title: "Pengiriman",
    desc: "Pengiriman terjadwal dan terkoordinasi agar pasokan sampai dalam kondisi segar ke lokasi pelanggan maupun bisnis Anda.",
    image: "/images/ngirimwortel.jpg",
  },
];

export default function ProsesSection() {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section
      id="proses"
      className="w-full min-h-screen flex flex-col justify-center py-20 px-4 sm:px-8 md:px-12 lg:px-16 bg-emerald-950 text-white relative overflow-hidden"
    >
      <div className="max-w-7xl w-full mx-auto space-y-10 relative z-10">
        {/* Header Tengah */}
        <div className="max-w-3xl mx-auto text-center space-y-3">
          <h2
            className="text-3xl sm:text-5xl tracking-tight leading-tight text-white"
            style={{ fontWeight: 900 }}
          >
            Dipetik Sepenuh Hati,
            <br />
            Hadir Terbaik untuk Anda
          </h2>
          <p className="text-xs sm:text-sm text-emerald-100/85 leading-relaxed font-medium max-w-2xl mx-auto">
            Berawal dari pasokan hortikultura pilihan dengan standar sortasi terukur, perjalanan setiap wortel dikontrol agar kesegaran dan mutunya sampai ke tangan Anda secara konsisten.
          </p>
        </div>

        {/* 4 Kolom Expandable: Tinggi Pas di HP, Horizontal di Desktop */}
        <div className="flex flex-col lg:flex-row w-full lg:h-[460px] rounded-2xl overflow-hidden border border-emerald-800/70 shadow-2xl bg-emerald-900/40">
          {PROCESS_COLUMNS.map((col, idx) => {
            const isActive = activeIdx === idx;
            const imgPosition = idx === 3 ? "object-bottom" : "object-center";

            return (
              <div
                key={col.step}
                role="button"
                tabIndex={0}
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(idx)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") setActiveIdx(idx);
                }}
                className={`relative flex flex-col justify-between p-5 sm:p-7 lg:p-8 cursor-pointer overflow-hidden border-b lg:border-b-0 lg:border-r last:border-b-0 last:lg:border-r-0 border-white/15 transition-all duration-500 ease-out select-none ${
                  isActive
                    ? "min-h-[210px] sm:min-h-[225px] lg:min-h-0 lg:flex-[2.6] bg-emerald-950/40"
                    : "h-[74px] sm:h-[82px] lg:h-auto lg:min-h-0 lg:flex-1 bg-emerald-950/85 hover:bg-emerald-950/70"
                }`}
              >
                {/* Foto Background Saat Kolom Aktif */}
                <div
                  className={`absolute inset-0 z-0 transition-opacity duration-500 ${
                    isActive ? "opacity-100" : "opacity-25"
                  }`}
                >
                  <Image
                    src={col.image}
                    alt={col.title}
                    fill
                    className={`object-cover ${imgPosition} transition-transform duration-700 scale-105`}
                  />
                  <div
                    className={`absolute inset-0 transition-colors duration-500 ${
                      isActive
                        ? "bg-gradient-to-t from-black/85 via-black/50 to-black/35"
                        : "bg-emerald-950/75"
                    }`}
                  />
                </div>

                {/* Nomor & Judul di Atas */}
                <div className="relative z-10 flex items-center gap-3 lg:block lg:space-y-1 text-left">
                  <span className="block text-xl sm:text-2xl lg:text-3xl font-black text-white leading-none shrink-0">
                    {col.step}
                  </span>
                  <h3 className="text-sm sm:text-base font-extrabold text-white lg:pt-1 whitespace-nowrap">
                    {col.title}
                  </h3>
                </div>

                {/* Deskripsi Muncul Jelas Saat Kolom Aktif */}
                <div
                  className={`relative z-10 max-w-md text-left transition-all duration-500 ${
                    isActive
                      ? "opacity-100 translate-y-0 mt-3 lg:mt-0"
                      : "opacity-0 translate-y-2 pointer-events-none hidden lg:block"
                  }`}
                >
                  <p className="text-xs sm:text-sm text-white/95 leading-relaxed font-medium drop-shadow">
                    {col.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}