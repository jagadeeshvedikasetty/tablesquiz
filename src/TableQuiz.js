import { useState, useEffect, useRef } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Fredoka+One&family=Nunito:wght@400;600;700;800&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    font-family: 'Nunito', sans-serif;
    background: #0f0c29;
    min-height: 100vh;
  }

  .app {
    min-height: 100vh;
    background: linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 24px;
    position: relative;
    overflow: hidden;
  }

  .star {
    position: absolute;
    border-radius: 50%;
    background: #fff;
    opacity: 0;
    animation: twinkle var(--d, 3s) ease-in-out infinite var(--delay, 0s);
  }
  @keyframes twinkle {
    0%, 100% { opacity: 0; transform: scale(0.5); }
    50% { opacity: var(--op, 0.6); transform: scale(1); }
  }

  .title {
    font-family: 'Fredoka One', cursive;
    font-size: clamp(2rem, 6vw, 3.5rem);
    color: #fff;
    text-align: center;
    letter-spacing: 1px;
    margin-bottom: 8px;
    text-shadow: 0 0 30px rgba(255,200,80,0.5);
    animation: floatTitle 3s ease-in-out infinite;
  }
  @keyframes floatTitle {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-6px); }
  }

  .subtitle {
    font-size: 1rem;
    color: rgba(255,255,255,0.5);
    margin-bottom: 36px;
    text-align: center;
    font-weight: 600;
    letter-spacing: 2px;
    text-transform: uppercase;
  }

  .card {
    background: rgba(255,255,255,0.06);
    border: 1px solid rgba(255,255,255,0.12);
    backdrop-filter: blur(16px);
    border-radius: 28px;
    padding: 40px 44px;
    width: 100%;
    max-width: 520px;
    box-shadow: 0 30px 80px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.1);
    position: relative;
  }

  .entry-label {
    font-family: 'Fredoka One', cursive;
    font-size: 1.1rem;
    color: rgba(255,255,255,0.7);
    margin-bottom: 14px;
    display: block;
    letter-spacing: 1px;
  }

  .entry-row {
    display: flex;
    gap: 12px;
    align-items: center;
  }

  .num-input {
    flex: 1;
    background: rgba(255,255,255,0.08);
    border: 2px solid rgba(255,255,255,0.15);
    border-radius: 16px;
    color: #fff;
    font-family: 'Fredoka One', cursive;
    font-size: 2rem;
    text-align: center;
    padding: 14px 12px;
    outline: none;
    transition: border-color 0.2s, background 0.2s;
    width: 100%;
  }
  .num-input:focus {
    border-color: #ffd166;
    background: rgba(255,209,102,0.08);
  }
  .num-input::placeholder { color: rgba(255,255,255,0.25); }

  .start-btn {
    background: linear-gradient(135deg, #ffd166, #ef9a3d);
    border: none;
    border-radius: 16px;
    color: #1a1033;
    font-family: 'Fredoka One', cursive;
    font-size: 1.1rem;
    padding: 16px 28px;
    cursor: pointer;
    transition: transform 0.15s, box-shadow 0.15s;
    box-shadow: 0 8px 24px rgba(255,193,80,0.35);
    white-space: nowrap;
  }
  .start-btn:hover { transform: translateY(-2px); box-shadow: 0 12px 28px rgba(255,193,80,0.5); }
  .start-btn:active { transform: scale(0.97); }

  .progress-wrap { margin-bottom: 24px; }
  .progress-info {
    display: flex;
    justify-content: space-between;
    margin-bottom: 8px;
    font-size: 0.82rem;
    color: rgba(255,255,255,0.45);
    font-weight: 700;
    letter-spacing: 1px;
    text-transform: uppercase;
  }
  .progress-track {
    height: 8px;
    background: rgba(255,255,255,0.08);
    border-radius: 99px;
    overflow: hidden;
  }
  .progress-fill {
    height: 100%;
    background: linear-gradient(90deg, #06d6a0, #1bb7ff);
    border-radius: 99px;
    transition: width 0.5s cubic-bezier(0.34,1.56,0.64,1);
  }

  .question-row {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 14px;
    margin-bottom: 28px;
    flex-wrap: wrap;
  }

  .q-part {
    font-family: 'Fredoka One', cursive;
    font-size: clamp(2rem, 7vw, 3rem);
    color: #fff;
    text-shadow: 0 4px 20px rgba(255,255,255,0.15);
  }
  .q-equals {
    font-family: 'Fredoka One', cursive;
    font-size: clamp(2rem, 7vw, 3rem);
    color: #ffd166;
  }

  .ans-input {
    background: rgba(255,255,255,0.08);
    border: 2.5px solid rgba(255,255,255,0.2);
    border-radius: 14px;
    color: #fff;
    font-family: 'Fredoka One', cursive;
    font-size: clamp(1.8rem, 6vw, 2.6rem);
    text-align: center;
    padding: 10px 8px;
    width: 130px;
    outline: none;
    transition: border-color 0.2s, background 0.2s, transform 0.15s;
  }
  .ans-input:focus { border-color: #ffd166; background: rgba(255,209,102,0.08); }
  .ans-input.correct { border-color: #06d6a0; background: rgba(6,214,160,0.12); animation: pop 0.35s ease; }
  .ans-input.wrong { border-color: #ef476f; background: rgba(239,71,111,0.1); animation: shake 0.4s ease; }

  @keyframes pop {
    0% { transform: scale(1); }
    40% { transform: scale(1.12); }
    100% { transform: scale(1); }
  }
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    20% { transform: translateX(-8px); }
    40% { transform: translateX(8px); }
    60% { transform: translateX(-6px); }
    80% { transform: translateX(6px); }
  }

  .submit-btn {
    width: 100%;
    background: linear-gradient(135deg, #6c63ff, #9b59b6);
    border: none;
    border-radius: 16px;
    color: #fff;
    font-family: 'Fredoka One', cursive;
    font-size: 1.2rem;
    padding: 16px;
    cursor: pointer;
    margin-bottom: 18px;
    transition: transform 0.15s, box-shadow 0.15s;
    box-shadow: 0 8px 24px rgba(108,99,255,0.4);
    letter-spacing: 1px;
  }
  .submit-btn:hover { transform: translateY(-2px); box-shadow: 0 12px 30px rgba(108,99,255,0.55); }
  .submit-btn:active { transform: scale(0.98); }
  .submit-btn:disabled { opacity: 0.4; cursor: not-allowed; transform: none; }

  .feedback {
    border-radius: 14px;
    padding: 14px 18px;
    text-align: center;
    font-family: 'Fredoka One', cursive;
    font-size: 1.1rem;
    letter-spacing: 0.5px;
    animation: slideUp 0.3s ease;
    margin-bottom: 4px;
  }
  @keyframes slideUp {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .feedback.correct {
    background: rgba(6,214,160,0.15);
    border: 1.5px solid rgba(6,214,160,0.4);
    color: #06d6a0;
  }
  .feedback.wrong {
    background: rgba(239,71,111,0.12);
    border: 1.5px solid rgba(239,71,111,0.35);
    color: #ef476f;
  }

  .next-btn {
    width: 100%;
    background: linear-gradient(135deg, #06d6a0, #0abde3);
    border: none;
    border-radius: 16px;
    color: #fff;
    font-family: 'Fredoka One', cursive;
    font-size: 1.15rem;
    padding: 15px;
    cursor: pointer;
    margin-top: 14px;
    transition: transform 0.15s, box-shadow 0.15s;
    box-shadow: 0 8px 24px rgba(6,214,160,0.35);
    letter-spacing: 1px;
  }
  .next-btn:hover { transform: translateY(-2px); }
  .next-btn:active { transform: scale(0.98); }

  .score-row {
    display: flex;
    gap: 10px;
    margin-bottom: 24px;
  }
  .chip {
    flex: 1;
    background: rgba(255,255,255,0.06);
    border: 1px solid rgba(255,255,255,0.1);
    border-radius: 14px;
    padding: 10px 8px;
    text-align: center;
  }
  .chip-val {
    font-family: 'Fredoka One', cursive;
    font-size: 1.6rem;
    display: block;
  }
  .chip-val.green { color: #06d6a0; }
  .chip-val.red { color: #ef476f; }
  .chip-val.blue { color: #74b9ff; }
  .chip-label { font-size: 0.72rem; color: rgba(255,255,255,0.4); text-transform: uppercase; letter-spacing: 1px; font-weight: 700; }

  .results-icon {
    font-size: 4rem;
    text-align: center;
    margin-bottom: 10px;
    animation: bounceIn 0.5s cubic-bezier(0.34,1.56,0.64,1);
  }
  @keyframes bounceIn {
    0% { transform: scale(0); }
    100% { transform: scale(1); }
  }
  .results-title {
    font-family: 'Fredoka One', cursive;
    font-size: 2rem;
    color: #fff;
    text-align: center;
    margin-bottom: 6px;
  }
  .results-sub {
    color: rgba(255,255,255,0.5);
    text-align: center;
    font-size: 0.95rem;
    margin-bottom: 28px;
    font-weight: 600;
  }
  .results-score {
    font-family: 'Fredoka One', cursive;
    font-size: 3.5rem;
    color: #ffd166;
    text-align: center;
    margin-bottom: 6px;
    text-shadow: 0 0 30px rgba(255,209,102,0.5);
  }
  .results-detail {
    color: rgba(255,255,255,0.4);
    text-align: center;
    font-size: 0.9rem;
    margin-bottom: 28px;
  }
  .replay-btn {
    width: 100%;
    background: linear-gradient(135deg, #ffd166, #ef9a3d);
    border: none;
    border-radius: 16px;
    color: #1a1033;
    font-family: 'Fredoka One', cursive;
    font-size: 1.2rem;
    padding: 16px;
    cursor: pointer;
    transition: transform 0.15s, box-shadow 0.15s;
    box-shadow: 0 8px 24px rgba(255,193,80,0.35);
  }
  .replay-btn:hover { transform: translateY(-2px); }

  .confetti-piece {
    position: fixed;
    width: 10px;
    height: 10px;
    border-radius: 2px;
    animation: confettiFall var(--dur) ease-in forwards;
    top: -20px;
    left: var(--left);
    background: var(--color);
    transform: rotate(var(--rot));
  }
  @keyframes confettiFall {
    0% { top: -20px; opacity: 1; transform: rotate(0deg) translateX(0); }
    100% { top: 110vh; opacity: 0; transform: rotate(720deg) translateX(var(--drift)); }
  }

  .table-badge {
    display: inline-block;
    background: linear-gradient(135deg, #ffd166, #ef9a3d);
    color: #1a1033;
    font-family: 'Fredoka One', cursive;
    font-size: 0.9rem;
    padding: 4px 14px;
    border-radius: 99px;
    margin-bottom: 20px;
    letter-spacing: 1px;
  }

  .error-msg {
    color: #ef476f;
    font-size: 0.85rem;
    font-weight: 700;
    margin-top: 10px;
    text-align: center;
    animation: slideUp 0.2s ease;
  }
`;

const TOTAL = 10;
const COLORS = ["#ffd166","#06d6a0","#ef476f","#74b9ff","#ff9f43","#a29bfe","#fd79a8","#55efc4"];

function Stars() {
  const stars = Array.from({ length: 40 }, (_, i) => ({
    id: i,
    size: Math.random() * 3 + 1,
    top: Math.random() * 100,
    left: Math.random() * 100,
    dur: (Math.random() * 3 + 2).toFixed(1),
    delay: (Math.random() * 4).toFixed(1),
    op: (Math.random() * 0.5 + 0.2).toFixed(2),
  }));
  return stars.map(s => (
    <div key={s.id} className="star" style={{
      width: s.size, height: s.size,
      top: `${s.top}%`, left: `${s.left}%`,
      "--d": `${s.dur}s`, "--delay": `${s.delay}s`, "--op": s.op
    }} />
  ));
}

function Confetti() {
  const pieces = Array.from({ length: 60 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    dur: `${(Math.random() * 2 + 2).toFixed(1)}s`,
    rot: `${Math.random() * 360}deg`,
    drift: `${(Math.random() - 0.5) * 200}px`,
  }));
  return pieces.map(p => (
    <div key={p.id} className="confetti-piece" style={{
      "--left": p.left, "--color": p.color,
      "--dur": p.dur, "--rot": p.rot, "--drift": p.drift
    }} />
  ));
}

export default function TableQuiz() {
  const [screen, setScreen] = useState("entry");
  const [tableNum, setTableNum] = useState("");
  const [inputError, setInputError] = useState("");
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState(null);
  const [correctAns, setCorrectAns] = useState(null);
  const [score, setScore] = useState(0);
  const [wrong, setWrong] = useState(0);
  const [inputState, setInputState] = useState("");
  const [showConfetti, setShowConfetti] = useState(false);
  const ansRef = useRef(null);

  useEffect(() => {
    const el = document.createElement("style");
    el.textContent = styles;
    document.head.appendChild(el);
    return () => document.head.removeChild(el);
  }, []);

  useEffect(() => {
    if (screen === "quiz" && ansRef.current) ansRef.current.focus();
  }, [screen, current]);

  function buildQuestions(n) {
    const order = Array.from({ length: TOTAL }, (_, i) => i + 1);
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    return order.map(m => ({ multiplier: m, answer: n * m }));
  }

  function handleStart() {
    const n = parseInt(tableNum);
    if (!tableNum || isNaN(n) || n < 1 || n > 99) {
      setInputError("Please enter a number between 1 and 99.");
      return;
    }
    setInputError("");
    const qs = buildQuestions(n);
    setQuestions(qs);
    setCurrent(0);
    setScore(0);
    setWrong(0);
    setAnswer("");
    setFeedback(null);
    setCorrectAns(null);
    setInputState("");
    setScreen("quiz");
  }

  function handleSubmit() {
    if (feedback !== null) return;
    const userAns = parseInt(answer);
    const q = questions[current];
    const isCorrect = userAns === q.answer;
    if (isCorrect) {
      setScore(s => s + 1);
      setFeedback("correct");
      setInputState("correct");
    } else {
      setWrong(w => w + 1);
      setFeedback("wrong");
      setCorrectAns(q.answer);
      setInputState("wrong");
    }
  }

  function handleNext() {
    if (current + 1 >= TOTAL) {
      if (score === TOTAL - 1 && feedback === "correct") {
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 4000);
      }
      setScreen("results");
    } else {
      setCurrent(c => c + 1);
      setAnswer("");
      setFeedback(null);
      setCorrectAns(null);
      setInputState("");
      setTimeout(() => ansRef.current?.focus(), 50);
    }
  }

  function handleKeyDown(e) {
    if (e.key === "Enter") {
      if (feedback === null) handleSubmit();
      else handleNext();
    }
  }

  function handleRestart() {
    setScreen("entry");
    setTableNum("");
    setFeedback(null);
    setCorrectAns(null);
    setInputState("");
    setShowConfetti(false);
  }

  const q = questions[current];
  const pct = screen === "quiz" ? ((current / TOTAL) * 100).toFixed(0) : 0;
  const finalPct = TOTAL > 0 ? Math.round((score / TOTAL) * 100) : 0;

  const getFinalMessage = () => {
    if (score === TOTAL) return { icon: "🏆", title: "PERFECT SCORE!", sub: "You're a Math Superstar!" };
    if (score >= 8) return { icon: "🌟", title: "Excellent!", sub: "Almost perfect — keep it up!" };
    if (score >= 5) return { icon: "👍", title: "Good Job!", sub: "Practice makes perfect!" };
    return { icon: "💪", title: "Keep Practicing!", sub: "You'll get there — try again!" };
  };

  return (
    <div className="app">
      <Stars />
      {showConfetti && <Confetti />}

      <div className="title"> Times Tables</div>
      <div className="subtitle">Master your multiplication</div>

      <div className="card">

        {/* ENTRY SCREEN */}
        {screen === "entry" && (
          <>
            <span className="entry-label">Enter a table number to practice:</span>
            <div className="entry-row">
              <input
                className="num-input"
                type="number"
                min="1"
                max="99"
                placeholder="e.g. 12"
                value={tableNum}
                onChange={e => { setTableNum(e.target.value); setInputError(""); }}
                onKeyDown={e => e.key === "Enter" && handleStart()}
              />
              <button className="start-btn" onClick={handleStart}>START →</button>
            </div>
            {inputError && <div className="error-msg">{inputError}</div>}
          </>
        )}

        {/* QUIZ SCREEN */}
        {screen === "quiz" && q && (
          <>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <span className="table-badge">📚 Table of {parseInt(tableNum)}</span>
              <span style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.82rem", fontWeight: 700 }}>
                Q {current + 1} / {TOTAL}
              </span>
            </div>

            <div className="score-row">
              <div className="chip">
                <span className="chip-val green">{score}</span>
                <span className="chip-label">Correct</span>
              </div>
              <div className="chip">
                <span className="chip-val red">{wrong}</span>
                <span className="chip-label">Wrong</span>
              </div>
              <div className="chip">
                <span className="chip-val blue">{TOTAL - current - (feedback ? 1 : 0)}</span>
                <span className="chip-label">Left</span>
              </div>
            </div>

            <div className="progress-wrap">
              <div className="progress-info">
                <span>Progress</span>
                <span>{pct}%</span>
              </div>
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${pct}%` }} />
              </div>
            </div>

            <div className="question-row">
              <span className="q-part">{parseInt(tableNum)}</span>
              <span className="q-part">×</span>
              <span className="q-part">{q.multiplier}</span>
              <span className="q-equals">=</span>
              <input
                ref={ansRef}
                className={`ans-input ${inputState}`}
                type="number"
                placeholder="?"
                value={answer}
                onChange={e => setAnswer(e.target.value)}
                onKeyDown={handleKeyDown}
                disabled={feedback !== null}
              />
            </div>

            {feedback === null && (
              <button className="submit-btn" onClick={handleSubmit} disabled={answer === ""}>
                CHECK ANSWER ✓
              </button>
            )}

            {feedback === "correct" && (
              <>
                <div className="feedback correct">
                  🎉 Excellent! {parseInt(tableNum)} × {q.multiplier} = {q.answer} ✓
                </div>
                <button className="next-btn" onClick={handleNext}>
                  {current + 1 < TOTAL ? "NEXT QUESTION →" : "SEE RESULTS 🏁"}
                </button>
              </>
            )}

            {feedback === "wrong" && (
              <>
                <div className="feedback wrong">
                  ❌ Wrong! The correct answer is <strong>{correctAns}</strong>
                  &nbsp;({parseInt(tableNum)} × {q.multiplier} = {correctAns})
                </div>
                <button className="next-btn" onClick={handleNext}>
                  {current + 1 < TOTAL ? "NEXT QUESTION →" : "SEE RESULTS 🏁"}
                </button>
              </>
            )}
          </>
        )}

        {/* RESULTS SCREEN */}
        {screen === "results" && (() => {
          const msg = getFinalMessage();
          return (
            <>
              <div className="results-icon">{msg.icon}</div>
              <div className="results-title">{msg.title}</div>
              <div className="results-sub">{msg.sub}</div>
              <div className="results-score">{score}/{TOTAL}</div>
              <div className="results-detail">
                You scored {finalPct}% on the {parseInt(tableNum)} times table
              </div>
              <div className="score-row">
                <div className="chip">
                  <span className="chip-val green">{score}</span>
                  <span className="chip-label">Correct</span>
                </div>
                <div className="chip">
                  <span className="chip-val red">{wrong}</span>
                  <span className="chip-label">Wrong</span>
                </div>
                <div className="chip">
                  <span className="chip-val blue">{finalPct}%</span>
                  <span className="chip-label">Score</span>
                </div>
              </div>
              <button className="replay-btn" onClick={handleRestart}>
                🔄 PLAY AGAIN
              </button>
            </>
          );
        })()}

      </div>
    </div>
  );
}
