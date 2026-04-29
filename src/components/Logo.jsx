import { BowIcon } from "./Icons";

/**
 * Logo — tampilkan gambar logo dari /public/logo.png.
 * Jika gambar gagal load, fallback ke SVG icon panah.
 * Ganti file logo.png di folder /public/ dengan logo club Anda.
 */
export default function Logo() {
  return (
    <div className="flex items-center gap-3">
      {/* Lingkaran logo */}
      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold-400 to-gold-700 flex items-center justify-center overflow-hidden flex-shrink-0">
        <img
          src="/logo.png"
          alt="Logo Keluarga Panahan"
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.style.display = "none";
            // Fallback: tampilkan bow icon
            const fallback = document.createElement("div");
            fallback.className = "text-black";
            e.target.parentNode.appendChild(fallback);
          }}
        />
        {/* Fallback icon (rendered behind image, shown if image fails) */}
        <div className="text-black absolute">
          <BowIcon size={22} />
        </div>
      </div>

      {/* Nama club */}
      <div className="leading-none">
        <span className="font-cinzel font-bold text-white text-[17px] tracking-widest">
          KELUARGA
        </span>
        <span className="font-cinzel font-bold text-gold-400 text-[17px] tracking-widest ml-2">
          PANAHAN
        </span>
      </div>
    </div>
  );
}
