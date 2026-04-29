import { CloseIcon } from "./Icons";

const MILESTONES = [
  { year: "2019", title: "Club Didirikan", desc: "Keluarga Panahan berdiri dengan 4 orang pendiri — satu keluarga yang bersatu dalam kecintaan terhadap panahan." },
  { year: "2020", title: "Mulai Berkembang", desc: "Berkembang pesat, pertama kali mengadakan sesi latihan terbuka untuk umum." },
  { year: "2021", title: "Juara Pertama", desc: "Atlet kami meraih medali pertama di kejuaraan panahan tingkat provinsi." },
  { year: "2022", title: "Ekspansi Fasilitas", desc: "Penambahan lapangan outdoor dan peralatan standar kompetisi." },
  { year: "2023", title: "100+ Member", desc: "Melewati 100 member aktif dengan tim pelatih bersertifikat nasional." },
  { year: "2024", title: "Atlet Nasional", desc: "Atlet kami lolos seleksi tingkat nasional dan mulai mewakili daerah." },
];

const VALUES = [
  { icon: "🎯", title: "Presisi", desc: "Kami percaya setiap detail dalam teknik panahan membentuk archer yang hebat." },
  { icon: "🤝", title: "Kebersamaan", desc: "Bukan sekadar club — kami adalah satu keluarga yang saling mendukung." },
  { icon: "🌱", title: "Pertumbuhan", desc: "Setiap member terus berkembang, dari pemula hingga atlet kompetisi." },
  { icon: "🏆", title: "Prestasi", desc: "Kami mendorong setiap archer untuk mencapai potensi terbaiknya." },
];

export default function ModalTentangKami({ onClose }) {
  return (
    <>
      {/* Sticky header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-white/5 sticky top-0.5 z-10"
        style={{ background: "#0d0d0a" }}>
        <div>
          <h2 className="font-cinzel font-bold text-white text-xl tracking-wide">Tentang Kami</h2>
          <p className="text-gray-500 font-raleway text-sm mt-0.5">Keluarga Panahan — Sejak 2019</p>
        </div>
        <button onClick={onClose} className="text-gray-500 hover:text-white transition-colors p-2 rounded-xl hover:bg-white/5">
          <CloseIcon size={20} />
        </button>
      </div>

      {/* Content */}
      <div className="p-6 space-y-8">

        {/* Vision */}
        <div className="rounded-2xl p-5 border border-gold-800/20 relative overflow-hidden"
          style={{ background: "linear-gradient(135deg, #1a1500 0%, #111 100%)" }}>
          <div className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-10 pointer-events-none"
            style={{ background: "radial-gradient(circle, #EAB308 0%, transparent 70%)", transform: "translate(30%,-30%)" }} />
          <p className="text-gold-400 font-raleway text-xs uppercase tracking-widest mb-3">Visi Kami</p>
          <p className="text-white font-cinzel font-bold text-lg leading-snug">
            "Menjadi club panahan yang melahirkan atlet berprestasi dan menjaga semangat olahraga memanah di Indonesia."
          </p>
        </div>

        {/* Story */}
        <div>
          <h3 className="font-cinzel font-bold text-white text-lg mb-3">Kisah Kami</h3>
          <p className="text-gray-400 font-raleway text-sm leading-relaxed">
            Keluarga Panahan lahir dari satu keluarga yang memiliki kecintaan mendalam terhadap olahraga panahan. Dimulai dari 4 orang — Coach Hadi, Coach Nida, Coach Huda, dan Coach Ammar — kami membangun club ini dari nol dengan semangat kekeluargaan yang kuat.
          </p>
          <p className="text-gray-400 font-raleway text-sm leading-relaxed mt-3">
            Nama "Keluarga" bukan sekadar nama — ini adalah identitas kami. Setiap member diperlakukan seperti anggota keluarga: didukung, dibimbing, dan dirayakan setiap pencapaiannya.
          </p>
        </div>

        {/* Values */}
        <div>
          <h3 className="font-cinzel font-bold text-white text-lg mb-4">Nilai-Nilai Kami</h3>
          <div className="grid grid-cols-2 gap-3">
            {VALUES.map((v) => (
              <div key={v.title} className="p-4 rounded-xl border border-white/5" style={{ background: "rgba(255,255,255,0.02)" }}>
                <span className="text-2xl block mb-2">{v.icon}</span>
                <h4 className="font-cinzel font-bold text-white text-sm mb-1">{v.title}</h4>
                <p className="text-gray-500 font-raleway text-xs leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div>
          <h3 className="font-cinzel font-bold text-white text-lg mb-4">Perjalanan Kami</h3>
          <div className="relative pl-6 space-y-0">
            <div className="absolute left-2 top-2 bottom-2 w-px bg-gradient-to-b from-gold-500 via-gold-700 to-transparent" />
            {MILESTONES.map((m) => (
              <div key={m.year} className="relative pb-5 last:pb-0">
                <div className="absolute -left-4 top-1 w-3 h-3 rounded-full border-2 border-gold-500 bg-[#0d0d0d]" />
                <div className="pl-4">
                  <span className="font-cinzel font-bold text-gold-500 text-xs">{m.year}</span>
                  <h4 className="font-cinzel font-bold text-white text-sm mt-0.5">{m.title}</h4>
                  <p className="text-gray-500 font-raleway text-xs leading-relaxed mt-1">{m.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          {[{ num: "200+", label: "Member Aktif" }, { num: "50+", label: "Medali" }, { num: "5+", label: "Tahun" }].map((s) => (
            <div key={s.label} className="text-center p-4 rounded-xl border border-gold-800/20"
              style={{ background: "linear-gradient(135deg, #1a1500 0%, #111 100%)" }}>
              <div className="font-cinzel font-bold text-2xl text-gold-400">{s.num}</div>
              <div className="text-gray-500 font-raleway text-xs mt-1">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="h-2" />
      </div>
    </>
  );
}
