import { CloseIcon } from "./Icons";

const ARTICLES = [
  { id:1, title:"5 Teknik Dasar Panahan yang Wajib Dikuasai Pemula", excerpt:"Dari stance, nocking, hingga release — panduan lengkap teknik fundamental untuk archer baru.", category:"Tips & Teknik", date:"10 April 2025", readTime:"5 menit", emoji:"🎯" },
  { id:2, title:"Perbedaan Recurve, Compound, dan Traditional Bow", excerpt:"Bingung memilih jenis busur? Kami jelaskan kelebihan, kekurangan, dan siapa cocok menggunakannya.", category:"Edukasi", date:"2 April 2025", readTime:"7 menit", emoji:"🏹" },
  { id:3, title:"Mental Game: Cara Archer Profesional Menghadapi Tekanan Kompetisi", excerpt:"Psikologi olahraga membantu archer tampil maksimal di bawah tekanan.", category:"Mental & Psikologi", date:"25 Maret 2025", readTime:"8 menit", emoji:"🧠" },
  { id:4, title:"Panduan Merawat Peralatan Panahan Agar Awet dan Presisi", excerpt:"Tips dari pelatih kami agar busur dan anak panah selalu dalam kondisi prima.", category:"Peralatan", date:"18 Maret 2025", readTime:"6 menit", emoji:"🔧" },
  { id:5, title:"Manfaat Panahan untuk Anak: Lebih dari Sekadar Olahraga", excerpt:"Panahan meningkatkan konsentrasi, disiplin, dan kepercayaan diri anak.", category:"Parenting", date:"5 Maret 2025", readTime:"5 menit", emoji:"👶" },
];

const CAT_COLOR = {
  "Tips & Teknik":"bg-gold-900/30 text-gold-400",
  "Edukasi":"bg-blue-900/30 text-blue-400",
  "Mental & Psikologi":"bg-purple-900/30 text-purple-400",
  "Peralatan":"bg-green-900/30 text-green-400",
  "Parenting":"bg-pink-900/30 text-pink-400",
};

export default function ModalBlog({ onClose }) {
  return (
    <>
      <div className="flex items-center justify-between px-6 py-4 border-b border-white/5 sticky top-0.5 z-10"
        style={{ background: "#0d0d0a" }}>
        <div>
          <h2 className="font-cinzel font-bold text-white text-xl tracking-wide">Blog & Artikel</h2>
          <p className="text-gray-500 font-raleway text-sm mt-0.5">Tips, edukasi, dan cerita dari lapangan</p>
        </div>
        <button onClick={onClose} className="text-gray-500 hover:text-white transition-colors p-2 rounded-xl hover:bg-white/5">
          <CloseIcon size={20} />
        </button>
      </div>
      <div className="p-6 space-y-4">
        {ARTICLES.map((art) => (
          <div key={art.id} className="group rounded-2xl border border-white/5 p-5 hover:border-gold-800/30 transition-all duration-300 cursor-pointer"
            style={{ background: "linear-gradient(135deg, #111100 0%, #0d0d0d 100%)" }}>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-gold-900/20 flex items-center justify-center text-2xl flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                {art.emoji}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2 flex-wrap">
                  <span className={`text-xs font-raleway px-2.5 py-0.5 rounded-full ${CAT_COLOR[art.category] ?? "bg-white/10 text-gray-400"}`}>{art.category}</span>
                  <span className="text-gray-600 text-xs font-raleway">{art.readTime} baca</span>
                </div>
                <h3 className="font-cinzel font-bold text-white text-sm leading-snug mb-2 group-hover:text-gold-300 transition-colors">{art.title}</h3>
                <p className="text-gray-500 font-raleway text-xs leading-relaxed">{art.excerpt}</p>
                <div className="flex items-center justify-between mt-3">
                  <span className="text-gray-600 text-xs font-raleway">{art.date}</span>
                  <span className="text-gold-500 text-xs font-raleway group-hover:text-gold-300 transition-colors">Baca selengkapnya →</span>
                </div>
              </div>
            </div>
          </div>
        ))}
        <div className="h-2" />
      </div>
    </>
  );
}
