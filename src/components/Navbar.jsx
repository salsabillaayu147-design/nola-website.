import { ArrowUpRight } from "lucide-react";
import "./Navbar.css";

// Menu Navbar. Setiap menu = satu halaman sendiri.
//  - key  : nama halaman (dipakai untuk menandai menu yang sedang aktif)
//  - href : alamat halaman
//
// Saat ini baru halaman Beranda yang sudah dibuat.
// Halaman Fitur dan Tentang akan dibuat nanti.
const menuItems = [
  { key: "home", label: "Beranda", href: "#home" },
  { key: "features", label: "Fitur", href: "/fitur" },
  { key: "about", label: "Tentang", href: "/tentang" },
];

// activePage = halaman yang sedang dibuka.
// Setiap halaman memanggil: <Navbar activePage="home" /> (atau "features", "about").
function Navbar({ activePage = "home" }) {
  return (
    <nav className="navbar">
      <a href="#home" className="navbar-logo">
        NOLA<span>.</span>
      </a>

      <div className="navbar-menu">
        {menuItems.map((item) => (
          <a
            key={item.key}
            href={item.href}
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