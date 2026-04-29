import { ArrowRight } from "./Icons";
import { WA_NUMBER, WA_DEFAULT } from "../utils/constants";

/* Statistik di bawah hero */
const STATS = [
  { num: "200+", label: "Member Aktif" },
  { num: "50+",  label: "Medali Juara" },
  { num: "5+",   label: "Tahun Pengalaman" },
];

export default function Hero() {
  const waHref = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(WA_DEFAULT)}`;

  return (
    <section
      id="hero"
      className="noise-overlay relative min-h-screen flex items-center overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse at 20% 50%, #1a1200 0%, #0a0a0a 50%), radial-gradient(ellipse at 80% 20%, #1c1000 0%, transparent 60%)",
      }}
    >
      {/* ── Decorative glow circles ── */}
      <div
        className="absolute top-1/2 right-0 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, #EAB308 0%, transparent 70%)",
          opacity: 0.09,
          transform: "translate(30%, -50%)",
        }}
      />
      <div
        className="absolute top-16 left-1/2 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, #EAB308 0%, transparent 70%)",
          opacity: 0.04,
        }}
      />

      {/* ── Background SVG decorations ── */}
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
        {/* Bow silhouette — kanan */}
        <svg className="absolute right-0 top-0 opacity-[0.05]" width="500" height="700" viewBox="0 0 500 700">
          <path d="M400 50 Q300 350 400 650" stroke="#EAB308" strokeWidth="3" fill="none" />
          <line x1="400" y1="50" x2="400" y2="650" stroke="#EAB308" strokeWidth="1.5" strokeDasharray="8,4" />
          <line x1="400" y1="350" x2="100" y2="350" stroke="#EAB308" strokeWidth="2" strokeDasharray="6,3" />
          <polygon points="105,343 75,350 105,357" fill="#EAB308" />
        </svg>

        {/* Target rings — kiri bawah */}
        <svg className="absolute left-10 bottom-20 opacity-[0.05]" width="200" height="200" viewBox="0 0 200 200">
          <circle cx="100" cy="100" r="90" stroke="#EAB308" strokeWidth="2" fill="none" />
          <circle cx="100" cy="100" r="60" stroke="#EAB308" strokeWidth="2" fill="none" />
          <circle cx="100" cy="100" r="30" stroke="#EAB308" strokeWidth="2" fill="none" />
          <circle cx="100" cy="100" r="8"  fill="#EAB308" />
        </svg>
      </div>

      {/* ── Main content ── */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-28 pb-20 grid lg:grid-cols-2 gap-16 items-center w-full">

        {/* Left: copy */}
        <div>
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-gold-900/30 border border-gold-700/40 rounded-full px-4 py-1.5 mb-6 animate-fade-in">
            <span className="w-2 h-2 rounded-full bg-gold-400 animate-pulse" />
            <span className="text-gold-400 text-xs font-raleway tracking-widest uppercase">
              Club Panahan Profesional
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-cinzel font-black text-5xl lg:text-7xl leading-tight mb-6">
            <span className="text-white">Bidik</span>
            <br />
            <span className="gold-shimmer">Kejayaan</span>
            <br />
            <span className="text-white text-4xl lg:text-5xl">Bersama Kami</span>
          </h1>

          {/* Sub-copy */}
          <p className="text-gray-400 font-raleway text-lg leading-relaxed mb-10 max-w-lg">
            Bergabunglah dengan komunitas panahan terbaik. Dari pemula hingga
            atlet profesional — kami hadir membimbing setiap anak panah menuju
            sasaran impianmu.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-gold-500 hover:bg-gold-400 text-black font-cinzel font-bold px-8 py-4 rounded-full transition-all duration-300 hover:shadow-xl hover:shadow-gold-500/30 animate-pulse-gold text-sm tracking-wider"
            >
              Mulai Latihan <ArrowRight />
            </a>
            <a
              href="#layanan"
              className="flex items-center gap-2 border border-white/20 hover:border-gold-500/50 text-white font-raleway px-8 py-4 rounded-full transition-all duration-300 hover:bg-white/5 text-sm tracking-wider"
            >
              Lihat Program
            </a>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-8 mt-14 pt-10 border-t border-white/10">
            {STATS.map((s) => (
              <div key={s.label}>
                <div className="font-cinzel font-bold text-3xl text-gold-400">{s.num}</div>
                <div className="text-gray-500 text-sm font-raleway mt-1 tracking-wide">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: animated target visual */}
        <div className="hidden lg:flex items-center justify-center">
          <div className="animate-float">
            <div className="relative w-80 h-80">
              {/* Rings */}
              {[320, 280, 240, 200, 160, 120].map((size, i) => (
                <div
                  key={size}
                  className="absolute top-1/2 left-1/2 rounded-full border"
                  style={{
                    width:       size + "px",
                    height:      size + "px",
                    marginLeft:  -(size / 2) + "px",
                    marginTop:   -(size / 2) + "px",
                    borderColor:
                      i === 5 ? "#EAB308"
                      : i === 4 ? "#ca8a04"
                      : `rgba(234,179,8,${0.45 - i * 0.07})`,
                    borderWidth: i === 5 ? "3px" : "1.5px",
                  }}
                />
              ))}

              {/* Bullseye */}
              <div className="absolute top-1/2 left-1/2 w-9 h-9 -translate-x-4 -translate-y-4 rounded-full bg-gold-500 shadow-lg shadow-gold-500/50" />

              {/* Arrow 1 */}
              <div
                className="absolute top-1/2 left-1/2"
                style={{ transform: "rotate(8deg) translateX(-120px)", transformOrigin: "right center" }}
              >
                <div className="h-px w-24 bg-gradient-to-r from-transparent to-gold-300 relative">
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 border-l-[6px] border-gold-300"
                    style={{ borderTop: "5px solid transparent", borderBottom: "5px solid transparent" }} />
                </div>
              </div>

              {/* Arrow 2 */}
              <div
                className="absolute top-1/2 left-1/2"
                style={{ transform: "rotate(-5deg) translateX(-108px)", transformOrigin: "right center" }}
              >
                <div className="h-px w-20 bg-gradient-to-r from-transparent to-gold-500 relative">
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 border-l-[6px] border-gold-500"
                    style={{ borderTop: "5px solid transparent", borderBottom: "5px solid transparent" }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40 pointer-events-none">
        <span className="text-gold-400 text-xs tracking-widest font-raleway uppercase">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-gold-400 to-transparent" />
      </div>
    </section>
  );
}
