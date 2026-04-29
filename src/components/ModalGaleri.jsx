import { useState } from "react";
import { CloseIcon } from "./Icons";

const CATEGORIES = ["Semua", "Latihan", "Kompetisi", "Event", "Junior"];
const GALLERY_ITEMS = [
  { id:1, src:"/gallery/1.jpg", caption:"Sesi Latihan Recurve", category:"Latihan" },
  { id:2, src:"/gallery/2.jpg", caption:"Kompetisi Regional 2023", category:"Kompetisi" },
  { id:3, src:"/gallery/3.jpg", caption:"Kelas Junior Weekend", category:"Junior" },
  { id:4, src:"/gallery/4.jpg", caption:"Podium Kejurnas 2023", category:"Kompetisi" },
  { id:5, src:"/gallery/5.jpg", caption:"Turnamen Internal Bulanan", category:"Event" },
  { id:6, src:"/gallery/6.jpg", caption:"Latihan Outdoor", category:"Latihan" },
  { id:7, src:"/gallery/7.jpg", caption:"Anak-anak Try Archery", category:"Junior" },
  { id:8, src:"/gallery/8.jpg", caption:"Gala Dinner Tahunan", category:"Event" },
];

function PhotoPlaceholder({ item }) {
  const [err, setErr] = useState(false);
  if (!err) {
    return <img src={item.src} alt={item.caption} onError={() => setErr(true)} className="w-full h-full object-cover" />;
  }
  const colors = ["#1a1500","#130f00","#1c1700","#111000"];
  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-2" style={{ background: colors[item.id % colors.length] }}>
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#EAB308" strokeWidth="1.5" strokeOpacity="0.35" strokeLinecap="round">
        <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/>
        <polyline points="21 15 16 10 5 21"/>
      </svg>
      <span className="text-gray-700 font-raleway text-xs text-center px-2">{item.caption}</span>
    </div>
  );
}

export default function ModalGaleri({ onClose }) {
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [lightbox, setLightbox] = useState(null);

  const filtered = activeCategory === "Semua" ? GALLERY_ITEMS : GALLERY_ITEMS.filter((g) => g.category === activeCategory);

  return (
    <div className="relative">
      {/* Sticky header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-white/5 sticky top-0.5 z-10"
        style={{ background: "#0d0d0a" }}>
        <div>
          <h2 className="font-cinzel font-bold text-white text-xl tracking-wide">Galeri</h2>
          <p className="text-gray-500 font-raleway text-sm mt-0.5">Momen-momen bersama Keluarga Panahan</p>
        </div>
        <button onClick={onClose} className="text-gray-500 hover:text-white transition-colors p-2 rounded-xl hover:bg-white/5">
          <CloseIcon size={20} />
        </button>
      </div>

      {/* Category filter — sticky di bawah header */}
      <div className="px-6 py-3 flex gap-2 flex-wrap border-b border-white/5 sticky top-[57px] z-10"
        style={{ background: "#0d0d0a" }}>
        {CATEGORIES.map((cat) => (
          <button key={cat} onClick={() => setActiveCategory(cat)}
            className={`px-4 py-1.5 rounded-full text-xs font-raleway transition-all duration-200 ${activeCategory === cat ? "bg-gold-500 text-black font-bold" : "bg-white/5 text-gray-400 hover:bg-white/10 border border-white/10"}`}>
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="p-6">
        <div className="mb-4 p-3 rounded-xl border border-gold-800/20 bg-gold-900/10 flex items-center gap-2">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#EAB308" strokeWidth="2" strokeLinecap="round">
            <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
          <span className="text-gold-600 font-raleway text-xs">
            Letakkan foto di <code className="text-gold-400">/public/gallery/</code> untuk menampilkan galeri nyata.
          </span>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {filtered.map((item) => (
            <button key={item.id} onClick={() => setLightbox(item)}
              className="group relative aspect-square rounded-xl overflow-hidden border border-white/5 hover:border-gold-500/30 transition-all duration-300">
              <PhotoPlaceholder item={item} />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all duration-300 flex items-end">
                <p className="text-white font-raleway text-xs p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">{item.caption}</p>
              </div>
              <span className="absolute top-2 left-2 bg-black/60 text-gold-400 font-raleway text-xs px-2 py-0.5 rounded-full">{item.category}</span>
            </button>
          ))}
        </div>
        <div className="h-2" />
      </div>

      {/* Lightbox — absolute atas semua */}
      {lightbox && (
        <div className="fixed inset-0 z-[200] bg-black/90 flex items-center justify-center p-6" onClick={() => setLightbox(null)}>
          <div className="relative max-w-sm w-full" onClick={(e) => e.stopPropagation()}>
            <div className="aspect-square rounded-xl overflow-hidden border border-white/10">
              <PhotoPlaceholder item={lightbox} />
            </div>
            <p className="text-white font-raleway text-sm text-center mt-3">{lightbox.caption}</p>
            <button onClick={() => setLightbox(null)}
              className="absolute top-2 right-2 bg-black/80 text-white p-1.5 rounded-full hover:bg-gold-500/20 transition-colors">
              <CloseIcon size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
