// =====================================================================
// useAboutAnimations.js
// Animasi scroll halaman TENTANG / ABOUT. Pendekatan dan konfigurasinya sama
// dengan halaman Beranda dan Fitur supaya terasa satu website:
//   - ScrollSmoother smooth 1.1 (hanya desktop)
//   - reveal teks per baris (SplitText) + fade-up lembut
//   - stagger untuk kolom Purpose, langkah Learning Approach, dan visual buku
//   - parallax halus pada lingkaran / dekorasi, maskot Husky melayang pelan
//   - saat scroll naik animasi berbalik (toggleActions "reverse")
//   - mobile disederhanakan, prefers-reduced-motion = tanpa animasi
//
// Semua elemen dicari di dalam rootRef (halaman About) sehingga tidak
// memengaruhi halaman lain. Semua dibersihkan lewat matchMedia.revert().
// =====================================================================
import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText);

const TA = "play none none reverse";

export default function useAboutAnimations(rootRef) {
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

          // Klik link "#bagian" (Our story, footer, tombol Download di Navbar)
          const onClick = (e) => {
            const a = e.target.closest('a[href^="#"]');
            if (!a) return;
            const id = a.getAttribute("href").slice(1);
            const target = id ? document.getElementById(id) : null;
            if (!target) return;
            e.preventDefault();
            smoother.scrollTo(target, true, id === "about-top" ? "top top" : "top 85px");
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
          ".ab-page .split-mask{padding-bottom:.16em;margin-bottom:-.16em;padding-right:.1em;margin-right:-.1em}";
        document.head.appendChild(maskStyle);

        /* ---------------------------------------------------------
           3. HERO (saat halaman dibuka + diputar ulang saat kembali ke atas)
        --------------------------------------------------------- */
        const heroAnims = {};
        q("[data-hero-lines]").forEach((el, i) =>
          revealLines(el, { delay: 0.2 + i * 0.3, scroll: false, onAnim: (a) => (heroAnims[`l${i}`] = a) })
        );
        heroAnims.fade = gsap.from("[data-hero-fade]", { opacity: 0, y: 18, duration: 0.9, delay: 0.1, stagger: 0.9, ease: "power3.out" });
        heroAnims.circle = gsap.fromTo(
          ".ab-hero-circle",
          { scale: 0.6, opacity: 0 },
          { scale: 1, opacity: 1, duration: 1.7, delay: 0.2, ease: "expo.out" }
        );
        heroAnims.husky = gsap.from("[data-hero-husky]", {
          y: 90, scale: 0.85, opacity: 0, duration: 1.3, delay: 0.7, ease: "back.out(1.4)",
        });
        // Husky melayang pelan (di elemen gambar, terpisah dari animasi masuk)
        gsap.to(".ab-hero-husky img", { y: -12, duration: 2.2, ease: "sine.inOut", yoyo: true, repeat: -1 });

        ScrollTrigger.create({
          trigger: ".ab-hero",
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
           5. STAGGER: kolom Purpose dan langkah Learning Approach
        --------------------------------------------------------- */
        q("[data-stagger]").forEach((group) => {
          const items = gsap.utils.toArray("[data-item]", group);
          if (!items.length) return;
          gsap.from(items, {
            opacity: 0, y: 32, duration: 0.9, stagger: 0.14, ease: "power3.out",
            scrollTrigger: { trigger: group, start: "top 88%", toggleActions: TA },
          });
        });

        // Garis penghubung langkah "tergambar" dari kiri ke kanan
        const stepsLine = one(".ab-steps-line");
        if (stepsLine && desktop) {
          gsap.from(stepsLine, {
            scaleX: 0, duration: 1.4, ease: "power2.out",
            scrollTrigger: { trigger: ".ab-steps", start: "top 88%", toggleActions: TA },
          });
        }

        /* ---------------------------------------------------------
           6. VISUAL: buku + mockup tablet, buku Vocabulary, maskot Husky
        --------------------------------------------------------- */
        const storyPieces = q(".ab-story-visual [data-piece]");
        if (storyPieces.length) {
          gsap.from(storyPieces, {
            y: 70, scale: 0.94, opacity: 0, duration: 1.2, stagger: 0.18, ease: "power3.out",
            scrollTrigger: { trigger: ".ab-story-visual", start: "top 78%", toggleActions: TA },
          });
          gsap.from([".ab-story-ellipse", ".ab-story-ring"], {
            scale: 0.85, opacity: 0, duration: 1.5, stagger: 0.1, ease: "expo.out",
            scrollTrigger: { trigger: ".ab-story-visual", start: "top 85%", toggleActions: TA },
          });
        }

        gsap.from(".ab-approach-book", {
          y: 60, scale: 0.92, opacity: 0, duration: 1.2, ease: "power3.out",
          scrollTrigger: { trigger: ".ab-approach-visual", start: "top 85%", toggleActions: TA },
        });

        gsap.from(".ab-meet-husky", {
          y: 90, scale: 0.9, opacity: 0, duration: 1.3, ease: "back.out(1.3)",
          scrollTrigger: { trigger: ".ab-meet-visual", start: "top 55%", toggleActions: TA },
        });
        gsap.to(".ab-meet-husky img", { y: -12, duration: 2.4, ease: "sine.inOut", yoyo: true, repeat: -1 });

        /* ---------------------------------------------------------
           7. DEKORASI: lingkaran masuk lembut + parallax halus
        --------------------------------------------------------- */
        q(".ab-circle:not(.ab-hero-circle)").forEach((circle) => {
          gsap.from(circle, {
            scale: 0.8, opacity: 0, duration: 1.5, ease: "expo.out",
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
              start: el.closest(".ab-hero") ? "top top" : "top bottom",
              end: "bottom top",
              scrub: true,
            },
          });
        });

        // Garis lengkung di tepi halaman "tergambar" mengikuti scroll
        gsap.fromTo(
          ".ab-lines",
          { clipPath: "inset(0 0 100% 0)" },
          {
            clipPath: "inset(0 0 0% 0)",
            ease: "none",
            scrollTrigger: { trigger: ".ab-content", start: "top 70%", end: "bottom 70%", scrub: true },
          }
        );

        /* ---------------------------------------------------------
           8. FOOTER
        --------------------------------------------------------- */
        gsap.from(".ab-footer-logo", {
          yPercent: 40, opacity: 0, duration: 1.3, ease: "power4.out",
          scrollTrigger: { trigger: ".ab-footer", start: "top 92%", toggleActions: TA },
        });
        gsap.from("[data-footer]:not(.ab-footer-brand)", {
          opacity: 0, y: 30, duration: 1, stagger: 0.12, ease: "power3.out",
          scrollTrigger: { trigger: ".ab-footer", start: "top 88%", toggleActions: TA },
        });

        /* ---------------------------------------------------------
           9. Refresh posisi setelah font & gambar selesai dimuat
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