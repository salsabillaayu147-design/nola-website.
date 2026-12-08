// =====================================================================
// routes.js  -  Daftar halaman website NOLA
//
// Setiap alamat (path) dihubungkan ke komponen halamannya.
// PageRouter.jsx membaca daftar ini untuk menampilkan halaman yang benar.
//
// Cara menambah halaman baru (misalnya Tentang):
//   1. Buat file halamannya, misalnya src/pages/AboutPage.jsx
//   2. Hapus tanda // pada dua baris "AboutPage" di bawah ini.
// =====================================================================
import App from "./App.jsx";
import FeaturesPage from "./pages/FeaturesPage.jsx";
// import AboutPage from "./pages/AboutPage.jsx";

export const routes = {
  "/": App,
  "/fitur": FeaturesPage,
  // "/tentang": AboutPage,
};

// Alamat yang tidak ada di daftar (misalnya /tentang sebelum halamannya
// dibuat) otomatis ditampilkan sebagai Beranda.
export function resolvePath(rawPath) {
  const clean = rawPath.replace(/\/+$/, "").toLowerCase() || "/";
  return routes[clean] ? clean : "/";
}