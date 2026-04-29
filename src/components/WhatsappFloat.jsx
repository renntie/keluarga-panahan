import { WhatsappIcon } from "./Icons";
import { WA_NUMBER, WA_DEFAULT } from "../utils/constants";

/**
 * WhatsappFloat — tombol WhatsApp mengambang di pojok kanan bawah.
 * Selalu terlihat di semua halaman.
 */
export default function WhatsappFloat() {
  const waHref = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(WA_DEFAULT)}`;

  return (
    <div className="wa-float">
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat via WhatsApp"
      >
        <button
          className="w-[60px] h-[60px] rounded-full border-0 cursor-pointer flex items-center justify-center animate-pulse-green transition-transform duration-200 hover:scale-110"
          style={{
            background: "linear-gradient(135deg, #25D366, #128C7E)",
            boxShadow: "0 4px 24px rgba(37,211,102,0.4)",
          }}
        >
          <WhatsappIcon size={28} color="white" />
        </button>
      </a>
    </div>
  );
}
