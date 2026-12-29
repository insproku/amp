/**
 * KONFIGURASI UTAMA — PT. ALUSINDO MITRA PROPERTI (Villa Developer)
 * -------------------------------------------------------------------
 * Ubah data perusahaan, daftar proyek villa, nomor WhatsApp, harga,
 * dan status kavling langsung dari file ini tanpa menyentuh HTML utama.
 */
window.AMP_CONFIG = {
  companyName: "PT. ALUSINDO MITRA PROPERTI",
  brandShort: "Alusindo Mitra Properti",
  roleLabel: "Villa Developer",
  tagline: "Curated Private Villa Living",
  officeAddress: "Jl. Pahlawan No. 9, Bawalipu, Kec. Wotu, Kabupaten Luwu Timur, Sulawesi Selatan 92971",
  whatsappDisplay: "0822 2550 7787",
  whatsappNumber: "6282225507787", // Format internasional tanpa +, spasi, atau strip
  googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=PT.+Alusindo+Mitra+Properti+Indonesia",
  showIndicativePrices: false, // Ubah ke `true` setelah harga resmi dari pimpinan disetujui
  defaultKprPrice: 750000000,

  /**
   * Koleksi Proyek Villa PT. Alusindo Mitra Properti
   * Tambah proyek villa baru cukup dengan menambahkan objek di array ini.
   */
  villaProjects: [
    {
      id: "serenity-sukabumi",
      name: "Serenity",
      location: "Sukabumi",
      region: "Sukabumi, Jawa Barat",
      filterKey: "sukabumi",
      status: "Featured Project",
      statusType: "available",
      image: "assets/villa-serenity-sukabumi.webp",
      summary: "Kawasan private villa bernuansa pegunungan hijau yang sejuk dengan konsep modern tropis, bukaan kaca penuh, dan infinity plunge pool menghadap lembah.",
      highlights: ["Modern Tropis", "View Pegunungan", "Private Pool", "One Gate System"]
    },
    {
      id: "sila-house-cilegon",
      name: "Sila House",
      location: "Cilegon",
      region: "Cilegon, Banten",
      filterKey: "cilegon",
      status: "Featured Project",
      statusType: "available",
      image: "assets/villa-sila-house-cilegon.webp",
      summary: "Koleksi villa kontemporer minimalis berpadu material beton ekspos, kisi kayu jati hangat, private innercourt garden, dan kolam reflektif privat.",
      highlights: ["Kontemporer Tropis", "Innercourt Privat", "Smart Door Lock", "Akses Strategis"]
    },
    {
      id: "next-villa",
      name: "Next Villa Collection",
      location: "Coming Soon",
      region: "Destinasi Baru Indonesia",
      filterKey: "upcoming",
      status: "Segera Hadir",
      statusType: "upcoming",
      image: "assets/developer-house.webp",
      summary: "PT. Alusindo Mitra Properti terus mengembangkan proyek villa eksklusif di berbagai lokasi potensial. Daftar priority list untuk mendapatkan penawaran perdana.",
      highlights: ["Early Bird Access", "Limited Edition", "High Yield Potential", "Lokasi Pilihan"]
    }
  ],

  // Harga referensi per blok untuk masterplan konsep (Type 115 & Ruko)
  blockMeta: {
    A: { label: "Blok A · Type 115", type: "Type 115 (2 Lantai)", spec: "4 KT · 3 KM · 2 Carport", indicativePrice: 750000000 },
    B: { label: "Blok B · Type 115", type: "Type 115 (2 Lantai)", spec: "4 KT · 3 KM · 2 Carport", indicativePrice: 750000000 },
    C: { label: "Blok C · Kavling Kompak", type: "Unit Villa / Hunian Blok C", spec: "Konfirmasi denah & tipe ke marketing", indicativePrice: 550000000 },
    R: { label: "Ruko Poros", type: "Ruko Komersial Depan", spec: "Akses langsung jalan poros utama", indicativePrice: 950000000 }
  },

  /**
   * Status awal simulasi masterplan (33 unit + 5 ruko):
   *   "available" = Tersedia | "booked" = Booking | "sold" = Terjual
   */
  unitOverrides: {
    "A-01": { status: "sold" },
    "A-02": { status: "booked" },
    "A-05": { status: "sold" },
    "A-09": { status: "booked" },
    "B-01": { status: "booked" },
    "B-04": { status: "sold" },
    "B-13": { area: 89, note: "Kavling sudut/ujung timur" },
    "C-01": { area: 87, status: "booked", note: "Kavling sudut Blok C" },
    "C-03": { status: "sold" },
    "RUKO-1": { status: "booked" },
    "RUKO-5": { status: "sold" }
  }
};
