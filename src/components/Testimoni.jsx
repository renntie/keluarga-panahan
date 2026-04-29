import { useState } from "react";
import { useReveal } from "../hooks/useReveal";
import { StarIcon } from "./Icons";
import { TESTIMONIALS } from "../utils/constants";

export default function Testimoni() {
  const [active, setActive] = useState(0);
  const ref = useReveal();

  const t = TESTIMONIALS[active];

  return (
    <section
      id="testimoni"
      ref={ref}
      className="py-24 relative"
      style={{ background: "#080800" }}
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-16 reveal">
          <span className="text-gold-500 font-raleway text-sm tracking-widest uppercase mb-3 block">
            Kata Mereka
          </span>
          <h2 className="font-cinzel font-bold text-4xl lg:text-5xl text-white mb-4">
            Cerita <span className="text-gold-400">Nyata</span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto font-raleway leading-relaxed">
            Lebih dari 200 archer telah membuktikan program kami. Ini kisah
            mereka.
          </p>
        </div>

        {/* Featured testimonial card */}
        <div className="reveal mb-12">
          <div
            className="relative max-w-3xl mx-auto rounded-3xl p-10 border border-gold-800/20 overflow-hidden"
            style={{
              background:
                "linear-gradient(135deg, #131100 0%, #0d0d0d 100%)",
            }}
          >
            {/* Decorative quote mark */}
            <div className="absolute top-4 right-8 text-gold-800/30 font-cinzel text-[120px] font-black select-none leading-none pointer-events-none">
              "
            </div>

            {/* Stars */}
            <div className="flex items-center gap-1 mb-5">
              {[...Array(t.rating)].map((_, i) => (
                <StarIcon key={i} />
              ))}
            </div>

            {/* Quote text */}
            <p className="text-gray-300 font-raleway text-lg leading-relaxed mb-8 italic relative z-10">
              "{t.text}"
            </p>

            {/* Author */}
            <div className="flex items-center gap-4">
              {/* Avatar initial */}
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gold-500 to-gold-800 flex items-center justify-center font-cinzel font-bold text-black text-lg flex-shrink-0">
                {t.name.charAt(0)}
              </div>
              <div>
                <div className="font-cinzel font-bold text-white">{t.name}</div>
                <div className="text-gold-600 text-sm font-raleway">{t.role}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Selector buttons */}
        <div className="flex flex-wrap gap-3 justify-center reveal">
          {TESTIMONIALS.map((item, i) => (
            <button
              key={item.name}
              onClick={() => setActive(i)}
              className={`px-5 py-2.5 rounded-full font-raleway text-sm transition-all duration-300 ${
                active === i
                  ? "bg-gold-500 text-black font-bold"
                  : "bg-white/5 text-gray-400 hover:bg-white/10 border border-white/10"
              }`}
            >
              {item.name.split(" ")[0]}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
