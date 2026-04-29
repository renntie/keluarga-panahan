import { useReveal } from "../hooks/useReveal";
import { getServiceIcon, ArrowRight } from "./Icons";
import { SERVICES } from "../utils/constants";

/* Badge color map */
const BADGE_STYLE = {
  Populer: "bg-gold-500/20 text-gold-400",
  Elite:   "bg-white/10 text-white",
  Baru:    "bg-blue-900/50 text-blue-300",
};

export default function Layanan() {
  const ref = useReveal();

  return (
    <section
      id="layanan"
      ref={ref}
      className="py-24 relative"
      style={{
        background:
          "linear-gradient(180deg, #0a0a0a 0%, #0f0d00 50%, #0a0a0a 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Section header */}
        <div className="text-center mb-16 reveal">
          <span className="text-gold-500 font-raleway text-sm tracking-widest uppercase mb-3 block">
            Program Kami
          </span>
          <h2 className="font-cinzel font-bold text-4xl lg:text-5xl text-white mb-4">
            Layanan <span className="text-gold-400">Unggulan</span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto font-raleway leading-relaxed">
            Beragam program latihan dirancang untuk memenuhi kebutuhan setiap
            archer, dari anak-anak hingga dewasa.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((svc, i) => (
            <div
              key={svc.id}
              className={`card-glow reveal reveal-d${(i % 5) + 1} relative rounded-2xl p-8 border border-white/5 group overflow-hidden`}
              style={{
                background:
                  "linear-gradient(135deg, #111100 0%, #0d0d0d 100%)",
              }}
            >
              {/* Hover radial glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle at 50% 0%, rgba(234,179,8,0.08) 0%, transparent 70%)",
                }}
              />

              {/* Badge */}
              {svc.badge && (
                <span
                  className={`absolute top-4 right-4 text-xs font-cinzel font-bold px-3 py-1 rounded-full tracking-wider ${
                    BADGE_STYLE[svc.badge] ?? "bg-gold-500/20 text-gold-400"
                  }`}
                >
                  {svc.badge}
                </span>
              )}

              {/* Icon */}
              <div className="text-gold-500 mb-5 group-hover:scale-110 transition-transform duration-300 inline-block">
                {getServiceIcon(svc.icon, 36)}
              </div>

              {/* Title */}
              <h3 className="font-cinzel font-bold text-white text-xl mb-3 group-hover:text-gold-300 transition-colors duration-300">
                {svc.title}
              </h3>

              {/* Desc */}
              <p className="text-gray-500 font-raleway text-sm leading-relaxed">
                {svc.desc}
              </p>

              {/* "Selengkapnya" — muncul saat hover */}
              <div className="mt-6 flex items-center gap-2 text-gold-500 text-sm font-raleway font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Selengkapnya <ArrowRight size={16} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
