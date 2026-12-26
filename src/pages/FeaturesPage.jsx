
// =====================================================================
// FeaturesPage.jsx - Halaman FITUR (alamat: /fitur)
//
// Urutan section:
// Hero -> 01 Grammar -> 02 Vocabulary -> 03 Reading -> 04 Speaking
// -> 05 Quiz & TOEFL -> 06 Recommendations -> 07 Camera Translator
// -> Final CTA -> Footer
// =====================================================================

import { useRef } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Heart, Play } from "lucide-react";
import Navbar from "../components/Navbar";
import QuickQuiz from "../components/QuickQuiz";
import useFeaturesAnimations from "../hooks/useFeaturesAnimations";

// Aset smartphone
import grammarPhone from "../assets/fitur/Grammar.png";
import vocabularyPhone from "../assets/fitur/Vocabulary.png";
import speakingPhone from "../assets/fitur/speaking.png";

import "./FeaturesPage.css";

/* ---------- data ---------- */

const toolkit = [
  { no: "01", label: "Grammar", href: "#grammar" },
  { no: "02", label: "Vocabulary", href: "#vocabulary" },
  { no: "03", label: "Reading", href: "#reading" },
  { no: "04", label: "Speaking", href: "#speaking" },
  { no: "05", label: "Quiz & TOEFL", href: "#quiz" },
  { no: "06", label: "Recommendations", href: "#recommendations" },
  { no: "07", label: "Camera Translator", href: "#camera" },
];

const learningPath = [
  { badge: "check", title: "Level 0 · Basic Sentence", sub: "Fondasi kalimat" },
  { badge: "01", title: "Level 1 · To Be", sub: "am, is, are" },
  { badge: "02", title: "Level 2 · Simple Present", sub: "Rutinitas & kebiasaan", current: true },
  { badge: "03", title: "Level 3 · Continuous", sub: "Kegiatan yang berlangsung", tag: "STEP BY STEP" },
];

// Rekomendasi belajar (tanpa tombol aksi karena website ini merupakan website promosi)
const nextSteps = [
  {
    no: "01",
    title: "Continue your grammar journey",
    meta: "Simple Present · 10 min",
    highlight: true,
  },
  {
    no: "02",
    title: "Revisit your saved words",
    meta: "Daily Life · 5 min",
  },
  {
    no: "03",
    title: "Try a speaking session",
    meta: "Introducing yourself · 8 min",
  },
];

// Tinggi batang audio waveform (dalam persen)
const waveform = [
  30, 62, 90, 100, 58, 82, 55, 100, 90, 60, 52, 96, 100, 78, 52, 92, 70, 58, 100, 90, 62, 52, 100, 70,
  54, 40, 92, 62, 78, 36, 88, 52, 60, 34, 80, 100, 62, 40, 92, 60, 48, 70, 100, 56, 44, 80, 50, 66, 90, 100,
];

const wavePlayed = 28;

function Option({ letter, children, selected }) {
  return (
    <div className={`ft-opt${selected ? " is-selected" : ""}`} data-item>
      <span className="ft-opt-letter">{letter}</span>
      <span className="ft-opt-text">{children}</span>
      {selected === "check" && (
        <Check className="ft-opt-check" size={18} strokeWidth={2.2} />
      )}
    </div>
  );
}

function FeaturesPage() {
  const rootRef = useRef(null);
  useFeaturesAnimations(rootRef);

  return (
    <>
      <Navbar activePage="features" />

      <div id="smooth-wrapper" ref={rootRef} className="ft-page">
        <div id="smooth-content" className="ft-content">

          {/* ---------- DEKORASI LATAR ---------- */}

          <svg
            className="ft-bg-wave"
            viewBox="0 0 1440 6560"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="ftWaveFill" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#eef4ff" />
                <stop offset="1" stopColor="#e3eeff" />
              </linearGradient>
            </defs>

            <path
              d="M1440 560 C1100 600 800 680 700 860 C640 1100 780 1420 650 1760 C600 2000 640 2160 600 2420 C560 2700 590 2900 545 3240
                 C510 3520 545 3800 520 4040 C500 4360 560 4560 575 4880 C590 5160 600 5330 612 5500
                 C624 5800 640 6200 650 6560 L1440 6560 L1440 560 Z"
              fill="url(#ftWaveFill)"
            />
          </svg>

          <svg
            className="ft-lines ft-lines-right"
            viewBox="0 0 140 3000"
            preserveAspectRatio="none"
            aria-hidden="true"
            data-lines-reveal
          >
            <path d="M96 0 C20 300 128 560 52 900 C-4 1260 120 1500 40 1900 C-6 2240 112 2500 70 3000" />
            <path
              className="is-white"
              d="M118 0 C56 320 138 600 76 940 C28 1280 134 1520 66 1900 C26 2260 126 2540 96 3000"
            />
          </svg>

          <svg
            className="ft-lines ft-lines-left"
            viewBox="0 0 90 3000"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M58 0 C0 420 70 760 14 1200 C-6 1560 64 1900 10 2320 C-4 2640 50 2840 30 3000" />
          </svg>

          {/* ================= HERO ================= */}

          <section id="fitur-top" className="ft-hero">
            <div
              className="ft-circle ft-hero-circle"
              data-parallax="8"
              aria-hidden="true"
            />

            <div className="ft-wrap">
              <div className="ft-hero-top">
                <p className="ft-label ft-hero-crumb">THE FEATURES</p>
                <p className="ft-hero-tagline">
                  A closer look at your learning toolkit
                </p>
              </div>

              <h1 className="ft-hero-title" data-hero-lines>
                Explore What{" "}
                <br />
                You Can Do.
              </h1>

              <p className="ft-hero-desc" data-hero-lines>
                Dari memahami kata pertama hingga mempersiapkan tes,{" "}
                <br />
                temukan cara belajar yang bekerja untukmu.
              </p>

              <div className="ft-toolkit">
                <a
                  href="#grammar"
                  className="ft-label ft-toolkit-label"
                  data-hero-fade
                >
                  EXPLORE FEATURES <ArrowDown size={14} strokeWidth={2} />
                </a>

                <nav
                  className="ft-toolkit-list"
                  aria-label="Daftar fitur"
                  data-stagger
                >
                  {[toolkit.slice(0, 4), toolkit.slice(4)].map((row, i) => (
                    <div className="ft-toolkit-row" key={i}>
                      {row.map((item) => (
                        <a key={item.no} href={item.href} data-item>
                          <span>{item.no}</span>
                          {item.label}
                        </a>
                      ))}
                    </div>
                  ))}
                </nav>
              </div>
            </div>
          </section>

          {/* ================= 01 GRAMMAR ================= */}

          <section id="grammar" className="ft-section ft-grammar">
            <div className="ft-wrap">
              <div className="ft-head-row">
                <div>
                  <p className="ft-label" data-reveal>
                    01&nbsp;&nbsp;/&nbsp;&nbsp;GRAMMAR JOURNEY
                  </p>

                  <h2 className="ft-h2" data-lines>
                    A clear path through{" "}
                    <br />
                    <em>every rule.</em>
                  </h2>
                </div>

                <p className="ft-lead ft-head-side" data-lines>
                  Mulai dari fondasi, pahami polanya, lalu uji{" "}
                  <br />
                  pemahamanmu. Jalur bertahap membantu{" "}
                  <br />
                  kamu tahu apa yang perlu dipelajari berikutnya.
                </p>
              </div>

              <div className="ft-grammar-row">
                <div
                  className="ft-grammar-circle ft-circle"
                  data-parallax="-6"
                  aria-hidden="true"
                />

                <div className="ft-col-path">
                  <div className="ft-card ft-card--tint ft-path-card" data-reveal>
                    <p className="ft-label">YOUR LEARNING PATH</p>

                    <ol className="ft-path" data-stagger>
                      {learningPath.map((step) => (
                        <li
                          key={step.title}
                          className={step.current ? "is-current" : ""}
                          data-item
                        >
                          <span className="ft-path-badge">
                            {step.badge === "check" ? (
                              <Check size={18} strokeWidth={2} />
                            ) : (
                              step.badge
                            )}
                          </span>

                          <div>
                            <h4>{step.title}</h4>
                            <p>{step.sub}</p>
                            {step.tag && (
                              <span className="ft-pill ft-pill--sm">
                                {step.tag}
                              </span>
                            )}
                          </div>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <p className="ft-caption" data-reveal>
                    Learn the concept.
                  </p>
                </div>

                <div className="ft-col-phone">
                  <div
                    className="ft-phone ft-phone--grammar"
                    data-phone
                    data-parallax="-4"
                  >
                    <img
                      src={grammarPhone}
                      alt="NOLA Grammar Journey screen"
                      width="1034"
                      height="1520"
                    />
                  </div>

                  <p className="ft-caption ft-caption--under-phone" data-reveal>
                    See it in context.
                  </p>
                </div>

                <div className="ft-col-practice">
                  <div className="ft-card ft-practice-card" data-reveal>
                    <p className="ft-label">PUT IT INTO PRACTICE</p>
                    <p className="ft-card-hint">Choose the correct answer.</p>
                    <p className="ft-question">She ___ happy today.</p>

                    <div
                      className="ft-options is-pending-host"
                      data-stagger
                      data-pick
                    >
                      <Option letter="A" selected="check">is</Option>
                      <Option letter="B">are</Option>
                      <Option letter="C">am</Option>
                    </div>

                    <p className="ft-note">
                      “She” uses “is” in the present tense.
                    </p>
                  </div>

                  <p className="ft-caption ft-caption--serif-lg" data-reveal>
                    Build confidence with every answer.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* ================= 02 VOCABULARY ================= */}

          <section id="vocabulary" className="ft-section ft-vocab">
            <div className="ft-wrap ft-vocab-grid">
              <div className="ft-vocab-visual">
                <div
                  className="ft-circle ft-vocab-circle"
                  data-parallax="6"
                  aria-hidden="true"
                />

                <span
                  className="ft-ring ft-ring--1"
                  aria-hidden="true"
                  data-parallax="-3"
                />

                <span
                  className="ft-ring ft-ring--2"
                  aria-hidden="true"
                  data-parallax="-5"
                />

                <div
                  className="ft-phone ft-phone--vocab"
                  data-phone
                  data-parallax="-4"
                >
                  <img
                    src={vocabularyPhone}
                    alt="NOLA Vocabulary screen"
                    width="1033"
                    height="1523"
                  />
                </div>

                <div className="ft-float-pills" data-stagger>
                  <span className="ft-pill ft-pill--wide" data-item>
                    EVERYDAY CATEGORIES
                  </span>

                  <span className="ft-pill ft-pill--mid" data-item>
                    SAVED WORDS
                  </span>
                </div>

                <p className="ft-caption ft-vocab-caption" data-reveal>
                  Find it.{" "}
                  <br />
                  Understand it.{" "}
                  <br />
                  Make it yours.
                </p>
              </div>

              <div className="ft-vocab-copy">
                <p className="ft-label" data-reveal>
                  02&nbsp;&nbsp;/&nbsp;&nbsp;VOCABULARY
                </p>

                <h2 className="ft-h2 ft-h2--serif" data-lines>
                  More than a meaning.
                </h2>

                <p className="ft-lead" data-lines>
                  Temukan kata berdasarkan kategori, pahami artinya, dan lihat{" "}
                  <br />
                  bagaimana kata itu digunakan. Simpan kata pilihan agar mudah kamu{" "}
                  <br />
                  pelajari kembali.
                </p>

                <div className="ft-word-cards" data-stagger>
                  <article className="ft-card ft-word-card" data-item>
                    <p className="ft-label ft-label--light">
                      DAILY LIFE&nbsp;&nbsp;/&nbsp;&nbsp;NOUN
                    </p>

                    <Heart
                      className="ft-word-heart"
                      size={26}
                      strokeWidth={1.6}
                    />

                    <h3>deadline</h3>

                    <p className="ft-word-meaning">
                      /ˈded.laɪn/<span>·</span>batas waktu
                    </p>

                    <p className="ft-word-example">
                      “The deadline for the project is Friday.”
                    </p>
                  </article>

                  <article
                    className="ft-card ft-word-card ft-word-card--offset"
                    data-item
                  >
                    <p className="ft-label ft-label--light">
                      EXPLORATION&nbsp;&nbsp;/&nbsp;&nbsp;VERB
                    </p>

                    <h3>discover</h3>

                    <p className="ft-word-meaning">menemukan</p>

                    <p className="ft-word-example">
                      “Discover something new every day.”
                    </p>
                  </article>
                </div>
              </div>
            </div>
          </section>

          {/* ================= 03 READING ================= */}

          <section id="reading" className="ft-section ft-reading">
            <div className="ft-wrap">
              <p className="ft-label" data-reveal>
                03&nbsp;&nbsp;/&nbsp;&nbsp;READING
              </p>

              <h2 className="ft-h2 ft-h2--serif" data-lines>
                Read for the bigger picture.
              </h2>

              <p className="ft-lead ft-reading-lead" data-lines>
                Bacaan singkat, pemahaman yang lebih dalam. Temukan ide utama dan latih kemampuan{" "}
                <br />
                menangkap detail dalam konteks.
              </p>

              <div className="ft-reading-panel" data-reveal>
                <div className="ft-reading-left">
                  <span className="ft-pill">EVERYDAY STORIES</span>

                  <h3>A small garden, a big change</h3>

                  <p>
                    Every Saturday, Maya visits the community garden.{" "}
                    <br />
                    She grows vegetables with her neighbours and{" "}
                    <br />
                    shares what she harvests.
                  </p>

                  <p className="ft-highlight">
                    The garden brings people together.
                  </p>

                  <p>
                    For Maya, it is more than a place to grow food.{" "}
                    <br />
                    It is a place to make new friends.
                  </p>
                </div>

                <div className="ft-reading-right">
                  <p className="ft-label">CHECK YOUR UNDERSTANDING</p>

                  <p className="ft-reading-q">
                    What is the main idea of the passage?
                  </p>

                  <div
                    className="ft-options ft-options--white"
                    data-stagger
                    data-pick
                  >
                    <Option letter="A">
                      Gardening is only about growing food.
                    </Option>

                    <Option letter="B" selected>
                      A garden can connect a community.
                    </Option>

                    <Option letter="C">
                      Maya prefers to work alone.
                    </Option>
                  </div>

                  <p className="ft-caption ft-caption--sm">
                    Read. Reflect. Understand.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* ================= 04 SPEAKING ================= */}

          <section id="speaking" className="ft-section ft-speaking">
            <div className="ft-wrap ft-speaking-grid">
              <div className="ft-speaking-copy">
                <p className="ft-label" data-reveal>
                  04&nbsp;&nbsp;/&nbsp;&nbsp;SPEAKING
                </p>

                <h2 className="ft-h2" data-lines>
                  Make room for{" "}
                  <br />
                  <em>your voice.</em>
                </h2>

                <p className="ft-lead" data-lines>
                  Dengarkan contoh, ikuti kalimatnya, dan latih{" "}
                  <br />
                  pengucapan dengan ritmemu sendiri.{" "}
                  <br />
                  Percakapan sehari-hari terasa lebih akrab{" "}
                  <br />
                  setelah kamu mencobanya.
                </p>

                <ol className="ft-steps" data-stagger>
                  <li data-item>
                    <span>01</span> Listen to the example
                  </li>
                  <li data-item>
                    <span>02</span> Practice each sentence
                  </li>
                  <li data-item>
                    <span>03</span> Repeat at your own pace
                  </li>
                </ol>
              </div>

              <div className="ft-speaking-visual">
                <div
                  className="ft-circle ft-speaking-circle"
                  data-parallax="5"
                  aria-hidden="true"
                />

                <span
                  className="ft-ring ft-ring--speaking"
                  aria-hidden="true"
                  data-parallax="-4"
                />

                <div
                  className="ft-phone ft-phone--speaking"
                  data-phone
                  data-parallax="-4"
                >
                  <img
                    src={speakingPhone}
                    alt="NOLA Speaking Practice screen"
                    width="1033"
                    height="1523"
                  />
                </div>

                <div className="ft-speak-side">
                  <div className="ft-card ft-speak-card" data-reveal>
                    <p className="ft-label">INTRODUCING YOURSELF</p>

                    <p className="ft-speak-title">
                      Listen, then say it aloud.
                    </p>

                    <p className="ft-speak-quote">
                      “Hello! My name is Sarah.”
                    </p>

                    <p className="ft-speak-trans">
                      Halo! Nama saya Sarah.
                    </p>

                    <div className="ft-wave" aria-hidden="true">
                      {waveform.map((h, i) => (
                        <span
                          key={i}
                          className={i < wavePlayed ? "is-played" : ""}
                          style={{ height: `${h}%` }}
                        />
                      ))}
                    </div>

                    <div className="ft-player">
                      <span className="ft-play">
                        <Play
                          size={16}
                          fill="currentColor"
                          strokeWidth={0}
                        />
                      </span>

                      <span className="ft-time">
                        00:12&nbsp;&nbsp;/&nbsp;&nbsp;00:30
                      </span>
                    </div>
                  </div>

                  <p className="ft-caption ft-caption--serif-lg" data-reveal>
                    A safe space to try, and try again.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* ================= 05 QUIZ & TOEFL ================= */}

          <section id="quiz" className="ft-section ft-quiz">
            <div className="ft-wrap">
              <p className="ft-label" data-reveal>
                05&nbsp;&nbsp;/&nbsp;&nbsp;QUIZ &amp; TOEFL TRYOUT
              </p>

              <h2 className="ft-h2 ft-h2--serif" data-lines>
                Put your learning to the test.
              </h2>

              <p className="ft-lead ft-quiz-lead" data-lines>
                Kuis singkat untuk mengecek pemahaman. Latihan bergaya TOEFL untuk mengenali pola soal dan{" "}
                <br />
                mempersiapkan langkah selanjutnya.
              </p>

              <QuickQuiz />

              <p
                className="ft-caption ft-caption--serif-lg ft-quiz-caption"
                data-reveal
              >
                Know what you understand—and what to revisit.
              </p>
            </div>
          </section>

          {/* ================= 06 LEARNING RECOMMENDATIONS ================= */}

          <section id="recommendations" className="ft-section ft-recs">
            <div
              className="ft-circle ft-recs-circle"
              data-parallax="6"
              aria-hidden="true"
            />

            <div className="ft-wrap ft-recs-grid">
              <div className="ft-recs-copy">
                <p className="ft-label" data-reveal>
                  06&nbsp;&nbsp;/&nbsp;&nbsp;LEARNING RECOMMENDATIONS
                </p>

                <h2 className="ft-h2" data-lines>
                  Less guessing.{" "}
                  <br />
                  <em>More direction.</em>
                </h2>

                <p className="ft-lead" data-lines>
                  Dapatkan saran belajar sesuai level, tujuan, dan{" "}
                  <br />
                  progresmu. Pilih aktivitas yang relevan, lalu lanjutkan{" "}
                  <br />
                  perjalanan tanpa bingung harus mulai dari mana.
                </p>

                <span
                  className="ft-pill ft-pill--wide ft-recs-pill"
                  data-reveal
                >
                  PERSONALIZED FOR YOU
                </span>

                <p className="ft-caption ft-caption--serif-lg" data-reveal>
                  Your goals guide the next step.
                </p>
              </div>

              <div className="ft-card ft-steps-card" data-reveal>
                <p className="ft-label">YOUR NEXT STEPS</p>

                <p className="ft-steps-title">
                  A little progress, every day.
                </p>

                <ul className="ft-next" data-stagger>
                  {nextSteps.map((s) => (
                    <li
                      key={s.no}
                      className={s.highlight ? "is-highlight" : ""}
                      data-item
                    >
                      <span className="ft-next-no">{s.no}</span>

                      <div>
                        <h4>{s.title}</h4>
                        <p>{s.meta}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* ================= 07 CAMERA TRANSLATOR ================= */}

          <section id="camera" className="ft-section ft-camera-section">
            <div className="ft-wrap">
              <div className="ft-camera-panel" data-reveal>
                <div className="ft-camera-copy">
                  <p className="ft-label">
                    07&nbsp;&nbsp;/&nbsp;&nbsp;CAMERA TRANSLATOR
                  </p>

                  <p className="ft-soon">COMING SOON</p>

                  <h2 className="ft-h2 ft-h2--md" data-lines>
                    A new way to{" "}
                    <br />
                    <em>read your world.</em>
                  </h2>

                  <p className="ft-lead ft-lead--sm" data-lines>
                    Arahkan kamera ke teks di sekitarmu dan lihat{" "}
                    <br />
                    terjemahannya. Ubah kata yang belum kamu kenal{" "}
                    <br />
                    menjadi momen belajar.
                  </p>
                </div>

                <div className="ft-camera-visual">
                  <div className="ft-scan-card" data-camera-card>
                    <p className="ft-label">
                      ENGLISH <ArrowRight size={12} strokeWidth={2.4} /> INDONESIAN
                    </p>

                    <div className="ft-scan-frame">
                      <i className="c-tl"></i>
                      <i className="c-tr"></i>
                      <i className="c-bl"></i>
                      <p>OPEN</p>
                      <p>YOUR WORLD</p>
                    </div>

                    <p className="ft-scan-hint">
                      Point your camera at text
                    </p>
                  </div>

                  <div className="ft-translate-card" data-camera-result>
                    <p className="ft-label">TRANSLATION PREVIEW</p>

                    <p className="ft-translate-text">
                      Buka duniamu.
                    </p>

                    <p className="ft-translate-lang">
                      English <ArrowRight size={10} strokeWidth={2} /> Indonesian
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ================= FINAL CTA ================= */}

          <section id="download" className="ft-section ft-cta">
            <div
              className="ft-circle ft-cta-circle"
              data-parallax="6"
              aria-hidden="true"
            />

            <div className="ft-wrap ft-cta-grid">
              <div>
                <p className="ft-label" data-reveal>
                  TAKE NOLA WITH YOU
                </p>

                <h2 className="ft-h2 ft-h2--serif ft-cta-title" data-lines>
                  Your next lesson is waiting.
                </h2>

                <p className="ft-lead" data-reveal>
                  Satu aplikasi untuk belajar, berlatih, dan terus berkembang.
                </p>
              </div>

              <div data-reveal>
                <a href="#download" className="ft-btn">
                  Download NOLA <ArrowUpRight size={15} strokeWidth={1.8} />
                </a>
              </div>
            </div>
          </section>

          {/* ================= FOOTER ================= */}

          <footer className="ft-footer">
            <div className="ft-wrap">
              <div className="ft-footer-top">
                <div className="ft-footer-brand" data-footer>
                  <h2 className="ft-footer-logo">NOLA</h2>
                  <p>English, your way.</p>
                </div>

                <div className="ft-footer-col" data-footer>
                  <h4>EXPLORE</h4>
                  <a href="#grammar">Discover NOLA</a>
                  <a href="#vocabulary">The learning experience</a>
                  <a href="#download">What’s next</a>
                </div>

                <div className="ft-footer-col" data-footer>
                  <h4>KEEP LEARNING</h4>
                  <p>
                    Grammar. Vocabulary.{" "}
                    <br />
                    A world of possibilities.
                  </p>
                </div>
              </div>

              <div className="ft-footer-bottom" data-footer>
                <p>© NOLA. Keep your curiosity alive.</p>

                <p>
                  MADE FOR YOUR JOURNEY{" "}
                  <ArrowUpRight size={11} strokeWidth={1.8} />
                </p>
              </div>
            </div>
          </footer>

        </div>
      </div>
    </>
  );
}

export default FeaturesPage;
