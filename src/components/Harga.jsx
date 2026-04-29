import { useReveal } from "../hooks/useReveal";
import { CheckIcon, XIcon } from "./Icons";
import { PLANS, WA_NUMBER } from "../utils/constants";

export default function Harga() {
  const ref = useReveal();

  return (
    <section
      id="harga"
      ref={ref}
      className="py-24 relative overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, #0a0a0a 0%, #0f0d00 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-16 reveal">
          <span className="text-gold-500 font-raleway text-sm tracking-widest uppercase mb-3 block">
            Investasi
          </span>
          <h2 className="font-cinzel font-bold text-4xl lg:text-5xl text-white mb-4">
            Paket <span className="text-gold-400">Berlatih</span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto font-raleway leading-relaxed">
            Pilih paket yang sesuai kebutuhan dan anggaran. Semua paket sudah
            termasuk asuransi dasar dan akses komunitas.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6 items-center">
          {PLANS.map((plan, i) => {
            const waMsg = encodeURIComponent(
              `Halo Keluarga Panahan! 🎯\n\nSaya tertarik dengan paket *${plan.name}* (${plan.price}K/bln).\nMohon info lebih lanjut.`
            );
            const waHref = `https://wa.me/${WA_NUMBER}?text=${waMsg}`;

            return (
              <div
                key={plan.name}
                className={`reveal reveal-d${i + 1} relative rounded-3xl p-8 transition-all duration-300 ${
                  plan.popular
                    ? "price-popular"
                    : "card-glow border border-white/5"
                }`}
                style={
                  plan.popular
                    ? {}
                    : { background: "linear-gradient(135deg, #111100 0%, #0d0d0d 100%)" }
                }
              >
                {/* Badge "Terpopuler" */}
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-black text-gold-400 font-cinzel font-bold text-xs px-5 py-1.5 rounded-full border border-gold-500/30 tracking-widest whitespace-nowrap">
                    ⚡ TERPOPULER
                  </div>
                )}

                {/* Plan name */}
                <div
                  className={`font-cinzel font-bold text-xl mb-1 ${
                    plan.popular ? "text-black" : "text-white"
                  }`}
                >
                  {plan.name}
                </div>

                {/* Desc */}
                <p
                  className={`text-sm font-raleway mb-5 ${
                    plan.popular ? "text-black/70" : "text-gray-500"
                  }`}
                >
                  {plan.desc}
                </p>

                {/* Price */}
                <div className="flex items-end gap-1 mb-6">
                  <span
                    className={`font-cinzel font-black text-5xl ${
                      plan.popular ? "text-black" : "text-gold-400"
                    }`}
                  >
                    {plan.price}K
                  </span>
                  <span
                    className={`text-sm font-raleway pb-2 ${
                      plan.popular ? "text-black/70" : "text-gray-500"
                    }`}
                  >
                    /bulan
                  </span>
                </div>

                {/* Feature list */}
                <div className="space-y-3 mb-8">
                  {plan.features.map((f) => (
                    <div key={f} className="flex items-center gap-3">
                      <CheckIcon color={plan.popular ? "#000" : "#EAB308"} />
                      <span
                        className={`text-sm font-raleway ${
                          plan.popular ? "text-black" : "text-gray-300"
                        }`}
                      >
                        {f}
                      </span>
                    </div>
                  ))}
                  {plan.notIncluded.map((f) => (
                    <div key={f} className="flex items-center gap-3 opacity-40">
                      <XIcon />
                      <span className="text-sm font-raleway text-gray-500">{f}</span>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center justify-center gap-2 w-full py-3.5 rounded-2xl font-cinzel font-bold text-sm tracking-wider transition-all duration-300 ${
                    plan.popular
                      ? "bg-black text-gold-400 hover:bg-gray-900"
                      : "bg-gold-500/10 border border-gold-500/30 text-gold-400 hover:bg-gold-500/20"
                  }`}
                >
                  {plan.cta}
                </a>
              </div>
            );
          })}
        </div>

        {/* Footnote */}
        <p className="text-center text-gray-600 text-sm font-raleway mt-8 reveal">
          * Harga belum termasuk PPN. Hubungi kami untuk paket keluarga dan
          diskon khusus pelajar.
        </p>
      </div>
    </section>
  );
}
