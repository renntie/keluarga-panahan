import Logo from "./Logo";
import { PhoneIcon, InstagramIcon, YoutubeIcon } from "./Icons";
import { IG_URL, YOUTUBE, WA_NUMBER, WA_DEFAULT } from "../utils/constants";

const PROGRAM_LINKS = [
  "Kelas Pemula",
  "Latihan Reguler",
  "Kelas Kompetisi",
  "Kelas Keluarga",
  "Private Coaching",
  "Try Archery",
];

const INFO_LINKS = [
  "Tentang Kami",
  "Pelatih",
  "Galeri",
  "Event",
  "Blog",
  "FAQ",
];

const SOCIAL = [
  { icon: <InstagramIcon />, href: IG_URL,  label: "Instagram" },
  { icon: <PhoneIcon />,     href: `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(WA_DEFAULT)}`, label: "WhatsApp" },
  { icon: <YoutubeIcon />,   href: YOUTUBE, label: "YouTube" },
];

export default function Footer({ onInfoClick }) {
  return (
    <footer className="border-t border-white/5 pt-16 pb-8" style={{ background: "#050500" }}>
      <div className="max-w-7xl mx-auto px-6">

        {/* Top grid */}
        <div className="grid md:grid-cols-4 gap-10 mb-12">

          {/* Brand */}
          <div className="md:col-span-2">
            <Logo />
            <p className="text-gray-600 font-raleway text-sm leading-relaxed mt-4 max-w-xs">
              Komunitas panahan profesional yang berkomitmen melahirkan archer-archer terbaik Indonesia.
            </p>
            <div className="flex gap-3 mt-6">
              {SOCIAL.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
                  className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-500 hover:text-gold-400 hover:border-gold-500/30 transition-all duration-300">
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Program links */}
          <div>
            <h4 className="font-cinzel font-bold text-white mb-5 text-sm tracking-wider">PROGRAM</h4>
            <ul className="space-y-2.5">
              {PROGRAM_LINKS.map((l) => (
                <li key={l}>
                  <a href="#layanan" className="text-gray-600 hover:text-gold-400 text-sm font-raleway transition-colors duration-200">{l}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Info links — semua bisa diklik → buka modal */}
          <div>
            <h4 className="font-cinzel font-bold text-white mb-5 text-sm tracking-wider">INFORMASI</h4>
            <ul className="space-y-2.5">
              {INFO_LINKS.map((l) => (
                <li key={l}>
                  <button
                    onClick={() => onInfoClick?.(l)}
                    className="text-gray-600 hover:text-gold-400 text-sm font-raleway transition-colors duration-200 text-left w-full group flex items-center gap-1.5"
                  >
                    <span>{l}</span>
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"
                      className="opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all duration-200">
                      <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
                    </svg>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-6 space-y-2">
          <div className="flex flex-col md:flex-row items-center justify-between gap-3">
            <p className="text-gray-700 text-xs font-raleway">
              © {new Date().getFullYear()} Keluarga Panahan. Seluruh hak dilindungi.
            </p>
            <div className="flex gap-6">
              {["Kebijakan Privasi", "Syarat & Ketentuan"].map((l) => (
                <button key={l} className="text-gray-700 hover:text-gray-500 text-xs font-raleway transition-colors duration-200">{l}</button>
              ))}
            </div>
          </div>

          {/* Developer credit */}
          <div className="flex justify-center md:justify-start">
            <p className="text-gray-700 text-xs font-raleway flex items-center gap-1.5">
              Developed with
              by{" "}
              <span className="text-gold-600 font-semibold font-cinzel tracking-wide hover:text-gold-400 transition-colors cursor-default">
                Ammar Ashim
              </span>
            </p>
          </div>
        </div>

      </div>
    </footer>
  );
}
