// =====================================================================
// useFeaturesAnimations.js
// Animasi scroll halaman FITUR. Pendekatan dan konfigurasinya sama dengan
// halaman Beranda (useNolaAnimations.js) supaya terasa satu website:
//   - ScrollSmoother smooth 1.1 (hanya desktop)
//   - reveal teks per baris (SplitText) + fade-up lembut
//   - stagger untuk daftar, parallax halus, smartphone masuk dengan scale+slide
//   - saat scroll naik animasi berbalik (toggleActions "reverse")
//   - mobile disederhanakan, prefers-reduced-motion = tanpa animasi
//
// Semua elemen dicari di dalam rootRef (halaman Fitur) sehingga tidak
// memengaruhi halaman Beranda. Semua dibersihkan lewat matchMedia.revert().
// =====================================================================
import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText);

const TA = "play none none reverse";

export default function useFeaturesAnimations(rootRef) {
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const q = (sel) => gsap.utils.toArray(sel, root);
    const one = (sel) => root.querySelector(sel);

    const mm = gsap.matchMedia();

    mm.add(
      {
        desktop:
          "(min-width: 901px) and (hover: hover) and (prefers-reduced-motion: no-preference)",
        mobile:
          "(prefers-reduced-motion: no-preference) and (max-width: 900px), (prefers-reduced-motion: no-preference) and (hover: none)",
      },
      (context) => {
        const { desktop } = context.conditions;
        let smoother = null;
        let removeAnchorListener = null;

        /* ---------------------------------------------------------
           1. SMOOTH SCROLL (desktop) + navigasi anchor
        --------------------------------------------------------- */
        if (desktop) {
          document.documentElement.style.scrollBehavior = "auto";
          smoother = ScrollSmoother.create({
            wrapper: "#smooth-wrapper",
            content: "#smooth-content",
            smooth: 1.1,
            effects: false,
          });

          // Klik link "#bagian" (daftar fitur, footer, tombol Download di Navbar)
          const onClick = (e) => {
            const a = e.target.closest('a[href^="#"]');
            if (!a) return;
            const id = a.getAttribute("href").slice(1);
            const target = id ? document.getElementById(id) : null;
            if (!target) return;
            e.preventDefault();
            smoother.scrollTo(target, true, id === "fitur-top" ? "top top" : "top 85px");
          };
          document.addEventListener("click", onClick);
          removeAnchorListener = () => document.removeEventListener("click", onClick);
        }

        /* ---------------------------------------------------------
           2. HELPER reveal teks per baris
        --------------------------------------------------------- */
        const revealLines = (el, { delay = 0, scroll = true, onAnim } = {}) => {
          SplitText.create(el, {
            type: "lines",
            mask: "lines",
            linesClass: "split-line",
            maskClass: "split-mask",
            autoSplit: true,
            onSplit(self) {
              const anim = gsap.from(self.lines, {
                yPercent: 110,
                duration: 1.1,
                ease: "power4.out",
                stagger: 0.1,
                delay,
                scrollTrigger: scroll ? { trigger: el, start: "top 88%", toggleActions: TA } : undefined,
              });
              onAnim?.(anim);
              return anim;
            },
          });
        };

        // Mask SplitText tidak boleh memotong huruf italic / descender
        const maskStyle = document.createElement("style");
        maskStyle.textContent =
          ".ft-page .split-mask{padding-bottom:.16em;margin-bottom:-.16em;padding-right:.1em;margin-right:-.1em}";
        document.head.appendChild(maskStyle);

        /* ---------------------------------------------------------
           3. HERO (saat halaman dibuka + diputar ulang saat kembali ke atas)
        --------------------------------------------------------- */
        const heroAnims = {};
        const heroLines = q("[data-hero-lines]");
        heroLines.forEach((el, i) =>
          revealLines(el, { delay: 0.2 + i * 0.35, scroll: false, onAnim: (a) => (heroAnims[`l${i}`] = a) })
        );
        heroAnims.crumb = gsap.from(".ft-hero-top", { opacity: 0, y: 18, duration: 0.9, delay: 0.1, ease: "power3.out" });
        heroAnims.fade = gsap.from("[data-hero-fade]", { opacity: 0, y: 16, duration: 0.9, delay: 1.1, ease: "power3.out" });
        heroAnims.circle = gsap.fromTo(
          ".ft-hero-circle",
          { scale: 0.6, opacity: 0 },
          { scale: 1, opacity: 1, duration: 1.7, delay: 0.2, ease: "expo.out" }
        );

        ScrollTrigger.create({
          trigger: ".ft-hero",
          start: "bottom 45%",
          onEnterBack: () => Object.values(heroAnims).forEach((a) => a?.restart()),
        });

        /* ---------------------------------------------------------
           4. TEKS PER BARIS & FADE-UP
        --------------------------------------------------------- */
        q("[data-lines]").forEach((el) => {
          if (desktop) revealLines(el);
          else {
            gsap.from(el, {
              opacity: 0, y: 28, duration: 0.9, ease: "power3.out",
              scrollTrigger: { trigger: el, start: "top 90%", toggleActions: TA },
            });
          }
        });

        const reveals = q("[data-reveal]");
        gsap.set(reveals, { opacity: 0, y: 36 });
        ScrollTrigger.batch(reveals, {
          start: "top 90%",
          onEnter: (els) =>
            gsap.to(els, { opacity: 1, y: 0, duration: 0.9, stagger: 0.12, ease: "power3.out", overwrite: true }),
          onLeaveBack: (els) =>
            gsap.to(els, { opacity: 0, y: 36, duration: 0.5, ease: "power2.in", overwrite: true }),
        });

        /* ---------------------------------------------------------
           5. STAGGER: daftar fitur, level grammar, kosakata, pilihan jawaban,
              rekomendasi, langkah speaking (anak dengan atribut data-item)
        --------------------------------------------------------- */
        q("[data-stagger]").forEach((group) => {
          const items = gsap.utils.toArray("[data-item]", group);
          if (!items.length) return;
          gsap.from(items, {
            opacity: 0,
            y: 28,
            duration: 0.9,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: group,
              start: group.closest(".ft-hero") ? "top 98%" : "top 88%",
              toggleActions: TA,
            },
          });
        });

        // Jawaban terpilih baru "menyala" setelah kartu muncul
        q("[data-pick]").forEach((group) => {
          group.classList.add("is-pending");
          let timer = null;
          ScrollTrigger.create({
            trigger: group,
            start: "top 85%",
            onEnter: () => {
              timer = gsap.delayedCall(1.1, () => group.classList.remove("is-pending"));
            },
            onLeaveBack: () => {
              timer?.kill();
              group.classList.add("is-pending");
            },
          });
        });

        /* ---------------------------------------------------------
           6. SMARTPHONE: masuk dengan fade + slide dari bawah + sedikit scale
        --------------------------------------------------------- */
        q("[data-phone]").forEach((phone) => {
          gsap.from(phone, {
            y: 90, scale: 0.94, opacity: 0, duration: 1.3, ease: "power3.out",
            scrollTrigger: { trigger: phone, start: "top 88%", toggleActions: TA },
          });
        });

        /* ---------------------------------------------------------
           7. DEKORASI: lingkaran masuk lembut + parallax halus
        --------------------------------------------------------- */
        q(".ft-circle:not(.ft-hero-circle)").forEach((circle) => {
          gsap.from(circle, {
            scale: 0.75, opacity: 0, duration: 1.5, ease: "expo.out",
            scrollTrigger: { trigger: circle.parentElement, start: "top 85%", toggleActions: TA },
          });
        });

        q("[data-parallax]").forEach((el) => {
          const amount = parseFloat(el.dataset.parallax) * (desktop ? 1 : 0.4);
          gsap.to(el, {
            yPercent: amount,
            ease: "none",
            scrollTrigger: {
              trigger: el.closest("section") || el,
              start: el.closest(".ft-hero") ? "top top" : "top bottom",
              end: "bottom top",
              scrub: true,
            },
          });
        });

        // Garis lengkung di tepi halaman "tergambar" mengikuti scroll
        gsap.fromTo(
          ".ft-lines",
          { clipPath: "inset(0 0 100% 0)" },
          {
            clipPath: "inset(0 0 0% 0)",
            ease: "none",
            stagger: 0,
            scrollTrigger: { trigger: ".ft-content", start: "top 70%", end: "bottom 70%", scrub: true },
          }
        );

        /* ---------------------------------------------------------
           8. WAVEFORM audio tumbuh bergantian
        --------------------------------------------------------- */
        const bars = q(".ft-wave span");
        if (bars.length) {
          gsap.from(bars, {
            scaleY: 0, duration: 0.6, ease: "power2.out", stagger: 0.016,
            scrollTrigger: { trigger: ".ft-wave", start: "top 90%", toggleActions: TA },
          });
        }

        /* ---------------------------------------------------------
           9. CAMERA TRANSLATOR: kartu scan lalu hasil terjemahan
        --------------------------------------------------------- */
        const camTl = gsap.timeline({
          scrollTrigger: { trigger: ".ft-camera-visual", start: "top 85%", toggleActions: TA },
        });
        camTl
          .from("[data-camera-card]", { y: 70, scale: 0.94, opacity: 0, duration: 1.1, ease: "power3.out" }, 0)
          .from(".ft-scan-frame i", { scale: 0.3, opacity: 0, duration: 0.5, stagger: 0.08, ease: "back.out(2)" }, 0.7)
          .from("[data-camera-result]", { x: 60, opacity: 0, duration: 0.9, ease: "power3.out" }, 0.9);

        /* ---------------------------------------------------------
           10. FOOTER
        --------------------------------------------------------- */
        gsap.from(".ft-footer-logo", {
          yPercent: 40, opacity: 0, duration: 1.3, ease: "power4.out",
          scrollTrigger: { trigger: ".ft-footer", start: "top 92%", toggleActions: TA },
        });
        gsap.from("[data-footer]:not(.ft-footer-brand)", {
          opacity: 0, y: 30, duration: 1, stagger: 0.12, ease: "power3.out",
          scrollTrigger: { trigger: ".ft-footer", start: "top 88%", toggleActions: TA },
        });

        /* ---------------------------------------------------------
           11. Refresh posisi setelah font & gambar selesai dimuat
        --------------------------------------------------------- */
        const refresh = () => ScrollTrigger.refresh();
        window.addEventListener("load", refresh);
        document.fonts?.ready.then(refresh);

        return () => {
          window.removeEventListener("load", refresh);
          removeAnchorListener?.();
          maskStyle.remove();
          document.documentElement.style.scrollBehavior = "";
          smoother?.kill();
        };
      }
    );

    return () => mm.revert();
  }, [rootRef]);
}
