import { useState } from "react";
import Navbar        from "./components/Navbar";
import Hero          from "./components/Hero";
import Layanan       from "./components/Layanan";
import Keunggulan    from "./components/Keunggulan";
import Harga         from "./components/Harga";
import Testimoni     from "./components/Testimoni";
import Kontak        from "./components/Kontak";
import Footer        from "./components/Footer";
import WhatsappFloat from "./components/WhatsappFloat";
import InfoModal     from "./components/InfoModal";

/**
 * App — root component.
 * State `modalPage` menyimpan halaman mana yang sedang dibuka di InfoModal.
 * null = tidak ada modal yang terbuka.
 */
export default function App() {
  const [modalPage, setModalPage] = useState(null);

  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Layanan />
        <Keunggulan />
        <Harga />
        <Testimoni />
        <Kontak />
      </main>

      {/* Footer menerima callback untuk membuka modal */}
      <Footer onInfoClick={(page) => setModalPage(page)} />

      <WhatsappFloat />

      {/* Modal — hanya render jika ada page yang dipilih */}
      {modalPage && (
        <InfoModal
          page={modalPage}
          onClose={() => setModalPage(null)}
        />
      )}
    </>
  );
}
