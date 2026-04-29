// ─────────────────────────────────────────
//  KONFIGURASI KONTAK — GANTI SESUAI DATA
// ─────────────────────────────────────────
export const WA_NUMBER  = "6281234567890"; // Format: 62 + nomor tanpa 0 awal
export const WA_DEFAULT = "Halo Keluarga Panahan, saya ingin mengetahui lebih lanjut tentang program latihan panahan. 🎯";
export const EMAIL      = "info@keluargapanahan.id";
export const INSTAGRAM  = "@keluargapanahan";
export const IG_URL     = "https://instagram.com/keluargapanahan";
export const YOUTUBE    = "https://youtube.com/@keluargapanahan";

// ─────────────────────────────────────────
//  DATA LAYANAN
// ─────────────────────────────────────────
export const SERVICES = [
  {
    id: "latihan-reguler",
    icon: "bow",
    title: "Latihan Reguler",
    desc: "Program latihan mingguan terstruktur untuk semua level. Dibimbing pelatih berpengalaman dengan metode modern dan terukur.",
    badge: "Populer",
  },
  {
    id: "kelas-pemula",
    icon: "target",
    title: "Kelas Pemula",
    desc: "Mulai dari nol? Tidak masalah! Program khusus pemula dirancang agar cepat menguasai teknik dasar panahan dengan benar.",
    badge: null,
  },
  {
    id: "kompetisi",
    icon: "trophy",
    title: "Pelatihan Kompetisi",
    desc: "Persiapkan diri untuk kejuaraan nasional. Program intensif fokus pada teknik, mental, dan strategi bertanding.",
    badge: "Elite",
  },
  {
    id: "keluarga",
    icon: "users",
    title: "Kelas Keluarga",
    desc: "Aktivitas seru untuk seluruh keluarga! Paket khusus anak dan orang tua bisa berlatih bersama di hari yang sama.",
    badge: null,
  },
  {
    id: "private",
    icon: "shield",
    title: "Private Coaching",
    desc: "Sesi 1-on-1 eksklusif bersama pelatih senior. Fokus penuh pada kelemahan spesifik dan target personal Anda.",
    badge: null,
  },
  {
    id: "try",
    icon: "target",
    title: "Try Archery",
    desc: "Coba panahan tanpa komitmen! Sesi percobaan 2 jam lengkap dengan peralatan dan instruktur pendamping.",
    badge: "Baru",
  },
];

// ─────────────────────────────────────────
//  DATA KEUNGGULAN
// ─────────────────────────────────────────
export const FEATURES = [
  {
    num: "01",
    title: "Pelatih Bersertifikat",
    desc: "Semua pelatih memiliki sertifikat resmi dari PERPANI dan pengalaman kejuaraan nasional.",
  },
  {
    num: "02",
    title: "Peralatan Lengkap",
    desc: "Tersedia recurve, compound, dan traditional bow — plus perlengkapan safety standar internasional.",
  },
  {
    num: "03",
    title: "Jadwal Fleksibel",
    desc: "Sesi latihan tersedia pagi, siang, dan sore. Weekday maupun weekend sesuai kesibukan Anda.",
  },
  {
    num: "04",
    title: "Komunitas Solid",
    desc: "Bergabung dengan ratusan archer aktif yang saling mendukung. Event bulanan & turnamen internal rutin.",
  },
];

// ─────────────────────────────────────────
//  DATA HARGA
// ─────────────────────────────────────────
export const PLANS = [
  {
    name: "Starter",
    price: "299",
    desc: "Untuk pemula yang ingin mencoba panahan",
    features: ["4x Sesi Latihan/Bulan", "Peralatan Tersedia", "Instruktur Pendamping", "Akses Komunitas"],
    notIncluded: ["Kelas Kompetisi", "Private Coaching"],
    popular: false,
    cta: "Mulai Sekarang",
  },
  {
    name: "Reguler",
    price: "599",
    desc: "Program terlengkap untuk archer aktif",
    features: ["8x Sesi Latihan/Bulan", "Peralatan Tersedia", "Pilih Busur Sendiri", "Akses Komunitas", "Kelas Kompetisi", "Event Bulanan"],
    notIncluded: ["Private Coaching"],
    popular: true,
    cta: "Pilih Reguler",
  },
  {
    name: "Elite",
    price: "999",
    desc: "Untuk atlet yang serius mengincar podium",
    features: ["Latihan Tak Terbatas", "Peralatan Premium", "2x Private Coaching", "Akses Komunitas", "Persiapan Kompetisi", "Video Analisis Teknik"],
    notIncluded: [],
    popular: false,
    cta: "Bergabung Elite",
  },
];

// ─────────────────────────────────────────
//  DATA TESTIMONI
// ─────────────────────────────────────────
export const TESTIMONIALS = [
  {
    name: "Rendi Pratama",
    role: "Atlet Pemula → Juara Regional",
    rating: 5,
    text: "Saya mulai dari nol dan dalam 8 bulan berhasil juara 1 di kompetisi regional. Pelatihnya sabar dan metodenya terstruktur banget. Keluarga Panahan beneran seperti keluarga!",
  },
  {
    name: "Siti Rahayu",
    role: "Member 2 Tahun",
    rating: 5,
    text: "Awalnya iseng coba-coba, eh malah ketagihan. Komunitas di sini seru, semua saling support. Jadwal fleksibel banget cocok buat saya yang kerja kantoran.",
  },
  {
    name: "Dimas Kurniawan",
    role: "Orang Tua Member Junior",
    rating: 5,
    text: "Anak saya (10 tahun) sangat menikmati kelas junior. Fokusnya meningkat dan dia jadi lebih disiplin. Terima kasih Keluarga Panahan sudah membentuk karakter anak saya.",
  },
  {
    name: "Farah Aulia",
    role: "Atlet Kompetisi Nasional",
    rating: 5,
    text: "Program elite-nya luar biasa! Video analisis teknik sangat membantu. Coach selalu tahu persis apa yang perlu diperbaiki dari teknik saya.",
  },
  {
    name: "Budi Santoso",
    role: "Member Senior 3 Tahun",
    rating: 5,
    text: "Fasilitas lengkap, tempat bersih, dan administrasinya rapi. Sudah 3 tahun di sini dan tidak ada niatan pindah ke club lain. Highly recommended!",
  },
];

// ─────────────────────────────────────────
//  DATA JAM OPERASIONAL
// ─────────────────────────────────────────
export const HOURS = [
  { hari: "Senin – Jumat", jam: "07:00 – 20:00" },
  { hari: "Sabtu",         jam: "06:00 – 19:00" },
  { hari: "Minggu",        jam: "07:00 – 17:00" },
];

// ─────────────────────────────────────────
//  NAV LINKS
// ─────────────────────────────────────────
export const NAV_LINKS = [
  { label: "Beranda",    href: "#hero" },
  { label: "Layanan",   href: "#layanan" },
  { label: "Keunggulan",href: "#keunggulan" },
  { label: "Harga",     href: "#harga" },
  { label: "Testimoni", href: "#testimoni" },
  { label: "Kontak",    href: "#kontak" },
];

// ─────────────────────────────────────────
//  DATA PELATIH
//  Letakkan foto di /public/coaches/nama.jpg
// ─────────────────────────────────────────
export const COACHES = [
  {
    id: "hadi",
    name: "Hadi Sugiyono",
    nickname: "Hadi",
    role: "Head Coach",
    photo: "/coaches/hadi.jpg",
    speciality: "Recurve & Compound",
    experience: 15,
    bio: "Kepala pelatih dan motor utama Keluarga Panahan. Coach Hadi membangun club ini dari nol bersama keluarganya dengan dedikasi penuh. Pengalaman panjang di dunia panahan menjadikannya mentor yang disegani dan dipercaya oleh seluruh member.",
    certifications: [
      { name: "Lisensi Pelatih Nasional PERPANI", year: "2012", level: "Level III" },
      { name: "World Archery Coaching Certificate", year: "2015", level: "Level II" },
      { name: "Sport Psychology – UI", year: "2018", level: "Certified" },
      { name: "Strength & Conditioning NSCA", year: "2020", level: "Certified" },
    ],
    achievements: [
      { icon: "🏹", text: "Pendiri & Head Coach Keluarga Panahan" },
      { icon: "🏆", text: "Berpengalaman 15+ tahun di dunia panahan" },
      { icon: "🎯", text: "Melatih puluhan atlet berprestasi" },
      { icon: "👨‍👩‍👧‍👦", text: "Membangun club berbasis kekeluargaan" },
    ],
    schedule: "Senin, Rabu, Jumat — 07:00 & 16:00",
  },
  {
    id: "nida",
    name: "Nida Showatul Islam",
    nickname: "Nida",
    role: "Coach",
    photo: "/coaches/nida.jpg",
    speciality: "Recurve & Teknik Dasar",
    experience: 10,
    bio: "Coach Nida dikenal dengan pendekatannya yang sabar, metodis, dan penuh perhatian. Ia sangat handal dalam membangun fondasi teknik yang kuat pada member baru, sekaligus mengembangkan potensi atlet yang lebih senior.",
    certifications: [
      { name: "Lisensi Pelatih Nasional PERPANI", year: "2016", level: "Level II" },
      { name: "World Archery Coach", year: "2019", level: "Level I" },
      { name: "Coaching Methodology – KONI", year: "2021", level: "Certified" },
    ],
    achievements: [
      { icon: "🥇", text: "Spesialis pengembangan teknik dasar" },
      { icon: "🌟", text: "Pelatih favorit member junior" },
      { icon: "🎯", text: "Melatih 30+ member aktif" },
      { icon: "📚", text: "Ahli analisis teknik & form correction" },
    ],
    schedule: "Selasa, Kamis — 15:00 & 17:00 | Sabtu — 07:00",
  },
  {
    id: "huda",
    name: "Huda Azmi Azizah",
    nickname: "Huda",
    role: "Coach",
    photo: "/coaches/huda.jpg",
    speciality: "Recurve & Mental Training",
    experience: 8,
    bio: "Coach Huda menggabungkan keahlian teknis panahan dengan pemahaman mendalam tentang mental training. Ia membantu setiap archer tidak hanya menguasai teknik, tetapi juga membangun kepercayaan diri dan fokus yang dibutuhkan dalam kompetisi.",
    certifications: [
      { name: "Lisensi Pelatih PERPANI", year: "2018", level: "Level II" },
      { name: "Sport Mental Coaching", year: "2020", level: "Certified" },
      { name: "World Archery Coach", year: "2022", level: "Level I" },
    ],
    achievements: [
      { icon: "🧠", text: "Spesialis mental training & fokus" },
      { icon: "🎯", text: "Ahli teknik aiming & consistency" },
      { icon: "🏅", text: "Membantu atlet tampil optimal di kompetisi" },
      { icon: "💪", text: "Physical & mental conditioning trainer" },
    ],
    schedule: "Senin, Rabu — 16:00 | Sabtu & Minggu — 08:00",
  },
  {
    id: "ammar",
    name: "Ammar Ashim",
    nickname: "Ammar",
    role: "Asisten Coach",
    photo: "/coaches/ammar.jpg",
    speciality: "Try Archery & Pemula",
    experience: 3,
    bio: "Ammar adalah anggota termuda keluarga yang kini turut aktif sebagai asisten coach. Dengan energi yang tinggi dan pendekatan yang fun, ia sangat efektif dalam membimbing peserta Try Archery dan member pemula. Selain melatih, Ammar juga mengelola operasional digital club.",
    certifications: [
      { name: "Lisensi Pelatih PERPANI", year: "2023", level: "Level I" },
      { name: "Try Archery Instructor", year: "2022", level: "Certified" },
    ],
    achievements: [
      { icon: "🏹", text: "Instruktur Try Archery terfavorit" },
      { icon: "💻", text: "Pengelola digital & website club" },
      { icon: "🌱", text: "Spesialis onboarding member baru" },
      { icon: "⭐", text: "Semangat muda & pendekatan yang fun" },
    ],
    schedule: "Sabtu & Minggu — 09:00 | Sesi Try Archery On-Request",
  },
];

// ─────────────────────────────────────────
//  DATA FAQ
// ─────────────────────────────────────────
export const FAQS = [
  {
    q: "Apakah saya perlu pengalaman sebelumnya untuk bergabung?",
    a: "Sama sekali tidak! Kami menerima member dari semua level. Program Kelas Pemula kami dirancang khusus untuk yang benar-benar baru mulai.",
  },
  {
    q: "Berapa usia minimum untuk bergabung?",
    a: "Kami menerima member mulai usia 6 tahun. Untuk anak di bawah 12 tahun, orang tua disarankan mendampingi saat latihan.",
  },
  {
    q: "Apakah saya harus membawa peralatan sendiri?",
    a: "Tidak perlu! Semua peralatan tersedia di club. Jika sudah serius, kami bisa membantu memilih peralatan yang tepat sesuai kebutuhan dan budget.",
  },
  {
    q: "Bagaimana cara daftar?",
    a: "Cukup hubungi kami via WhatsApp atau isi formulir kontak di website. Tim kami akan membantu proses pendaftaran dan menjawab semua pertanyaan Anda.",
  },
  {
    q: "Apakah ada uang pendaftaran?",
    a: "Ada biaya pendaftaran awal yang mencakup assessment level dan sesi orientasi perdana. Hubungi kami untuk info terkini.",
  },
  {
    q: "Bisakah saya coba dulu sebelum berlangganan?",
    a: "Tentu! Kami memiliki paket Try Archery — sesi percobaan 2 jam tanpa komitmen. Cocok untuk yang ingin merasakan sensasi memanah lebih dulu.",
  },
];
