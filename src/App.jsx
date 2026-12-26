import { useRef, useState } from "react";
import Navbar from "./components/Navbar";
import useNolaAnimations from "./hooks/useNolaAnimations";

// Hero: komposit HP + layar Home (sudah menyatu), dan maskot Husky
import heroMockup from "./assets/web/home/hero-mockup.webp";
import husky from "./assets/web/home/husky.webp";

// A New Language: aset asli PNG (ukuran kecil)
import grammarBook from "./assets/english grammar book.png";
import vocabBook from "./assets/everyday words book.png";
import headphones from "./assets/headphones.png";

// Find Your Rhythm: satu screenshot asli untuk tiap fitur
import showGrammar from "./assets/web/showcase/grammar.webp";
import showVocabulary from "./assets/web/showcase/vocabulary.webp";
import showSpeaking from "./assets/web/showcase/speaking.webp";
import showQuiz from "./assets/web/showcase/quiz.webp";

// A Little Practice: empat HP
import grammarScreen from "./assets/web/learning-journey/practice-grammar.webp";
import practiceScreen from "./assets/web/learning-journey/practice-questions.webp";
import quizScreen from "./assets/web/learning-journey/practice-quiz-results.webp";
import tryoutScreen from "./assets/web/learning-journey/practice-tryout.webp";

import "./App.css";

const rhythmFeatures = [
  {
    id: "grammar",
    title: "Grammar",
    text: "Build strong foundations, step by step.",
    detail: "Follow the Grammar Journey from basic sentences to tenses. Each lesson you finish opens the way to the next.",
    image: showGrammar,
    alt: "NOLA Grammar Journey screen",
  },
  {
    id: "vocabulary",
    title: "Vocabulary",
    text: "Discover words for the world around you.",
    detail: "Browse words by category, from daily life to science, search for what you need, and keep favorites close.",
    image: showVocabulary,
    alt: "NOLA Vocabulary screen",
  },
  {
    id: "speaking",
    title: "Speaking",
    text: "Find your voice. Practice with confidence.",
    detail: "Choose a speaking topic and practice at your own pace. A checkmark shows what you have completed.",
    image: showSpeaking,
    alt: "NOLA Speaking Practice screen",
  },
  {
    id: "quiz",
    title: "Quiz",
    text: "Put what you know into practice.",
    detail: "Read a short hint, pick the best answer, and test your understanding one question at a time.",
    image: showQuiz,
    alt: "NOLA Quiz screen",
  },
];

const practiceScreens = [
  {
    id: "grammar",
    label: "01 / GRAMMAR LEVELS",
    image: grammarScreen,
    alt: "NOLA Grammar Levels screen",
    caption: "Start here: follow lessons in order and see which one comes next.",
    position: "below",
  },
  {
    id: "practice",
    label: "02 / PRACTICE QUESTIONS",
    image: practiceScreen,
    alt: "NOLA Practice Questions screen",
    caption: "Apply the lesson: a short hint helps you answer each question.",
    position: "above",
  },
  {
    id: "quiz",
    label: "03 / QUIZ RESULTS",
    image: quizScreen,
    alt: "NOLA Quiz Results screen",
    caption: "Look back: check your score and revisit the topics you missed.",
    position: "above",
  },
  {
    id: "tryout",
    label: "04 / TRYOUT PRACTICE",
    image: tryoutScreen,
    alt: "NOLA Tryout Practice screen",
    caption: "Level up: try a longer, TOEFL-style practice test.",
    position: "above",
  },
];

function App() {
  const rootRef = useRef(null);
  useNolaAnimations(rootRef);
  const [activeFeature, setActiveFeature] = useState(rhythmFeatures[0].id);

  return (
    <>
      {/* NAVBAR - TIDAK DIUBAH */}
      <Navbar />

      <div id="smooth-wrapper" ref={rootRef}>
      <div id="smooth-content">
      <main>
        {/* =====================================================
            A. HERO SECTION (DESAIN AWAL DIPERTAHANKAN)
        ===================================================== */}
        <section id="home" className="hero-section">
          <div className="hero-content">
            <p className="hero-label">YOUR WORLD, YOUR WORDS.</p>

            <h1>
              NOLA – English,
              <br />
              <span>Your Way.</span>
            </h1>

            <p className="hero-description">
              A little curiosity. A little practice. A whole new world.
              Learn English at your pace, with NOLA by your side.
            </p>

            <a href="#features" className="hero-button">
              Start your journey ↗
            </a>

            <p className="hero-subtitle">
              Grammar · Vocabulary · Skills · TOEFL Preparation
            </p>
          </div>

          <div className="hero-visual">
            <span className="deco-dots hero-dots" aria-hidden="true"></span>
            <div className="hero-circle" data-parallax="10"></div>

            {/* Komposit: bingkai HP + layar Home sudah menyatu di satu gambar */}
            <div className="hero-mockup" data-parallax="-6">
              <img
                src={heroMockup}
                alt="NOLA application Home screen inside a phone"
                width="920"
                height="1710"
              />
            </div>

            <div className="hero-husky-wrap" data-parallax="-14">
              <img
                src={husky}
                alt="NOLA Husky Mascot"
                className="hero-husky"
                width="399"
                height="506"
              />
            </div>
          </div>
        </section>

        {/* Pembungkus B - E supaya garis lengkung dekoratif
            bisa melintasi beberapa section seperti di Figma */}
        <div className="journey">
          <svg
            className="journey-line"
            viewBox="0 0 1000 3000"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M 640 0
                 C 760 280, 1010 330, 640 640
                 C 420 830, 850 1000, 560 1250
                 C 380 1420, 620 1620, 420 1900
                 C 300 2080, 520 2300, 600 2480"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          {/* =====================================================
              B. A NEW LANGUAGE
          ===================================================== */}
          <section id="about" className="new-language">
            <h2 className="serif-heading new-language-title" data-lines>
              A new language.
              <br />
              <em>A more confident you.</em>
            </h2>

            <div className="new-language-body">
              <div className="books-visual">
                <div className="books-circle" data-parallax="6"></div>

                <img
                  src={grammarBook}
                  alt="English opens doors - NOLA Grammar book"
                  className="book book-grammar" data-parallax="-8"
                />
                <img
                  src={vocabBook}
                  alt="Make words yours - NOLA Vocabulary book"
                  className="book book-vocab" data-parallax="-14"
                />
                <img
                  src={headphones}
                  alt="Headphones"
                  className="books-headphones" data-parallax="-22"
                />

                <p className="serif-accent small-steps" data-reveal>Small steps.</p>
              </div>

              <div className="new-language-text">
                <h3 data-lines>
                  Built for the way
                  <br />
                  you actually learn.
                </h3>

                <p data-lines>
                  NOLA brings grammar, vocabulary, reading, and speaking
                  into one thoughtful learning space. From your first
                  sentence to TOEFL preparation, find a path that feels
                  like yours.
                </p>

                <div className="pace-potential">
                  <div>
                    <h4>Your pace</h4>
                    <p>
                      Short sessions.
                      <br />
                      Lasting understanding.
                    </p>
                  </div>

                  <div>
                    <h4>Your potential</h4>
                    <p>
                      Everyday confidence.
                      <br />
                      Bigger possibilities.
                    </p>
                  </div>
                </div>

                <p className="serif-accent real-progress" data-reveal>Real progress.</p>
              </div>
            </div>
          </section>

          {/* =====================================================
              C. FIND YOUR RHYTHM
          ===================================================== */}
          <section id="features" className="rhythm">
            <div className="rhythm-top">
              <h2 className="serif-heading" data-lines>
                Find your rhythm.
                <br />
                <em>Build your English.</em>
              </h2>

              <p className="rhythm-note" data-reveal>
                One app. Many ways to move forward.
                <br />
                Follow your curiosity, one lesson at a time.
              </p>
            </div>

            <div className="rhythm-body">
              <ol className="rhythm-list">
                {rhythmFeatures.map((item, index) => {
                  const active = item.id === activeFeature;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        className={`rhythm-item${active ? " is-active" : ""}`}
                        aria-pressed={active}
                        onClick={() => setActiveFeature(item.id)}
                      >
                        <span className="rhythm-number">0{index + 1}</span>
                        <span className="rhythm-copy">
                          <span className="rhythm-title">{item.title}</span>
                          <span className="rhythm-text">{item.text}</span>
                          <span className="rhythm-detail">
                            <span>{item.detail}</span>
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>

              <div className="rhythm-visual">
                <div className="rhythm-circle"></div>

                <div className="rhythm-phone">
                  {rhythmFeatures.map((item) => (
                    <img
                      key={item.id}
                      src={item.image}
                      alt={item.alt}
                      aria-hidden={item.id !== activeFeature}
                      className={item.id === activeFeature ? "is-active" : ""}
                    />
                  ))}
                </div>

                <p className="mini-label">
                  A LITTLE MORE CONFIDENT, EVERY DAY.
                </p>
              </div>
            </div>
          </section>

          {/* =====================================================
              D. A LITTLE PRACTICE
          ===================================================== */}
          <section className="practice">
            <div className="practice-top">
              <h2 className="serif-heading" data-lines>
                A little practice.
                <br />
                <em>A world of possibility.</em>
              </h2>
            </div>

            <p className="practice-note" data-reveal>
              From the first “I get it” to the next challenge.
              <br />
              Take a look inside your learning journey.
            </p>

            <div className="practice-grid">
              {practiceScreens.map((screen) => (
                <figure
                  key={screen.id}
                  className={`practice-item practice-${screen.id}`}
                >
                  <figcaption className="mini-label">
                    {screen.label}
                  </figcaption>

                  <img src={screen.image} alt={screen.alt} width="720" height="1062" />

                  <p className="practice-caption">{screen.caption}</p>
                </figure>
              ))}
            </div>
          </section>

          {/* =====================================================
              E. CAMERA TRANSLATOR
          ===================================================== */}
          <section className="camera">
            <div className="camera-text">
              <span className="camera-badge" data-reveal>ON THE HORIZON</span>

              <h2 className="serif-heading camera-title" data-lines>
                See it.
                <br />
                <em>Understand it.</em>
              </h2>

              <p className="camera-lead" data-reveal>Your world is full of new words.</p>

              <p className="camera-desc" data-lines>
                We’re exploring a camera translation feature inspired by
                Google Lens. Point at everyday text and discover its
                meaning—turning a moment of curiosity into a moment of
                learning.
              </p>

              <ul className="camera-steps">
                <li>01 Point</li>
                <li>02 Discover</li>
                <li>03 Learn</li>
              </ul>
            </div>

            <div className="camera-visual" aria-hidden="true">
              <div className="camera-circle" data-parallax="6"></div>

              <div className="camera-card" data-parallax="-5">
                <p className="camera-card-label">
                  NOLA / THE EVERYDAY SERIES
                </p>

                <div className="camera-frame">
                  <span className="corner corner-tl"></span>
                  <span className="corner corner-tr"></span>
                  <span className="corner corner-bl"></span>
                  <span className="corner corner-br"></span>

                  <p className="camera-hello">
                    Hello,
                    <br />
                    world.
                  </p>
                </div>

                <p className="camera-card-footer">
                  A NEW WAY TO SEE THINGS.
                </p>
              </div>

              <div className="translate-card" data-parallax="-12">
                <p className="translate-lang">ENGLISH → INDONESIAN</p>
                <p className="translate-source">Hello, world.</p>
                <p className="translate-result">Halo, dunia.</p>
              </div>
            </div>
          </section>
        </div>

        {/* =====================================================
            F. CALL TO ACTION
        ===================================================== */}
        <section id="download" className="cta">
          <div className="cta-visual">
            <div className="cta-circle" data-parallax="8"></div>
            <span className="deco-dots cta-dots" aria-hidden="true"></span>
            <div className="cta-husky-wrap">
              <img
                src={husky}
                alt="NOLA Husky Mascot"
                className="cta-husky"
                width="399"
                height="506"
              />
            </div>
            <p className="serif-accent cta-tagline">
              Your pace. Your possibilities.
            </p>
          </div>

          <div className="cta-content">
            <h2 data-lines>
              Start Your
              <br />
              English Journey
              <br />
              Today.
            </h2>

            <p data-lines>
              A new word. A new skill. A new kind of confidence.
              <br />
              Take the first step with NOLA.
            </p>

            <a href="#download" className="cta-button">
              Download NOLA ↗
            </a>

            <small>Big dreams begin with small steps.</small>
          </div>
        </section>
      </main>

      {/* =====================================================
          G. FOOTER
      ===================================================== */}
      <footer className="footer">
        <div className="footer-top">
          <div className="footer-brand">
            <h2 className="footer-logo">NOLA</h2>
            <p>Your world, your way.</p>
          </div>

          <div className="footer-columns">
            <div className="footer-col">
              <h4>EXPLORE</h4>
              <a href="#about">Discover NOLA</a>
              <a href="#features">The learning experience</a>
              <a href="#download">What’s next</a>
            </div>

            <div className="footer-col">
              <h4>KEEP LEARNING</h4>
              <p>
                Grammar. Vocabulary.
                <br />A world of possibilities.
              </p>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© NOLA. Keep your curiosity alive.</p>
          <p>MADE FOR YOUR JOURNEY ↗</p>
        </div>
      </footer>
      </div>
      </div>
    </>
  );
}

export default App;