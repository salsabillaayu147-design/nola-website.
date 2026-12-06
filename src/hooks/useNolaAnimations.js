// =====================================================================
// useNolaAnimations.js
// Semua animasi scroll website NOLA ada di file ini.
//
// Library : GSAP + ScrollTrigger + ScrollSmoother + SplitText
// Desktop : smooth scroll, reveal per baris, parallax, section C di-pin
// Mobile  : lebih sederhana (fade-up, tanpa pin, tanpa smooth scroll)
// Reduced motion: tidak ada animasi sama sekali, semua konten langsung terlihat
// =====================================================================
import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText);

// Saat scroll turun: animasi main. Saat scroll naik melewati titik awalnya:
// animasi berbalik (elemen keluar lagi), lalu main ulang saat turun kembali.
const TA = "play none none reverse";

export default function useNolaAnimations(rootRef) {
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
           1. SMOOTH SCROLL (hanya desktop)
        --------------------------------------------------------- */
        if (desktop) {
          document.documentElement.style.scrollBehavior = "auto";
          smoother = ScrollSmoother.create({
            wrapper: "#smooth-wrapper",
            content: "#smooth-content",
            smooth: 1.1,
            effects: false,
          });

          // Klik menu navbar (#home, #features, ...) harus ikut smooth scroll
          const onClick = (e) => {
            const a = e.target.closest('a[href^="#"]');
            if (!a) return;
            const id = a.getAttribute("href").slice(1);
            const target = id ? document.getElementById(id) : null;
            if (!target && id) return;
            e.preventDefault();
            if (!id) smoother.scrollTo(0, true);
            else smoother.scrollTo(target, true, id === "home" ? "top top" : "top 85px");
          };
          document.addEventListener("click", onClick);
          removeAnchorListener = () => document.removeEventListener("click", onClick);
        }

        /* ---------------------------------------------------------
           2. HELPER: reveal teks per baris (SplitText)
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
                scrollTrigger: scroll
                  ? { trigger: el, start: "top 88%", toggleActions: TA }
                  : undefined,
              });
              onAnim?.(anim);
              return anim;
            },
          });
        };

        // Tombol punya transisi CSS (hover). Selama animasi masuk transisi itu
        // dimatikan supaya tidak bentrok dengan GSAP, lalu style inline dibersihkan.
        const enterButton = (el, vars = {}) => {
          const st = vars.scrollTrigger
            ? { ...vars.scrollTrigger, toggleActions: TA, onLeaveBack: () => el.classList.add("is-animating") }
            : undefined;
          return gsap.from(el, {
            opacity: 0, y: 24, duration: 0.9, ease: "power3.out", ...vars, scrollTrigger: st,
            onStart: () => el.classList.add("is-animating"),
            onReverseComplete: () => el.classList.add("is-animating"),
            onComplete: () => {
              el.classList.remove("is-animating");
              gsap.set(el, { clearProps: "transform,opacity" });
            },
          });
        };

        /* ---------------------------------------------------------
           3. HERO (animasi saat halaman dibuka)
        --------------------------------------------------------- */
        const heroAnims = {}; // disimpan supaya bisa diputar ulang
        revealLines(one(".hero-content h1"), { delay: 0.2, scroll: false, onAnim: (a) => (heroAnims.h1 = a) });
        revealLines(one(".hero-description"), { delay: 0.6, scroll: false, onAnim: (a) => (heroAnims.desc = a) });

        heroAnims.label = gsap.from(".hero-label", { opacity: 0, y: 20, duration: 0.9, delay: 0.1, ease: "power3.out" });
        heroAnims.button = enterButton(one(".hero-button"), { delay: 1 });
        heroAnims.sub = gsap.from(".hero-subtitle", { opacity: 0, y: 24, duration: 0.9, delay: 1.12, ease: "power3.out" });

        // Lingkaran biru: muncul lalu "bernapas" pelan
        gsap.fromTo(
          ".hero-circle",
          { scale: 0.55, opacity: 0 },
          {
            scale: 1, opacity: 1, duration: 1.6, delay: 0.2, ease: "expo.out",
            onComplete: () =>
              gsap.to(".hero-circle", { scale: 1.04, duration: 7, ease: "sine.inOut", yoyo: true, repeat: -1 }),
          }
        );

        // HP masuk dengan scale + slide, lalu melayang pelan
        heroAnims.mockup = gsap.from(".hero-mockup", { y: 150, scale: 0.86, opacity: 0, duration: 1.7, delay: 0.4, ease: "expo.out" });
        gsap.to(".hero-mockup img", { y: -14, rotation: 1.2, duration: 2.8, ease: "sine.inOut", yoyo: true, repeat: -1 });

        // Husky muncul setelah HP, lalu floating
        heroAnims.husky = gsap.from(".hero-husky-wrap", { y: 90, scale: 0.8, opacity: 0, duration: 1.3, delay: 1.0, ease: "back.out(1.5)" });

        // Kembali ke hero dari bawah -> animasi masuk hero diputar ulang
        ScrollTrigger.create({
          trigger: ".hero-section",
          start: "bottom 45%",
          onEnterBack: () => Object.values(heroAnims).forEach((a) => a?.restart()),
        });
        gsap.to(".hero-husky", { y: -12, duration: 2, ease: "sine.inOut", yoyo: true, repeat: -1 });

        /* ---------------------------------------------------------
           4. TEKS PER BARIS & FADE-UP UMUM (section lain)
        --------------------------------------------------------- */
        q("[data-lines]").forEach((el) => {
          if (el.closest(".hero-content")) return; // hero sudah diurus di atas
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
           5. PARALLAX (data-parallax="angka" -> yPercent)
              Di mobile dikurangi supaya ringan.
        --------------------------------------------------------- */
        q("[data-parallax]").forEach((el) => {
          const amount = parseFloat(el.dataset.parallax) * (desktop ? 1 : 0.4);
          const isHero = !!el.closest(".hero-section");
          gsap.to(el, {
            yPercent: amount,
            ease: "none",
            scrollTrigger: {
              trigger: el.closest("section") || el,
              start: isHero ? "top top" : "top bottom",
              end: "bottom top",
              scrub: true,
            },
          });
        });

        // Garis lengkung dekoratif "tergambar" mengikuti scroll
        if (one(".journey-line")) {
          gsap.fromTo(
            ".journey-line",
            { clipPath: "inset(0 0 100% 0)" },
            {
              clipPath: "inset(0 0 0% 0)",
              ease: "none",
              scrollTrigger: { trigger: ".journey", start: "top 70%", end: "bottom 70%", scrub: true },
            }
          );
        }

        /* ---------------------------------------------------------
           6. B. A NEW LANGUAGE
        --------------------------------------------------------- */
        const bTrigger = { trigger: ".books-visual", start: "top 75%", toggleActions: TA };
        gsap.from(".books-circle", { scale: 0.7, opacity: 0, duration: 1.4, ease: "expo.out", scrollTrigger: bTrigger });
        gsap.from([".book-grammar", ".book-vocab", ".books-headphones"], {
          y: 90, opacity: 0, scale: 0.9, duration: 1.3, ease: "power3.out", stagger: 0.18, delay: 0.15,
          scrollTrigger: bTrigger,
        });
        gsap.from(".pace-potential > div", {
          opacity: 0, y: 24, duration: 0.9, stagger: 0.15, ease: "power3.out",
          scrollTrigger: { trigger: ".pace-potential", start: "top 90%", toggleActions: TA },
        });

        /* ---------------------------------------------------------
           7. C. FIND YOUR RHYTHM
        --------------------------------------------------------- */
        const body = one(".rhythm-body");
        const items = q(".rhythm-item");
        const vocab = one(".rhythm-phone-vocab");
        const speak = one(".rhythm-phone-speaking");

        gsap.from(".rhythm-circle", {
          scale: 0.7, opacity: 0, duration: 1.4, ease: "expo.out",
          scrollTrigger: { trigger: body, start: "top 80%", toggleActions: TA },
        });

        if (desktop) {
          // Pinned storytelling: visual tetap, daftar fitur berganti satu per satu
          body.classList.add("is-story");
          items[0]?.classList.add("is-active");

          gsap.set(speak, { opacity: 0, x: -90, y: 40, scale: 0.94 });
          gsap.set(vocab, { opacity: 0, x: 90, y: 40, scale: 0.94 });

          // HP Speaking (di depan) masuk lebih dulu saat section terlihat
          gsap.to(speak, {
            opacity: 1, x: 0, y: 0, scale: 1, duration: 1.2, ease: "power3.out",
            scrollTrigger: { trigger: body, start: "top 75%", toggleActions: TA },
          });

          // HP Vocabulary menyusul dari belakang saat scroll sampai fitur "Vocabulary"
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: body,
              start: "top 100px",
              end: () => `+=${Math.round(window.innerHeight * 1.8)}`,
              pin: true,
              scrub: 0.6,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                const i = Math.min(items.length - 1, Math.floor(self.progress * items.length));
                items.forEach((el, idx) => el.classList.toggle("is-active", idx === i));
              },
            },
          });
          tl.to({}, { duration: 1 }, 0); // panjang timeline = 1
          tl.to(vocab, { opacity: 1, x: 0, y: 0, scale: 1, duration: 0.16, ease: "power2.out" }, 0.14);
        } else {
          // Mobile: tanpa pin, dua HP muncul bergantian
          gsap.set([vocab, speak], { opacity: 0, y: 50 });
          gsap.to(speak, {
            opacity: 1, y: 0, duration: 1, ease: "power3.out",
            scrollTrigger: { trigger: ".rhythm-visual", start: "top 85%", toggleActions: TA },
          });
          gsap.to(vocab, {
            opacity: 1, y: 0, duration: 1, delay: 0.45, ease: "power3.out",
            scrollTrigger: { trigger: ".rhythm-visual", start: "top 85%", toggleActions: TA },
          });
          gsap.from(items, {
            opacity: 0, y: 24, duration: 0.8, stagger: 0.1, ease: "power3.out",
            scrollTrigger: { trigger: ".rhythm-list", start: "top 88%", toggleActions: TA },
          });
        }

        /* ---------------------------------------------------------
           8. D. A LITTLE PRACTICE - empat HP muncul bertahap
        --------------------------------------------------------- */
        const figs = q(".practice-item");
        const tilt = [-5, 4, -4, 5];
        gsap.set(figs, { opacity: 0, y: 140, scale: 0.92, rotation: (i) => tilt[i] ?? 0 });
        ScrollTrigger.batch(figs, {
          start: "top 90%",
          onEnter: (els) =>
            gsap.to(els, { opacity: 1, y: 0, scale: 1, rotation: 0, duration: 1.3, ease: "expo.out", stagger: 0.18, overwrite: true }),
          onLeaveBack: (els) =>
            gsap.to(els, {
              opacity: 0, y: 140, scale: 0.92, duration: 0.6, ease: "power2.in", overwrite: true,
              rotation: (i, el) => tilt[figs.indexOf(el)] ?? 0,
            }),
        });

        /* ---------------------------------------------------------
           9. E. CAMERA TRANSLATOR
        --------------------------------------------------------- */
        const camTl = gsap.timeline({
          scrollTrigger: { trigger: ".camera-visual", start: "top 75%", toggleActions: TA },
        });
        camTl
          .from(".camera-circle", { scale: 0.7, opacity: 0, duration: 1.3, ease: "expo.out" }, 0)
          .from(".camera-card", { y: 90, rotation: -12, scale: 0.92, opacity: 0, duration: 1.3, ease: "power3.out" }, 0.1)
          .from(".corner", { scale: 0.3, opacity: 0, duration: 0.6, stagger: 0.08, ease: "back.out(2)" }, 0.8)
          .from(".translate-card", { x: 90, opacity: 0, duration: 1, ease: "power3.out" }, 0.9)
          .from(".translate-result", { opacity: 0, y: 10, duration: 0.7, ease: "power2.out" }, 1.5);

        gsap.from(".camera-steps li", {
          opacity: 0, y: 18, duration: 0.7, stagger: 0.12, ease: "power3.out",
          scrollTrigger: { trigger: ".camera-steps", start: "top 92%", toggleActions: TA },
        });

        /* ---------------------------------------------------------
           10. F. CTA
        --------------------------------------------------------- */
        gsap.from(".cta-circle", {
          scale: 0.65, opacity: 0, duration: 1.5, ease: "expo.out",
          scrollTrigger: { trigger: ".cta-visual", start: "top 80%", toggleActions: TA },
        });
        gsap.from(".cta-husky-wrap", {
          y: 80, scale: 0.85, opacity: 0, duration: 1.3, delay: 0.2, ease: "back.out(1.4)",
          scrollTrigger: { trigger: ".cta-visual", start: "top 80%", toggleActions: TA },
        });
        gsap.to(".cta-husky", { y: -12, duration: 2.1, ease: "sine.inOut", yoyo: true, repeat: -1 });
        enterButton(one(".cta-button"), { scrollTrigger: { trigger: ".cta-button", start: "top 95%", toggleActions: TA } });
        gsap.from(".cta-content small", {
          opacity: 0, y: 24, duration: 0.9, delay: 0.12, ease: "power3.out",
          scrollTrigger: { trigger: ".cta-button", start: "top 95%", toggleActions: TA },
        });

        /* ---------------------------------------------------------
           11. G. FOOTER
        --------------------------------------------------------- */
        gsap.from(".footer-logo", {
          yPercent: 40, opacity: 0, duration: 1.3, ease: "power4.out",
          scrollTrigger: { trigger: ".footer", start: "top 90%", toggleActions: TA },
        });
        gsap.from([".footer-brand p", ".footer-col", ".footer-bottom"], {
          opacity: 0, y: 30, duration: 1, stagger: 0.12, ease: "power3.out",
          scrollTrigger: { trigger: ".footer", start: "top 88%", toggleActions: TA },
        });

        /* ---------------------------------------------------------
           12. Refresh posisi setelah font & gambar selesai dimuat
        --------------------------------------------------------- */
        const refresh = () => ScrollTrigger.refresh();
        window.addEventListener("load", refresh);
        document.fonts?.ready.then(refresh);

        return () => {
          window.removeEventListener("load", refresh);
          removeAnchorListener?.();
          document.documentElement.style.scrollBehavior = "";
          smoother?.kill();
        };
      }
    );

    return () => mm.revert();
  }, [rootRef]);
}

