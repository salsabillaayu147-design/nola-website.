import { ArrowUpRight } from "lucide-react";
import "./Navbar.css";

// Menu Navbar. Setiap menu = satu halaman sendiri.
//  - key    : nama halaman (dipakai untuk menandai menu yang sedang aktif)
//  - path   : alamat halaman (dipakai saat kita sedang di halaman lain)
//  - anchor : tujuan saat menu itu sudah aktif (kembali ke atas halaman)
const menuItems = [
  { key: "home", label: "Beranda", path: "/", anchor: "#home" },
  { key: "features", label: "Fitur", path: "/fitur", anchor: "#fitur-top" },
  { key: "about", label: "Tentang", path: "/tentang", anchor: "#about-top" },
];

// activePage = halaman yang sedang dibuka.
// Setiap halaman memanggil: <Navbar activePage="home" /> (atau "features", "about").
function Navbar({ activePage = "home" }) {
  const current = menuItems.find((item) => item.key === activePage);

  return (
    <nav className="navbar" aria-label="Navigasi utama">
      <a href={current ? current.anchor : "/"} className="navbar-logo">
        NOLA<span>.</span>
      </a>

      <div className="navbar-menu">
        {menuItems.map((item) => (
          <a
            key={item.key}
            href={activePage === item.key ? item.anchor : item.path}
            className={activePage === item.key ? "active" : ""}
            aria-current={activePage === item.key ? "page" : undefined}
          >
            {item.label}
          </a>
        ))}
      </div>

      <a href="#download" className="navbar-button">
        Download Sekarang
        <ArrowUpRight size={18} />
      </a>
    </nav>
  );
}

export default Navbar;