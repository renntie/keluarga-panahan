import { useState, useEffect } from "react";
import Logo from "./Logo";
import { MenuIcon, CloseIcon } from "./Icons";
import { NAV_LINKS, WA_NUMBER, WA_DEFAULT } from "../utils/constants";

export default function Navbar() {
  const [scrolled,  setScrolled]  = useState(false);
  const [menuOpen,  setMenuOpen]  = useState(false);

  /* Deteksi scroll */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Lock body scroll saat menu mobile terbuka */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const waHref = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(WA_DEFAULT)}`;

  return (
    <>
      {/* ── Desktop / Main Navbar ── */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "nav-glass py-3" : "py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a href="#hero" aria-label="Ke Beranda">
            <Logo />
          </a>

          {/* Desktop Links */}
          <ul className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="relative text-sm font-raleway text-gray-300 hover:text-gold-400 transition-colors duration-300 tracking-wider uppercase group"
                >
                  {link.label}
                  {/* Underline animasi */}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-gold-400 transition-all duration-300 group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>

          {/* CTA Button */}
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:flex items-center gap-2 bg-gold-500 hover:bg-gold-400 text-black font-cinzel font-bold text-sm px-6 py-2.5 rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-gold-500/30 tracking-wider"
          >
            Daftar Sekarang
          </a>

          {/* Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden text-white p-2 hover:text-gold-400 transition-colors"
            aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </nav>

      {/* ── Mobile Overlay ── */}
      {menuOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setMenuOpen(false)}
        />
      )}

      {/* ── Mobile Drawer ── */}
      <div
        className={`mobile-menu fixed top-0 right-0 h-full w-72 bg-[#080800] border-l border-gold-800/30 z-50 flex flex-col pt-20 px-8 gap-5 ${
          menuOpen ? "open" : ""
        }`}
      >
        {/* Close button */}
        <button
          onClick={() => setMenuOpen(false)}
          className="absolute top-5 right-5 text-gray-400 hover:text-white transition-colors"
          aria-label="Tutup menu"
        >
          <CloseIcon />
        </button>

        {/* Nav links */}
        {NAV_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setMenuOpen(false)}
            className="text-gray-300 hover:text-gold-400 font-cinzel tracking-widest text-sm uppercase border-b border-white/5 pb-5 transition-colors duration-200"
          >
            {link.label}
          </a>
        ))}

        {/* Mobile CTA */}
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setMenuOpen(false)}
          className="mt-4 bg-gold-500 text-black font-cinzel font-bold text-center py-3.5 rounded-full tracking-wider hover:bg-gold-400 transition-colors"
        >
          Daftar Sekarang
        </a>
      </div>
    </>
  );
}
