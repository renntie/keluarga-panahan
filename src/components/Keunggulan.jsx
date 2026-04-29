import { useReveal } from "../hooks/useReveal";
import { FEATURES } from "../utils/constants";

/* Progress bar data untuk visual kiri */
const PROGRESS = [
  { label: "Kompetisi Nasional", pct: 88 },
  { label: "Kompetisi Regional", pct: 73 },
  { label: "Kompetisi Lokal",    pct: 95 },
];

export default function Keunggulan() {
  const ref = useReveal();

  return (
    <section
      id="keunggulan"
      ref={ref}
      className="py-24 relative overflow-hidden"
      style={{ background: "#080800" }}
    >
      {/* Ambient glow kiri */}
      <div
        className="absolute left-0 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, #EAB308 0%, transparent 70%)",
          opacity: 0.09,
        }}
      />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* ── Kiri: Visual panel ── */}
          <div className="reveal hidden lg:block">
            <div
              className="relative rounded-3xl overflow-hidden border border-gold-800/20"
              style={{
                background: "linear-gradient(135deg, #1a1500 0%, #111 100%)",
              }}
            >
              {/* Watermark KP */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
                <span className="text-gold-400/8 font-cinzel font-black text-[140px] leading-none">
                  KP
                </span>
              </div>

              {/* Target rings watermark */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.06]">
                <svg width="280" height="280" viewBox="0 0 300 300">
                  {[30, 60, 90, 120].map((r) => (
                    <circle key={r} cx="150" cy="150" r={r} stroke="#EAB308" strokeWidth="2" fill="none" />
                  ))}
                  <circle cx="150" cy="150" r="12" fill="#EAB308" />
                </svg>
              </div>

              {/* Progress bars */}
              <div className="relative z-10 p-12">
                <p className="font-raleway text-gray-500 text-xs uppercase tracking-widest mb-6">
                  Tingkat Keberhasilan Atlet
                </p>
                <div className="space-y-5">
                  {PROGRESS.map(({ label, pct }) => (
                    <div key={label}>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-400 font-raleway text-sm">{label}</span>
                        <span className="text-gold-400 font-cinzel font-bold text-sm">{pct}%</span>
                      </div>
                      <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-gold-700 to-gold-400"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <p className="mt-8 text-gray-600 text-xs font-raleway italic">
                  * Berdasarkan data kompetisi 2022–2024
                </p>
              </div>
            </div>
          </div>

          {/* ── Kanan: Feature list ── */}
          <div>
            {/* Header */}
            <div className="reveal mb-10">
              <span className="text-gold-500 font-raleway text-sm tracking-widest uppercase mb-3 block">
                Mengapa Kami
              </span>
              <h2 className="font-cinzel font-bold text-4xl lg:text-5xl text-white mb-4">
                Lebih dari
                <br />
                Sekadar <span className="text-gold-400">Club</span>
              </h2>
              <p className="text-gray-500 font-raleway leading-relaxed">
                Keluarga Panahan bukan hanya tempat berlatih — ini adalah
                komunitas yang mendukung pertumbuhan setiap archer secara
                holistik.
              </p>
            </div>

            {/* Feature items */}
            <div className="space-y-6">
              {FEATURES.map((f, i) => (
                <div
                  key={f.num}
                  className={`reveal reveal-d${i + 1} flex gap-5 group`}
                >
                  {/* Number badge */}
                  <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-gold-900/20 border border-gold-700/20 flex items-center justify-center group-hover:bg-gold-500/10 group-hover:border-gold-500/40 transition-all duration-300">
                    <span className="font-cinzel font-bold text-gold-500 text-lg">
                      {f.num}
                    </span>
                  </div>

                  {/* Text */}
                  <div>
                    <h3 className="font-cinzel font-bold text-white text-lg mb-2 group-hover:text-gold-300 transition-colors duration-300">
                      {f.title}
                    </h3>
                    <p className="text-gray-500 font-raleway text-sm leading-relaxed">
                      {f.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
