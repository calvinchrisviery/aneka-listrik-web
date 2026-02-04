
export const SITE_CONFIG = {
  // 1. BRANDING & LOGO
  brandName: "ANEKA LISTRIK",
  
  // Jika ingin menggunakan gambar logo:
  // Masukkan link URL atau kode Base64 di sini. 
  // Jika dikosongkan (""), website akan otomatis menggunakan logo teks (logoText & logoAccent).
  logoImage: "", 
  
  logoText: "ANEKA",
  logoAccent: "LISTRIK",
  
  // 2. TEMA WARNA (Gunakan class Tailwind)
  colors: {
    primary: "blue-900",
    secondary: "orange-500",
    accent: "yellow-400",
    heroBg: "slate-900",
  },

  // 3. HERO SECTION (BAGIAN ATAS)
  hero: {
    badge: "Supplier Panel Listrik Terpercaya",
    titleMain: "Solusi Kelistrikan Industri",
    titleGradient: "Terpercaya & Lengkap",
    description: "Menyediakan Ohm Saklar, Cam Starter, Isolator, dan berbagai aksesoris panel listrik berkualitas tinggi untuk kebutuhan industri skala besar maupun kecil.",
    imageAbout: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800",
  },

  // 4. KONTAK & MEDIA SOSIAL
  contact: {
    address: "Jakarta, Indonesia (Wilayah Kenari / Glodok)",
    phone: "+62 812-3456-789",
    whatsapp: "https://wa.me/628123456789",
    tokopedia: "https://tokopedia.com/anekalistrik", // Ganti dengan link toko Anda
    shopee: "https://shopee.co.id/anekalistrik",     // Ganti dengan link toko Anda
    email: "halo@anekalistrik.com",
    instagram: "https://instagram.com/anekalistrik",
    facebook: "https://facebook.com/anekalistrik",
  },

  // 5. PENJELASAN TENTANG KAMI
  about: {
    title: "Tentang Aneka Listrik",
    description: "Kami adalah spesialis penyedia komponen panel dan alat listrik industri yang berfokus pada kualitas dan keandalan. Dengan pengalaman bertahun-tahun melayani kebutuhan teknis kelistrikan, kami memahami pentingnya komponen yang aman dan tahan lama.",
    features: [
      "Ready stok berbagai ukuran Ohm Saklar & Cam Starter",
      "Harga kompetitif untuk pembelian retail maupun grosir",
      "Konsultasi gratis untuk kebutuhan spesifikasi produk",
      "Produk telah melewati uji kualitas standar industri"
    ]
  }
};
