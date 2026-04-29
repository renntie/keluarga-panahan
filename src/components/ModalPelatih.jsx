import { useState } from "react";
import { CloseIcon, StarIcon } from "./Icons";
import { COACHES, WA_NUMBER } from "../utils/constants";

function CoachAvatar({ coach, size = "lg" }) {
  const [err, setErr] = useState(false);
  const dim  = size === "lg" ? "w-28 h-28" : "w-20 h-20";
  const text = size === "lg" ? "text-3xl"  : "text-2xl";

  if (!err) {
    return (
      <img
        src={coach.photo}
        alt={coach.name}
        onError={() => setErr(true)}
        className={`${dim} rounded-2xl object-cover border-2 border-gold-500/30 flex-shrink-0`}
      />
    );
  }
  return (
    <div
      className={`${dim} rounded-2xl flex items-center justify-center font-cinzel font-bold ${text} text-black flex-shrink-0`}
      style={{ background: "linear-gradient(135deg, #EAB308 0%, #ca8a04 100%)" }}
    >
      {coach.name.charAt(0)}
    </div>
  );
}

function LevelBadge({ level }) {
  const color =
    level === "Level III" ? "bg-gold-500/20 text-gold-400 border-gold-500/30"
    : level === "Level II"  ? "bg-blue-900/40 text-blue-300 border-blue-700/30"
    : level === "Level I"   ? "bg-white/10 text-gray-300 border-white/20"
    : "bg-green-900/30 text-green-400 border-green-700/30";
  return (
    <span className={`text-xs font-cinzel font-bold px-2.5 py-0.5 rounded-full border whitespace-nowrap ${color}`}>
      {level}
    </span>
  );
}

function CoachCard({ coach, onClick }) {
  return (
    <button
      onClick={() => onClick(coach)}
      className="w-full text-left group card-glow rounded-2xl border border-white/5 overflow-hidden transition-all duration-300"
      style={{ background: "linear-gradient(135deg, #131100 0%, #0d0d0d 100%)" }}
    >
      <div className="p-5 flex items-center gap-4">
        <div className="relative flex-shrink-0">
          <CoachAvatar coach={coach} size="sm" />
          <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-green-500 border-2 border-[#0d0d0d]" />
        </div>
        <div className="min-w-0">
          <h3 className="font-cinzel font-bold text-white text-base group-hover:text-gold-300 transition-colors truncate">
            {coach.name}
          </h3>
          <p className="text-gold-500 text-xs font-raleway mt-0.5">{coach.role}</p>
          <p className="text-gray-600 text-xs font-raleway mt-1">{coach.speciality}</p>
        </div>
      </div>

      <div className="px-5 pb-5">
        <div className="flex justify-between items-center mb-1.5">
          <span className="text-gray-600 text-xs font-raleway">Pengalaman</span>
          <span className="text-gold-400 text-xs font-cinzel font-bold">{coach.experience} Tahun</span>
        </div>
        <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-gold-700 to-gold-400"
            style={{ width: `${Math.min(coach.experience * 6, 100)}%` }}
          />
        </div>
        <div className="flex items-center justify-between mt-4">
          <span className="text-gray-600 text-xs font-raleway">{coach.certifications.length} Sertifikasi</span>
          <span className="text-gold-500 text-xs font-raleway group-hover:text-gold-300 transition-colors">
            Lihat Detail →
          </span>
        </div>
      </div>
    </button>
  );
}

function CoachDetail({ coach, onBack, onClose }) {
  const waHref = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
    `Halo! Saya ingin sesi bersama Coach ${coach.name.split(" ")[1] || coach.name}. 🎯`
  )}`;

  return (
    <>
      {/* Sticky header */}
      <div className="flex items-center gap-3 px-6 py-4 border-b border-white/5 sticky top-0.5 z-10"
        style={{ background: "#0d0d0a" }}>
        <button onClick={onBack}
          className="text-gray-500 hover:text-gold-400 transition-colors p-1.5 rounded-lg hover:bg-white/5"
          aria-label="Kembali">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>
          </svg>
        </button>
        <span className="text-gray-400 font-raleway text-sm flex-1">Kembali ke Daftar Pelatih</span>
        <button onClick={onClose} className="text-gray-500 hover:text-white transition-colors p-1.5 rounded-lg hover:bg-white/5">
          <CloseIcon size={18} />
        </button>
      </div>

      {/* Scrollable body — semua konten di sini */}
      <div className="p-6 space-y-6">

        {/* Profile header */}
        <div className="rounded-2xl p-5 border border-gold-800/20 relative overflow-hidden"
          style={{ background: "linear-gradient(135deg, #1a1500 0%, #111 100%)" }}>
          <div className="absolute top-0 right-0 w-40 h-40 rounded-full opacity-10 pointer-events-none"
            style={{ background: "radial-gradient(circle, #EAB308 0%, transparent 70%)", transform: "translate(30%,-30%)" }} />
          <div className="flex items-start gap-4 relative z-10">
            <CoachAvatar coach={coach} size="lg" />
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="font-cinzel font-bold text-white text-xl leading-tight">{coach.name}</h2>
                  <p className="text-gold-400 font-raleway text-sm mt-1">{coach.role}</p>
                  <p className="text-gray-500 font-raleway text-xs mt-0.5">{coach.speciality}</p>
                </div>
                <div className="flex-shrink-0 bg-gold-500/10 border border-gold-500/30 rounded-xl px-3 py-2 text-center">
                  <div className="font-cinzel font-bold text-gold-400 text-xl">{coach.experience}</div>
                  <div className="text-gray-500 text-xs font-raleway">Tahun</div>
                </div>
              </div>
              <p className="text-gray-400 font-raleway text-sm leading-relaxed mt-3">{coach.bio}</p>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-white/5 flex items-center gap-2">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#EAB308" strokeWidth="2" strokeLinecap="round">
              <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
            </svg>
            <span className="text-gray-500 font-raleway text-xs">Jadwal: </span>
            <span className="text-gold-400 font-raleway text-xs font-semibold">{coach.schedule}</span>
          </div>
        </div>

        {/* Sertifikasi */}
        <div>
          <h3 className="font-cinzel font-bold text-white text-base mb-3 flex items-center gap-2">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#EAB308" strokeWidth="1.5" strokeLinecap="round">
              <circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/>
            </svg>
            Sertifikasi & Lisensi
          </h3>
          <div className="space-y-2.5">
            {coach.certifications.map((cert, i) => (
              <div key={i} className="flex items-center justify-between gap-3 p-3.5 rounded-xl border border-white/5"
                style={{ background: "rgba(255,255,255,0.02)" }}>
                <div className="flex items-start gap-3 min-w-0">
                  <div className="w-7 h-7 rounded-lg bg-gold-900/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#EAB308" strokeWidth="2" strokeLinecap="round">
                      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
                      <polyline points="14 2 14 8 20 8"/>
                    </svg>
                  </div>
                  <div className="min-w-0">
                    <p className="text-white font-raleway text-sm font-medium leading-snug">{cert.name}</p>
                    <p className="text-gray-500 font-raleway text-xs mt-0.5">Diperoleh {cert.year}</p>
                  </div>
                </div>
                <LevelBadge level={cert.level} />
              </div>
            ))}
          </div>
        </div>

        {/* Prestasi */}
        <div>
          <h3 className="font-cinzel font-bold text-white text-base mb-3 flex items-center gap-2">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#EAB308" strokeWidth="1.5" strokeLinecap="round">
              <polyline points="8 21 12 21 16 21"/><line x1="12" y1="17" x2="12" y2="21"/>
              <path d="M7 4H17l-1 8a4 4 0 01-8 0L7 4z"/>
              <path d="M7 4H4l1 4a3 3 0 003 3"/><path d="M17 4h3l-1 4a3 3 0 01-3 3"/>
            </svg>
            Prestasi & Pencapaian
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {coach.achievements.map((ach, i) => (
              <div key={i} className="flex items-center gap-3 p-3.5 rounded-xl border border-white/5"
                style={{ background: "rgba(255,255,255,0.02)" }}>
                <span className="text-xl flex-shrink-0">{ach.icon}</span>
                <span className="text-gray-300 font-raleway text-sm">{ach.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <a href={waHref} target="_blank" rel="noopener noreferrer"
          className="flex items-center justify-center gap-3 w-full bg-gold-500 hover:bg-gold-400 text-black font-cinzel font-bold py-4 rounded-2xl transition-all duration-300 hover:shadow-lg hover:shadow-gold-500/30 tracking-wider text-sm">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="black">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347"/>
          </svg>
          Hubungi Coach {coach.nickname || coach.name.split(" ")[1]}
        </a>

        {/* Bottom padding agar konten tidak mepet */}
        <div className="h-2" />
      </div>
    </>
  );
}

export default function ModalPelatih({ onClose }) {
  const [selected, setSelected] = useState(null);

  return selected ? (
    <CoachDetail coach={selected} onBack={() => setSelected(null)} onClose={onClose} />
  ) : (
    <>
      {/* Sticky header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-white/5 sticky top-0.5 z-10"
        style={{ background: "#0d0d0a" }}>
        <div>
          <h2 className="font-cinzel font-bold text-white text-xl tracking-wide">Tim Pelatih</h2>
          <p className="text-gray-500 font-raleway text-sm mt-0.5">Pilih pelatih untuk melihat detail</p>
        </div>
        <button onClick={onClose} className="text-gray-500 hover:text-white transition-colors p-2 rounded-xl hover:bg-white/5">
          <CloseIcon size={20} />
        </button>
      </div>

      {/* Coach cards */}
      <div className="p-6 grid gap-4">
        {COACHES.map((coach) => (
          <CoachCard key={coach.id} coach={coach} onClick={setSelected} />
        ))}
        <div className="h-2" />
      </div>
    </>
  );
}
