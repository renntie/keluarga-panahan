import { useState } from "react";
import { useReveal } from "../hooks/useReveal";
import { PhoneIcon, MailIcon, InstagramIcon, CheckIcon, WhatsappIcon } from "./Icons";
import { WA_NUMBER, EMAIL, INSTAGRAM, IG_URL, HOURS } from "../utils/constants";

/* Kontak info items */
const CONTACT_ITEMS = [
  {
    icon: <PhoneIcon />,
    label: "WhatsApp",
    display: "+62 812-3456-7890",  // ← sesuaikan tampilan
    href: `https://wa.me/${WA_NUMBER}`,
  },
  {
    icon: <MailIcon />,
    label: "Email",
    display: EMAIL,
    href: `mailto:${EMAIL}`,
  },
  {
    icon: <InstagramIcon />,
    label: "Instagram",
    display: INSTAGRAM,
    href: IG_URL,
  },
];

const PAKET_OPTIONS = [
  { value: "",            label: "Pilih paket..." },
  { value: "Starter",    label: "Starter – 299K/bln" },
  { value: "Reguler",    label: "Reguler – 599K/bln" },
  { value: "Elite",      label: "Elite – 999K/bln" },
  { value: "Try Archery",label: "Try Archery" },
];

const INPUT_BASE =
  "w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white font-raleway text-sm placeholder-gray-600 transition-all duration-300 input-gold";

export default function Kontak() {
  const ref = useReveal();

  const [form, setForm] = useState({ nama: "", hp: "", paket: "", pesan: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSend = () => {
    const msg =
      `Halo Keluarga Panahan! 🎯\n\n` +
      `Nama  : ${form.nama}\n` +
      `No HP : ${form.hp}\n` +
      `Paket : ${form.paket || "Belum ditentukan"}\n\n` +
      `Pesan :\n${form.pesan}`;

    window.open(
      `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`,
      "_blank"
    );
    setSent(true);
  };

  const isValid = form.nama.trim() && form.hp.trim();

  return (
    <section
      id="kontak"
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
            Hubungi Kami
          </span>
          <h2 className="font-cinzel font-bold text-4xl lg:text-5xl text-white mb-4">
            Siap <span className="text-gold-400">Bergabung?</span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto font-raleway leading-relaxed">
            Isi formulir di bawah dan kami akan segera menghubungi Anda via
            WhatsApp dalam waktu 1×24 jam.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">

          {/* ── Kiri: Info & jam ── */}
          <div className="reveal space-y-6">

            {/* Kontak card */}
            <div
              className="rounded-2xl p-6 border border-white/5"
              style={{ background: "#111100" }}
            >
              <h3 className="font-cinzel font-bold text-white text-xl mb-5">
                Langsung Tanya Kami
              </h3>

              {CONTACT_ITEMS.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl hover:bg-white/5 transition-all group mb-2 last:mb-0"
                >
                  <div className="w-10 h-10 rounded-full bg-gold-900/30 flex items-center justify-center text-gold-500 group-hover:bg-gold-500/20 transition-colors flex-shrink-0">
                    {c.icon}
                  </div>
                  <div>
                    <div className="text-gray-500 text-xs font-raleway">{c.label}</div>
                    <div className="text-white text-sm font-raleway font-medium">{c.display}</div>
                  </div>
                </a>
              ))}
            </div>

            {/* Jam operasional card */}
            <div
              className="rounded-2xl p-6 border border-gold-800/20"
              style={{
                background:
                  "linear-gradient(135deg, #1a1500 0%, #111 100%)",
              }}
            >
              <h4 className="font-cinzel font-bold text-gold-400 mb-4">
                Jam Operasional
              </h4>
              {HOURS.map(({ hari, jam }) => (
                <div
                  key={hari}
                  className="flex justify-between py-2.5 border-b border-white/5 last:border-0"
                >
                  <span className="text-gray-400 font-raleway text-sm">{hari}</span>
                  <span className="text-gold-400 font-raleway text-sm font-semibold">{jam}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ── Kanan: Form ── */}
          <div className="reveal reveal-d2">
            <div
              className="rounded-3xl p-8 border border-white/5"
              style={{ background: "#111100" }}
            >
              {sent ? (
                /* ── Success state ── */
                <div className="text-center py-10">
                  <div className="w-16 h-16 rounded-full bg-gold-500/20 flex items-center justify-center mx-auto mb-4">
                    <CheckIcon size={28} />
                  </div>
                  <h3 className="font-cinzel font-bold text-white text-xl mb-2">
                    Pesan Terkirim!
                  </h3>
                  <p className="text-gray-500 font-raleway text-sm mb-6">
                    Tim kami akan segera menghubungi Anda via WhatsApp.
                  </p>
                  <button
                    onClick={() => { setSent(false); setForm({ nama:"", hp:"", paket:"", pesan:"" }); }}
                    className="text-gold-400 text-sm font-raleway underline hover:text-gold-300 transition-colors"
                  >
                    Kirim pesan lagi
                  </button>
                </div>
              ) : (
                /* ── Form fields ── */
                <div className="space-y-5">

                  {/* Nama */}
                  <div>
                    <label className="text-gray-400 text-xs font-raleway uppercase tracking-wider mb-2 block">
                      Nama Lengkap <span className="text-gold-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="nama"
                      value={form.nama}
                      onChange={handleChange}
                      placeholder="Masukkan nama Anda"
                      className={INPUT_BASE}
                    />
                  </div>

                  {/* HP */}
                  <div>
                    <label className="text-gray-400 text-xs font-raleway uppercase tracking-wider mb-2 block">
                      No. WhatsApp <span className="text-gold-500">*</span>
                    </label>
                    <input
                      type="tel"
                      name="hp"
                      value={form.hp}
                      onChange={handleChange}
                      placeholder="08xx-xxxx-xxxx"
                      className={INPUT_BASE}
                    />
                  </div>

                  {/* Paket */}
                  <div>
                    <label className="text-gray-400 text-xs font-raleway uppercase tracking-wider mb-2 block">
                      Paket yang Diminati
                    </label>
                    <select
                      name="paket"
                      value={form.paket}
                      onChange={handleChange}
                      className={INPUT_BASE}
                      style={{ background: "rgba(255,255,255,0.04)" }}
                    >
                      {PAKET_OPTIONS.map((o) => (
                        <option key={o.value} value={o.value} style={{ background: "#111" }}>
                          {o.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Pesan */}
                  <div>
                    <label className="text-gray-400 text-xs font-raleway uppercase tracking-wider mb-2 block">
                      Pesan / Pertanyaan
                    </label>
                    <textarea
                      name="pesan"
                      value={form.pesan}
                      onChange={handleChange}
                      rows={4}
                      placeholder="Tulis pertanyaan atau pesan Anda..."
                      className={INPUT_BASE + " resize-none"}
                    />
                  </div>

                  {/* Submit */}
                  <button
                    onClick={handleSend}
                    disabled={!isValid}
                    className="w-full flex items-center justify-center gap-3 bg-gold-500 hover:bg-gold-400 disabled:opacity-40 disabled:cursor-not-allowed text-black font-cinzel font-bold py-4 rounded-2xl transition-all duration-300 hover:shadow-lg hover:shadow-gold-500/30 tracking-wider text-sm"
                  >
                    <WhatsappIcon size={20} color="black" />
                    Kirim via WhatsApp
                  </button>

                  <p className="text-gray-600 text-xs font-raleway text-center">
                    * Wajib diisi. Kami menjaga privasi data Anda.
                  </p>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
