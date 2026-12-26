
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, X, RotateCcw } from "lucide-react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import "./QuickQuiz.css";

const LETTERS = ["A", "B", "C", "D"];

const QUESTIONS = [
  {
    q: "She usually ___ to school.",
    o: ["walk", "walks", "walking", "to walk"],
    answer: 1,
    why: "In the simple present, a verb takes -s after he, she, or it."
  },
  {
    q: "They ___ students at my school.",
    o: ["am", "is", "are", "be"],
    answer: 2,
    why: "Use “are” with they, we, and you. “Am” goes with I, and “is” with he, she, or it."
  },
  {
    q: "I have lived here ___ 2020.",
    o: ["for", "since", "during", "at"],
    answer: 1,
    why: "“Since” marks a starting point (2020). “For” is used with a length of time."
  },
  {
    q: "Look! The baby ___.",
    o: ["is sleeping", "sleeps", "slept", "sleep"],
    answer: 0,
    why: "“Look!” points to something happening now, so use the present continuous: is + verb-ing."
  },
  {
    q: "We ___ a great film last night.",
    o: ["see", "seen", "have seen", "saw"],
    answer: 3,
    why: "“Last night” is a finished time, so use the simple past. The past of see is saw."
  },
];

const TOTAL = QUESTIONS.length;
const empty = () => Array(TOTAL).fill(null);
const pad = (n) => String(n).padStart(2, "0");

const feedback = (s) =>
  s >= 90 ? "Excellent Work!" :
  s >= 70 ? "Great Job!" :
  s >= 50 ? "Good Effort!" :
  "Keep Practicing!";

export default function QuickQuiz() {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState(empty);
  const [finished, setFinished] = useState(false);
  const [confirming, setConfirming] = useState(false);

  const panelRef = useRef(null);
  const shouldScrollToPanel = useRef(false);

  const item = QUESTIONS[index];
  const selectedAnswer = answers[index];
  const hasAnswered = selectedAnswer !== null;
  const isCorrect = selectedAnswer === item.answer;

  const answered = answers.filter((a) => a !== null).length;
  const correct = answers.filter(
    (a, i) => a === QUESTIONS[i].answer
  ).length;

  const score = Math.round((correct / TOTAL) * 100);

  useEffect(() => {
    if (!shouldScrollToPanel.current) return;

    shouldScrollToPanel.current = false;

    ScrollTrigger.refresh();

    const smoother = ScrollSmoother.get();

    if (smoother && panelRef.current) {
      smoother.scrollTo(panelRef.current, false, "top 100px");
    } else {
      panelRef.current?.scrollIntoView({
        block: "start",
        behavior: "smooth",
      });
    }
  }, [finished]);

  const go = (i) => {
    setIndex(i);
    setConfirming(false);
  };

  // Jawaban hanya bisa dipilih satu kali
  const choose = (choice) => {
    if (answers[index] !== null) return;

    setAnswers((prev) =>
      prev.map((a, i) => (i === index ? choice : a))
    );

    setConfirming(false);
  };

  const finish = () => {
    if (answered < TOTAL && !confirming) {
      setConfirming(true);
      return;
    }

    shouldScrollToPanel.current = true;
    setFinished(true);
  };

  const reset = () => {
    shouldScrollToPanel.current = true;
    setAnswers(empty());
    setIndex(0);
    setConfirming(false);
    setFinished(false);
  };

  return (
    <div className={`ft-quiz-grid${finished ? " is-finished" : ""}`}>
      <div className="ft-card ft-card--tint ft-quick-quiz" data-reveal>
        <p className="ft-label">QUICK QUIZ</p>

        <span className="ft-pill ft-pill--sm">
          {finished
            ? "COMPLETED"
            : `QUESTION ${pad(index + 1)} / ${TOTAL}`}
        </span>

        <div
          className="qz-progress"
          role="progressbar"
          aria-label="Quiz progress"
          aria-valuemin={1}
          aria-valuemax={TOTAL}
          aria-valuenow={finished ? TOTAL : index + 1}
        >
          <span
            style={{
              width: `${finished ? 100 : ((index + 1) / TOTAL) * 100}%`,
            }}
          />
        </div>

        <p className="ft-card-hint" aria-live="polite">
          {answered} of {TOTAL} answered
        </p>

        <div className="qz-map">
          {QUESTIONS.map((question, i) => (
            <span
              key={question.q}
              className={`${answers[i] !== null ? "is-answered" : ""}${!finished && i === index ? " is-current" : ""}`}
            >
              {i + 1}
            </span>
          ))}
        </div>

        <p className="ft-caption ft-caption--sm">
          Short practice. Clearer understanding.
        </p>
      </div>

      <div className="ft-toefl" data-reveal>
        <div className="qz-anchor" ref={panelRef}>
          <div className="ft-toefl-bar">
            <span>NOLA&nbsp;&nbsp;/&nbsp;&nbsp;TOEFL-STYLE PRACTICE</span>
          </div>

          {finished ? (
            <div className="ft-toefl-body qz-fade qz-results">
              <p className="ft-label">YOUR QUIZ RESULTS</p>

              <p className="qz-score">
                {score}
                <small> / 100</small>
              </p>

              <p className="ft-question ft-question--lg">
                {feedback(score)}
              </p>

              <dl className="qz-stats">
                <div>
                  <dt>Correct</dt>
                  <dd>{correct}</dd>
                </div>
                <div>
                  <dt>Incorrect</dt>
                  <dd>{TOTAL - correct}</dd>
                </div>
                <div>
                  <dt>Accuracy</dt>
                  <dd>{score}%</dd>
                </div>
              </dl>

              {answered < TOTAL && (
                <p className="ft-card-hint">
                  Incorrect includes {TOTAL - answered} unanswered.
                </p>
              )}

              <h3 className="qz-review-title">Review Answers</h3>

              <ol className="qz-review">
                {QUESTIONS.map((question, i) => {
                  const mine = answers[i];
                  const ok = mine === question.answer;

                  const label = (c) =>
                    `${LETTERS[c]}. ${question.o[c]}`;

                  return (
                    <li
                      key={question.q}
                      className={ok ? "is-correct" : "is-wrong"}
                    >
                      <div className="qz-status">
                        <span>Question {i + 1}</span>
                        <strong>
                          {ok ? (
                            <Check size={15} />
                          ) : (
                            <X size={15} />
                          )}
                          {ok ? "Correct" : "Incorrect"}
                        </strong>
                      </div>

                      <p className="qz-review-q">{question.q}</p>

                      <p>
                        Your answer:{" "}
                        <b>
                          {mine === null
                            ? "Not answered"
                            : label(mine)}
                        </b>
                      </p>

                      <p>
                        Correct answer: <b>{label(question.answer)}</b>
                      </p>

                      <p className="qz-why">{question.why}</p>
                    </li>
                  );
                })}
              </ol>

              <div className="ft-toefl-foot qz-end">
                <button
                  type="button"
                  className="ft-btn ft-btn--sm"
                  onClick={reset}
                >
                  <RotateCcw size={15} /> Try Again
                </button>
              </div>
            </div>
          ) : (
            <div className="ft-toefl-body">
              <div key={index} className="qz-fade">
                <p className="ft-label">
                  STRUCTURE &amp; WRITTEN EXPRESSION
                </p>

                <p className="ft-card-hint">
                  Question {index + 1} of {TOTAL}
                </p>

                <p className="ft-question ft-question--lg">
                  {item.q}
                </p>

                <div className="ft-options ft-options--grid">
                  {item.o.map((text, c) => {
                    const selected = selectedAnswer === c;

                    return (
                      <button
                        type="button"
                        key={text}
                        disabled={hasAnswered}
                        className={`ft-opt qz-opt${selected ? " is-selected" : ""}`}
                        aria-pressed={selected}
                        onClick={() => choose(c)}
                      >
                        <span className="ft-opt-letter">
                          {LETTERS[c]}
                        </span>

                        <span className="ft-opt-text">{text}</span>

                        {selected && (
                          <Check className="ft-opt-check" size={18} />
                        )}
                      </button>
                    );
                  })}
                </div>

                {hasAnswered && (
                  <div
                    className="qz-live-feedback"
                    role="status"
                    style={{
                      marginTop: "20px",
                      padding: "16px 18px",
                      borderRadius: "12px",
                      background: isCorrect ? "#eaf7ef" : "#fff0ef",
                      border: `1px solid ${isCorrect ? "#a9d9b8" : "#f0b8b4"}`,
                      color: isCorrect ? "#216b3b" : "#a6322b",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        fontWeight: 700,
                        marginBottom: "8px",
                      }}
                    >
                      {isCorrect ? (
                        <>
                          <Check size={18} />
                          Correct!
                        </>
                      ) : (
                        <>
                          <X size={18} />
                          Incorrect!
                        </>
                      )}
                    </div>

                    {!isCorrect && (
                      <p style={{ margin: "0 0 8px", color: "#a6322b" }}>
                        Correct answer:{" "}
                        <strong>
                          {LETTERS[item.answer]}. {item.o[item.answer]}
                        </strong>
                      </p>
                    )}

                    <p style={{ margin: 0, lineHeight: 1.6 }}>
                      {item.why}
                    </p>
                  </div>
                )}
              </div>

              {confirming && (
                <p className="qz-warning" role="alert">
                  You still have {TOTAL - answered} unanswered
                  question(s). They will count as incorrect.
                  Press “Finish anyway” to submit, or go back and
                  answer them.
                </p>
              )}

              <div className="ft-toefl-foot">
                <button
                  type="button"
                  className="ft-prev qz-prev"
                  disabled={index === 0}
                  onClick={() => go(index - 1)}
                >
                  <ArrowLeft size={15} strokeWidth={1.8} />
                  Previous
                </button>

                <button
                  type="button"
                  className="ft-btn ft-btn--sm"
                  onClick={() => {
                    if (index < TOTAL - 1) {
                      go(index + 1);
                    } else {
                      finish();
                    }
                  }}
                >
                  {index < TOTAL - 1
                    ? "Next Question"
                    : confirming
                      ? "Finish anyway"
                      : "Finish Quiz"}

                  <ArrowRight size={15} strokeWidth={1.8} />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
