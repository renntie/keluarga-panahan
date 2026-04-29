import { useEffect } from "react";
import ModalTentangKami from "./ModalTentangKami";
import ModalPelatih    from "./ModalPelatih";
import ModalGaleri     from "./ModalGaleri";
import ModalEvent      from "./ModalEvent";
import ModalBlog       from "./ModalBlog";
import ModalFAQ        from "./ModalFAQ";

const MODAL_MAP = {
  "Tentang Kami": ModalTentangKami,
  "Pelatih":      ModalPelatih,
  "Galeri":       ModalGaleri,
  "Event":        ModalEvent,
  "Blog":         ModalBlog,
  "FAQ":          ModalFAQ,
};

export default function InfoModal({ page, onClose }) {
  /* Close on Escape */
  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const ContentComponent = MODAL_MAP[page];
  if (!ContentComponent) return null;

  return (
    /* Backdrop */
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
      style={{ background: "rgba(0,0,0,0.80)", backdropFilter: "blur(8px)" }}
      onClick={onClose}
    >
      {/* Modal panel — tinggi mengikuti konten, max 90vh, dan BISA SCROLL */}
      <div
        className="relative w-full max-w-lg rounded-2xl flex flex-col"
        style={{
          background: "#0d0d0a",
          border: "1px solid rgba(234,179,8,0.15)",
          boxShadow: "0 0 60px rgba(234,179,8,0.08), 0 32px 80px rgba(0,0,0,0.8)",
          maxHeight: "90vh",
          /* Kunci: modal itu sendiri scroll, bukan konten di dalamnya */
          overflowY: "auto",
          overflowX: "hidden",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Gold top accent line — sticky agar selalu terlihat */}
        <div
          className="h-0.5 w-full bg-gradient-to-r from-transparent via-gold-500 to-transparent flex-shrink-0 sticky top-0 z-10"
        />

        {/* Content — tidak perlu overflow sendiri, biarkan parent yang scroll */}
        <ContentComponent onClose={onClose} />
      </div>
    </div>
  );
}
