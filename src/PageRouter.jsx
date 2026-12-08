// =====================================================================
// PageRouter.jsx  -  Perpindahan halaman yang halus (tanpa reload)
//
// Urutan saat pengguna klik menu / link halaman:
//   1. Halaman lama memudar + naik sedikit (CSS transition, EXIT_MS).
//      Animasi opacity/transform dijalankan compositor browser, jadi tetap
//      halus walau thread utama sedang sibuk.
//   2. Saat fade-out masih berjalan, halaman lama DILEPAS (semua GSAP,
//      ScrollTrigger, ScrollSmoother miliknya dibersihkan oleh hook-nya),
//      scroll direset ke atas, lalu halaman baru dipasang.
//      Pekerjaan berat ini dijadwalkan agar selesai tepat ketika fade-out
//      habis, sehingga layar tidak kosong.
//   3. Halaman baru masuk dengan fade + slide kecil (ENTER_MS), dimulai di
//      frame pertama halaman baru muncul.
//
// Navbar tidak ikut memudar. Link "#bagian" di dalam satu halaman tetap
// ditangani oleh hook animasi halaman itu sendiri.
// Total transisi: sekitar EXIT_MS + ENTER_MS (±460ms).
// =====================================================================
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { resolvePath, routes } from "./routes.js";
import "./pageTransition.css";

const EXIT_MS = 160; //     halaman lama memudar (minimum)
const EXIT_MAX_MS = 240; //  fade-out boleh memanjang sampai sebatas ini di perangkat yang lambat
const ENTER_MS = 280; //     halaman baru masuk
const DEFAULT_SWAP_COST = 150; // perkiraan awal lama memasang halaman (ms), lalu diukur sendiri
const ENTER_EASE = "cubic-bezier(0.22, 0.61, 0.36, 1)";

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function PageRouter() {
  // path = halaman yang sedang tampil (null sebentar saat pergantian halaman)
  const [path, setPath] = useState(() => resolvePath(window.location.pathname));
  const shellRef = useRef(null);

  useEffect(() => {
    // Scroll tidak boleh dipulihkan browser, kita reset sendiri ke atas.
    if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";

    let shown = resolvePath(window.location.pathname); // halaman yang benar-benar tampil
    let timers = [];
    let token = 0; //                                       penanda navigasi terbaru
    const swapCost = {}; //                                 lama memasang tiap halaman (ms)

    // Phase disimpan di atribut data-phase (bukan state React) supaya halaman
    // tidak ikut dirender ulang setiap fase berganti.
    const setPhase = (phase) => {
      if (shellRef.current) shellRef.current.dataset.phase = phase;
    };
    const later = (ms, fn) => timers.push(window.setTimeout(fn, ms));
    const clearTimers = () => {
      timers.forEach(clearTimeout);
      timers = [];
    };
    const scrollToTop = () => window.scrollTo({ top: 0, left: 0, behavior: "instant" });

    // Animasi masuk halaman baru (semua isi halaman kecuali Navbar)
    const playEnter = (myToken) => {
      const shell = shellRef.current;
      if (!shell || prefersReducedMotion()) return;
      const targets = [...shell.children].filter((el) => !el.classList.contains("navbar"));
      const anims = targets
        .filter((el) => typeof el.animate === "function")
        .map((el) =>
          el.animate(
            [
              { opacity: 0, transform: "translate3d(0, 16px, 0)" },
              { opacity: 1, transform: "translate3d(0, 0, 0)" },
            ],
            { duration: ENTER_MS, easing: ENTER_EASE, fill: "backwards" }
          )
        );
      // Setelah selesai bergeser, posisi ScrollTrigger dihitung ulang
      const done = () => {
        if (token === myToken) ScrollTrigger.refresh();
      };
      if (anims.length) Promise.allSettled(anims.map((a) => a.finished)).then(done);
      else later(ENTER_MS, done);
    };

    // Ganti halaman: lepas yang lama -> reset scroll -> pasang yang baru
    const swap = (next, myToken) => {
      const t0 = performance.now();
      flushSync(() => setPath(null)); //  1) halaman lama dilepas, animasinya dibersihkan
      scrollToTop(); //                   2) kembali ke paling atas
      setPhase("idle"); //                3) fase "leaving" selesai, halaman baru tampil normal
      flushSync(() => setPath(next)); //  4) halaman baru dipasang
      shown = next;
      playEnter(myToken); //              5) masuk dengan fade + slide (mulai di frame yang sama)
      swapCost[next] = performance.now() - t0;
    };

    const go = (rawPath, { push = true } = {}) => {
      const next = resolvePath(rawPath);
      token += 1;
      const myToken = token;
      clearTimers();

      if (next === shown) {
        // Halaman yang sama: cukup kembali ke atas
        setPhase("idle");
        scrollToTop();
        if (push && window.location.pathname !== next) window.history.replaceState({}, "", next);
        return;
      }

      if (push) window.history.pushState({}, "", next);

      if (prefersReducedMotion()) {
        swap(next, myToken);
        return;
      }

      // Lama memasang halaman baru diukur dari perpindahan sebelumnya. Fade-out
      // dibuat sepanjang kerja itu (min EXIT_MS), dan pemasangan dimulai lebih awal
      // supaya selesai tepat saat fade-out habis -> tidak ada jeda layar kosong.
      const cost = swapCost[next] ?? DEFAULT_SWAP_COST;
      const fade = Math.min(EXIT_MAX_MS, Math.max(EXIT_MS, cost + 40));
      shellRef.current?.style.setProperty("--pt-exit", `${fade}ms`);
      setPhase("leaving");
      later(Math.max(40, fade - cost), () => swap(next, myToken));
    };

    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = e.target.closest ? e.target.closest("a[href]") : null;
      if (!link) return;
      if (link.target && link.target !== "_self") return;
      if (link.hasAttribute("download")) return;

      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin) return; //   link ke situs lain
      if (/\.[a-z0-9]+$/i.test(url.pathname)) return; //     link ke file
      if (url.pathname === window.location.pathname && url.hash) return; // "#bagian" di halaman ini

      e.preventDefault();
      go(url.pathname);
    };

    const onPopState = () => go(window.location.pathname, { push: false });

    // Pastikan alamat di address bar rapi (mis. /tentang -> / jika halamannya belum ada)
    const initial = resolvePath(window.location.pathname);
    if (window.location.pathname.replace(/\/+$/, "") !== initial.replace(/\/+$/, "")) {
      window.history.replaceState({}, "", initial);
    }

    document.addEventListener("click", onClick);
    window.addEventListener("popstate", onPopState);

    return () => {
      clearTimers();
      document.removeEventListener("click", onClick);
      window.removeEventListener("popstate", onPopState);
    };
  }, []);

  const Page = path ? routes[path] : null;

  return (
    <div className="page-shell" data-phase="idle" ref={shellRef}>
      {Page ? <Page /> : null}
    </div>
  );
}

export default PageRouter;