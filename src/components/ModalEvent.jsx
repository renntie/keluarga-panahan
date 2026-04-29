import { CloseIcon } from "./Icons";
import { WA_NUMBER } from "../utils/constants";

const UPCOMING_EVENTS = [
  { id:1, title:"Turnamen Internal Bulanan", date:"15 Mei 2025", time:"08:00 – 15:00", type:"Kompetisi", desc:"Turnamen rutin bulanan untuk semua member. Kategori recurve dan compound, open untuk semua level.", spots:12, totalSpots:40 },
  { id:2, title:"Workshop Mental Archer", date:"22 Mei 2025", time:"09:00 – 12:00", type:"Workshop", desc:"Workshop bersama sport psychologist tentang mental game dan focus training dalam panahan.", spots:5, totalSpots:20 },
  { id:3, title:"Try Archery Open Day", date:"1 Juni 2025", time:"10:00 – 17:00", type:"Open Day", desc:"Hari terbuka gratis untuk umum! Coba panahan, kenali club, dan daftar dengan diskon 20%.", spots:30, totalSpots:60 },
];

const PAST_EVENTS = [
  { title:"Kejurnas Panahan 2024", result:"🥇 2 Medali Emas, 1 Perak", date:"Oktober 2024" },
  { title:"Turnamen Antar Club Regional", result:"🏆 Juara Umum", date:"Agustus 2024" },
  { title:"Gala Dinner & Award Night", result:"🎉 100+ Hadirin", date:"Desember 2023" },
];

const TYPE_COLOR = {
  Kompetisi:"bg-red-900/30 text-red-400 border-red-700/30",
  Workshop:"bg-blue-900/30 text-blue-400 border-blue-700/30",
  "Open Day":"bg-green-900/30 text-green-400 border-green-700/30",
};

export default function ModalEvent({ onClose }) {
  return (
    <>
      <div className="flex items-center justify-between px-6 py-4 border-b border-white/5 sticky top-0.5 z-10"
        style={{ background: "#0d0d0a" }}>
        <div>
          <h2 className="font-cinzel font-bold text-white text-xl tracking-wide">Event & Kompetisi</h2>
          <p className="text-gray-500 font-raleway text-sm mt-0.5">Jadwal kegiatan Keluarga Panahan</p>
        </div>
        <button onClick={onClose} className="text-gray-500 hover:text-white transition-colors p-2 rounded-xl hover:bg-white/5">
          <CloseIcon size={20} />
        </button>
      </div>

      <div className="p-6 space-y-8">
        {/* Upcoming */}
        <div>
          <h3 className="font-cinzel font-bold text-white text-lg mb-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            Event Mendatang
          </h3>
          <div className="space-y-4">
            {UPCOMING_EVENTS.map((ev) => {
              const fillPct = Math.round(((ev.totalSpots - ev.spots) / ev.totalSpots) * 100);
              const waMsg = encodeURIComponent(`Halo! Saya ingin daftar untuk event "${ev.title}" tanggal ${ev.date}. 🎯`);
              return (
                <div key={ev.id} className="rounded-2xl border border-white/5 overflow-hidden"
                  style={{ background: "linear-gradient(135deg, #131100 0%, #0d0d0d 100%)" }}>
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <h4 className="font-cinzel font-bold text-white">{ev.title}</h4>
                      <span className={`text-xs font-raleway font-bold px-2.5 py-0.5 rounded-full border flex-shrink-0 ${TYPE_COLOR[ev.type]}`}>{ev.type}</span>
                    </div>
                    <p className="text-gray-500 font-raleway text-sm leading-relaxed mb-4">{ev.desc}</p>
                    <div className="flex flex-wrap gap-4 mb-4">
                      <div className="flex items-center gap-1.5 text-gray-400 text-xs font-raleway">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
                        </svg>{ev.date}
                      </div>
                      <div className="flex items-center gap-1.5 text-gray-400 text-xs font-raleway">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                        </svg>{ev.time}
                      </div>
                    </div>
                    <div className="mb-4">
                      <div className="flex justify-between text-xs font-raleway mb-1.5">
                        <span className="text-gray-500">Sisa Tempat</span>
                        <span className={`font-bold ${ev.spots < 10 ? "text-red-400" : "text-gold-400"}`}>{ev.spots} / {ev.totalSpots}</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                        <div className={`h-full rounded-full ${fillPct > 80 ? "bg-red-500" : "bg-gradient-to-r from-gold-700 to-gold-400"}`} style={{ width:`${fillPct}%` }} />
                      </div>
                    </div>
                    <a href={`https://wa.me/${WA_NUMBER}?text=${waMsg}`} target="_blank" rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 w-full bg-gold-500/10 border border-gold-500/30 text-gold-400 hover:bg-gold-500/20 font-cinzel font-bold text-xs py-2.5 rounded-xl transition-all duration-200 tracking-wider">
                      Daftar via WhatsApp
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Past events */}
        <div>
          <h3 className="font-cinzel font-bold text-white text-lg mb-4">Event Sebelumnya</h3>
          <div className="space-y-3">
            {PAST_EVENTS.map((ev) => (
              <div key={ev.title} className="flex items-center justify-between gap-3 p-4 rounded-xl border border-white/5"
                style={{ background: "rgba(255,255,255,0.02)" }}>
                <div>
                  <p className="text-white font-raleway text-sm font-medium">{ev.title}</p>
                  <p className="text-gray-500 font-raleway text-xs mt-0.5">{ev.date}</p>
                </div>
                <span className="text-sm flex-shrink-0">{ev.result}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="h-2" />
      </div>
    </>
  );
}
