import { useState } from "react";
import { CloseIcon } from "./Icons";
import { FAQS, WA_NUMBER, WA_DEFAULT } from "../utils/constants";

function FAQItem({ faq, isOpen, onToggle }) {
  return (
    <div className="border border-white/5 rounded-xl overflow-hidden">
      <button onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 p-5 text-left hover:bg-white/3 transition-colors">
        <span className="font-raleway font-semibold text-white text-sm leading-snug">{faq.q}</span>
        <div className={`flex-shrink-0 w-6 h-6 rounded-full border border-white/10 flex items-center justify-center transition-all duration-300 ${isOpen ? "bg-gold-500 border-gold-500 rotate-45" : ""}`}>
          <svg width="10" height="10" viewBox="0 0 12 12" fill="none" stroke={isOpen ? "black" : "white"} strokeWidth="2" strokeLinecap="round">
            <line x1="6" y1="1" x2="6" y2="11"/><line x1="1" y1="6" x2="11" y2="6"/>
          </svg>
        </div>
      </button>
      {isOpen && (
        <div className="px-5 pb-5 -mt-1">
          <div className="h-px bg-white/5 mb-4" />
          <p className="text-gray-400 font-raleway text-sm leading-relaxed">{faq.a}</p>
        </div>
      )}
    </div>
  );
}

export default function ModalFAQ({ onClose }) {
  const [openIdx, setOpenIdx] = useState(0);
  const waHref = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(WA_DEFAULT)}`;
  return (
    <>
      <div className="flex items-center justify-between px-6 py-4 border-b border-white/5 sticky top-0.5 z-10"
        style={{ background: "#0d0d0a" }}>
        <div>
          <h2 className="font-cinzel font-bold text-white text-xl tracking-wide">FAQ</h2>
          <p className="text-gray-500 font-raleway text-sm mt-0.5">Pertanyaan yang sering ditanyakan</p>
        </div>
        <button onClick={onClose} className="text-gray-500 hover:text-white transition-colors p-2 rounded-xl hover:bg-white/5">
          <CloseIcon size={20} />
        </button>
      </div>
      <div className="p-6 space-y-3">
        {FAQS.map((faq, i) => (
          <FAQItem key={i} faq={faq} isOpen={openIdx === i} onToggle={() => setOpenIdx(openIdx === i ? null : i)} />
        ))}
        <div className="rounded-2xl p-5 border border-gold-800/20 text-center mt-4"
          style={{ background: "linear-gradient(135deg, #1a1500 0%, #111 100%)" }}>
          <p className="text-gray-400 font-raleway text-sm mb-3">Masih punya pertanyaan lain?</p>
          <a href={waHref} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-400 text-black font-cinzel font-bold text-xs px-5 py-2.5 rounded-full transition-all tracking-wider">
            Tanya via WhatsApp
          </a>
        </div>
        <div className="h-2" />
      </div>
    </>
  );
}
