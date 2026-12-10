// =====================================================================
// AboutPage.jsx  -  Halaman TENTANG / ABOUT (alamat: /tentang)
//
// Urutan section mengikuti desain Figma:
//   Hero -> 01 Our Story -> 02 Our Purpose -> 03 Learning Approach
//   -> 04 Meet NOLA -> CTA -> Footer
//
// Semua class diawali "ab-" supaya tidak bentrok dengan halaman lain.
// Atribut data-* dipakai oleh useAboutAnimations.js:
//   data-hero-lines / data-lines = teks muncul per baris
//   data-reveal   = fade-up lembut
//   data-stagger  = kumpulan elemen (data-item) yang muncul bergantian
//   data-parallax = dekorasi bergerak halus mengikuti scroll
// =====================================================================
import { useRef } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Volume2 } from "lucide-react";
import Navbar from "../components/Navbar";
import useAboutAnimations from "../hooks/useAboutAnimations";

// Aset gambar yang ada di src/assets/
import husky from "../assets/husky.png";
import grammarBook from "../assets/english grammar book.png";
import vocabBook from "../assets/everyday words book.png";
import headphones from "../assets/headphones.png";

import "./AboutPage.css";

/* ---------- data ---------- */

const purpose = [
  {
    no: "01",
    title: "Mission",
    lead: "Easier English learning.",
    text: "Make a clear, welcoming place to build English skills, one lesson at a time.",
  },
  {
    no: "02",
    title: "Vision",
    lead: "Support every learner’s progress.",
    text: "Help every learner move forward with confidence, wherever their journey begins.",
  },
  {
    no: "03",
    title: "Values",
    lead: "Learning, consistency, accessibility.",
    text: "Stay curious. Show up in small ways. Keep the opportunity to learn open to everyone.",
  },
];

const approach = [
  { no: "01", title: "Understand", sub: "Grammar", text: "Build a strong foundation." },
  { no: "02", title: "Explore", sub: "Vocabulary", text: "Make room for new words." },
  { no: "03", title: "Practice", sub: "Reading & Speaking", text: "Use English in your world." },
  { no: "04", title: "Improve", sub: "Quiz & TOEFL Tryout", text: "See how far you have come." },
];

const smallSteps = ["Understand a new rule", "Discover a useful word", "Put it into practice"];

// Bintang kecil dekoratif (4 sudut)
function Spark({ className = "", ...rest }) {
  return (
    <svg className={`ab-spark ${className}`} viewBox="0 0 24 24" aria-hidden="true" {...rest}>
      <path d="M12 0C12 7 17 12 24 12C17 12 12 17 12 24C12 17 7 12 0 12C7 12 12 7 12 0Z" />
    </svg>
  );
}

function AboutPage() {
  const rootRef = useRef(null);
  useAboutAnimations(rootRef);

  return (
    <>
      <Navbar activePage="about" />

      <div id="smooth-wrapper" ref={rootRef} className="ab-page">
        <div id="smooth-content" className="ab-content">
          {/* ---------- dekorasi latar yang mengalir sepanjang halaman ---------- */}
          <svg className="ab-lines ab-lines-right" viewBox="0 0 140 3000" preserveAspectRatio="none" aria-hidden="true">
            <path d="M96 0 C20 300 128 560 52 900 C-4 1260 120 1500 40 1900 C-6 2240 112 2500 70 3000" />
            <path className="is-white" d="M118 0 C56 320 138 600 76 940 C28 1280 134 1520 66 1900 C26 2260 126 2540 96 3000" />
          </svg>

          {/* ================= HERO ================= */}
          <section id="about-top" className="ab-hero">
            <div className="ab-hero-visual" aria-hidden="false">
              <span className="ab-ring ab-hero-ring-1" data-parallax="-3" aria-hidden="true"></span>
              <span className="ab-ring ab-hero-ring-2" data-parallax="-4" aria-hidden="true"></span>
              <div className="ab-circle ab-hero-circle" data-parallax="6" aria-hidden="true"></div>
              <Spark className="ab-hero-spark-1" data-parallax="-8" />
              <Spark className="ab-hero-spark-2" data-parallax="-10" />
              <div className="ab-hero-husky" data-hero-husky>
                <img src={husky} alt="NOLA Husky mascot waving" width="399" height="506" />
              </div>
            </div>

            <div className="ab-wrap">
              <p className="ab-label" data-hero-fade>ABOUT NOLA</p>

              <h1 className="ab-h1" data-hero-lines>
                A Better Way
                <br />
                <em>to Learn English.</em>
              </h1>

              <p className="ab-hero-desc" data-hero-lines>
                NOLA is a friendly companion that helps users improve{" "}
                <br />
                their English skills.
              </p>

              <p className="ab-hero-tag" data-hero-lines>
                A little structure. A little curiosity.{" "}
                <br />
                A journey that feels like yours.
              </p>
            </div>

            <div className="ab-wrap ab-hero-foot" data-hero-fade>
              <span className="ab-hero-foot-line" aria-hidden="true"></span>
              <div className="ab-hero-foot-row">
                <span className="ab-tiny">ENGLISH, YOUR WAY.</span>
                <a href="#story" className="ab-story-link">
                  Our story <ArrowDown size={14} strokeWidth={1.8} />
                </a>
              </div>
            </div>
          </section>

          {/* ================= 01 OUR STORY ================= */}
          <section id="story" className="ab-section ab-story">
            <div className="ab-circle ab-story-bg" data-parallax="5" aria-hidden="true"></div>
            <Spark className="ab-story-spark" data-parallax="-8" />
            <span className="ab-dots ab-story-dots" data-parallax="-6" aria-hidden="true"></span>

            <div className="ab-wrap">
              <p className="ab-label" data-reveal>01 / OUR STORY</p>
              <h2 className="ab-h2" data-lines>
                Every Learning Journey
                <br />
                <em>Starts Somewhere.</em>
              </h2>

              <div className="ab-story-grid">
                <div className="ab-story-visual">
                  <div className="ab-story-ellipse" data-parallax="-3" aria-hidden="true"></div>
                  <span className="ab-ring ab-story-ring" data-parallax="-4" aria-hidden="true"></span>

                  <div className="ab-piece ab-piece-grammar" data-piece>
                    <img src={grammarBook} alt="NOLA Grammar book: English opens doors" width="353" height="411" />
                  </div>

                  <div className="ab-piece ab-piece-vocab" data-piece>
                    <img src={vocabBook} alt="NOLA Vocabulary book: Make words yours" width="311" height="373" />
                  </div>

                  <div className="ab-piece ab-piece-tablet" data-piece>
                    <div className="ab-tablet">
                      <div className="ab-tablet-screen">
                        <p className="ab-tablet-label">YOUR NEXT SMALL STEP</p>
                        <p className="ab-tablet-title">A little progress.</p>
                        <ul>
                          {smallSteps.map((s, i) => (
                            <li key={s} className={i === 0 ? "is-first" : ""}>
                              <span>0{i + 1}</span> {s}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <span className="ab-tablet-bar" aria-hidden="true"></span>
                    </div>
                  </div>

                  <p className="ab-caption ab-story-caption" data-reveal>Small beginnings. Lasting possibilities.</p>
                </div>

                <div className="ab-story-copy">
                  <h3 className="ab-story-lead" data-lines>
                    A clearer path.
                    <br />
                    A more confident beginning.
                  </h3>
                  <p className="ab-body" data-lines>
                    Learning English can feel overwhelming when{" "}
                    <br />
                    lessons, practice, and progress live in different{" "}
                    <br />
                    places. NOLA was created to bring them together.
                  </p>
                  <p className="ab-body ab-body-2" data-lines>
                    With a structured path and accessible lessons,{" "}
                    <br />
                    NOLA makes it easier to know where to start—and{" "}
                    <br />
                    to keep moving, one small step at a time.
                  </p>
                </div>
              </div>

              <hr className="ab-divider ab-story-divider" data-reveal />
            </div>
          </section>

          {/* ================= 02 OUR PURPOSE ================= */}
          <section id="purpose" className="ab-section ab-purpose">
            <div className="ab-circle ab-purpose-bg" data-parallax="5" aria-hidden="true"></div>
            <Spark className="ab-purpose-spark" data-parallax="-8" />
            <span className="ab-dots ab-purpose-dots" data-parallax="-6" aria-hidden="true"></span>

            <div className="ab-wrap">
              <p className="ab-label" data-reveal>02 / OUR PURPOSE</p>
              <h2 className="ab-h2 ab-purpose-title" data-lines>
                Why NOLA <em>Exists?</em>
              </h2>
              <p className="ab-lead ab-purpose-lead" data-lines>
                Because learning should open doors, not create barriers.
              </p>

              <div className="ab-purpose-grid" data-stagger>
                {purpose.map((p) => (
                  <article className="ab-purpose-col" key={p.no} data-item>
                    <span className="ab-purpose-no">{p.no}</span>
                    <h3>{p.title}</h3>
                    <p className="ab-purpose-lead-text">{p.lead}</p>
                    <p className="ab-purpose-text">{p.text}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* ================= 03 LEARNING APPROACH ================= */}
          <section id="approach" className="ab-section ab-approach">
            <div className="ab-approach-blob" data-parallax="4" aria-hidden="true"></div>
            <span className="ab-dots ab-approach-dots" data-parallax="-6" aria-hidden="true"></span>

            <div className="ab-approach-visual" aria-hidden="false">
              {/* Semua objek memakai koordinat persen di dalam .ab-approach-art,
                  jadi komposisinya ikut mengecil/membesar utuh di semua layar. */}
              <div className="ab-approach-art">
                <span className="ab-ring ab-approach-ring-1" data-parallax="-3" aria-hidden="true"></span>
                <div className="ab-circle ab-approach-circle" data-parallax="5" aria-hidden="true"></div>
                <span className="ab-ring ab-approach-ring-2" data-parallax="-4" aria-hidden="true"></span>
                <div className="ab-circle ab-approach-disc" data-parallax="3" aria-hidden="true"></div>
                <Spark className="ab-approach-spark ab-approach-spark-1" data-parallax="-8" />
                <Spark className="ab-approach-spark ab-approach-spark-2" data-parallax="-6" />

                <div className="ab-approach-book" data-piece>
                  <img className="ab-approach-phones" src={headphones} alt="" width="303" height="303" />
                  <img className="ab-approach-bookimg" src={vocabBook} alt="NOLA Vocabulary book" width="311" height="373" />

                  <div className="ab-vocab-card ab-vocab-card-progress" aria-hidden="true">
                    <strong>progress</strong>
                    <span className="ab-vocab-ipa">
                      <em>/ˈprɑːɡres/</em>
                      <Volume2 strokeWidth={2.4} />
                    </span>
                  </div>
                  <div className="ab-vocab-card ab-vocab-card-confident" aria-hidden="true">
                    <strong>confident</strong>
                    <span className="ab-vocab-ipa">
                      <em>/ˈkɑːnfɪdənt/</em>
                      <Volume2 strokeWidth={2.4} />
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="ab-wrap">
              <p className="ab-label" data-reveal>03 / LEARNING APPROACH</p>
              <h2 className="ab-h2" data-lines>
                Learn at
                <br />
                <em>Your Own Pace.</em>
              </h2>
              <p className="ab-lead ab-approach-lead" data-lines>
                A thoughtful rhythm for lasting progress.{" "}
                <br />
                Start with understanding, then make it your own.
              </p>

              <ol className="ab-steps" data-stagger>
                <span className="ab-steps-line" aria-hidden="true"></span>
                {approach.map((s) => (
                  <li key={s.no} data-item>
                    <span className="ab-step-no">{s.no}</span>
                    <h3>{s.title}</h3>
                    <p className="ab-step-sub">{s.sub}</p>
                    <p className="ab-step-text">{s.text}</p>
                  </li>
                ))}
              </ol>

              <hr className="ab-divider ab-approach-divider" data-reveal />
              <p className="ab-caption ab-approach-caption" data-reveal>Not a race. A rhythm that works for you.</p>
            </div>
          </section>

          {/* ================= 04 MEET NOLA ================= */}
          <section id="meet" className="ab-section ab-meet">
            <Spark className="ab-meet-spark" data-parallax="-8" />
            <span className="ab-dots ab-meet-dots" data-parallax="-6" aria-hidden="true"></span>

            <div className="ab-wrap">
              <p className="ab-label" data-reveal>04 / MEET NOLA</p>
            </div>

            <div className="ab-meet-visual">
              <span className="ab-ring ab-meet-ring-1" data-parallax="-3" aria-hidden="true"></span>
              <span className="ab-ring ab-meet-ring-2" data-parallax="-4" aria-hidden="true"></span>
              <div className="ab-circle ab-meet-circle" data-parallax="5" aria-hidden="true"></div>
              <div className="ab-meet-husky" data-piece>
                <img src={husky} alt="NOLA Husky mascot" width="399" height="506" />
              </div>
              <p className="ab-caption ab-meet-caption" data-reveal>Your pace. Your possibilities.</p>
            </div>

            <div className="ab-wrap ab-meet-wrap">
              <div className="ab-meet-copy">
                <h2 className="ab-h2 ab-meet-title" data-lines>
                  Meet Your
                  <br />
                  <em>Learning Buddy!</em>
                </h2>
                <p className="ab-meet-sub" data-lines>A friendly face for every new beginning.</p>
                <p className="ab-body ab-meet-body" data-lines>
                  Meet NOLA, your friendly learning companion.{" "}
                  <br />
                  With a curious spirit and a little{" "}
                  <br />
                  encouragement, NOLA helps English feel less{" "}
                  <br />
                  intimidating—and more like a part of your{" "}
                  <br />
                  everyday life.
                </p>
                <hr className="ab-divider ab-meet-divider" data-reveal />
                <p className="ab-caption ab-meet-quote" data-lines>
                  Here for the small steps.
                  <br />
                  And the moments that make you proud.
                </p>
              </div>
            </div>
          </section>

          {/* ================= CTA ================= */}
          <section id="download" className="ab-section ab-cta">
            <div className="ab-circle ab-cta-circle-right" data-parallax="6" aria-hidden="true"></div>
            <div className="ab-cta-blob-left" data-parallax="4" aria-hidden="true"></div>
            <Spark className="ab-cta-spark" data-parallax="-8" />
            <span className="ab-dots ab-cta-dots" data-parallax="-6" aria-hidden="true"></span>

            <div className="ab-wrap ab-cta-inner">
              <p className="ab-label" data-reveal>YOUR NEXT CHAPTER STARTS HERE</p>
              <h2 className="ab-h2 ab-cta-title" data-lines>
                Start Your Journey
                <br />
                <em>with NOLA.</em>
              </h2>
              <p className="ab-lead ab-cta-lead" data-reveal>Take your first step and grow your English skills.</p>
              <div data-reveal>
                <a href="/fitur" className="ab-btn">
                  Explore NOLA <ArrowRight size={16} strokeWidth={1.8} />
                </a>
              </div>
              <p className="ab-caption ab-cta-caption" data-reveal>A little progress, every day.</p>
            </div>
          </section>

          {/* ================= FOOTER ================= */}
          <footer className="ab-footer">
            <div className="ab-wrap">
              <div className="ab-footer-top">
                <div className="ab-footer-brand" data-footer>
                  <h2 className="ab-footer-logo">NOLA</h2>
                  <p>English, your way.</p>
                </div>

                <div className="ab-footer-col" data-footer>
                  <h4>EXPLORE</h4>
                  <a href="/">Home</a>
                  <a href="/fitur">Features</a>
                  <a href="#about-top">About</a>
                </div>

                <div className="ab-footer-col" data-footer>
                  <h4>KEEP LEARNING</h4>
                  <p>
                    Grammar. Vocabulary.
                    <br />A world of possibilities.
                  </p>
                </div>
              </div>

              <div className="ab-footer-bottom" data-footer>
                <p>© NOLA. Keep your curiosity alive.</p>
                <p>
                  MADE FOR YOUR JOURNEY <ArrowUpRight size={11} strokeWidth={1.8} />
                </p>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </>
  );
}

export default AboutPage;