// Experiment 9: CSS Animations
import { useState } from "react";

const ANIMATIONS = [
  {
    id: "bounce",
    name: "Bounce",
    emoji: "🏀",
    description: "Simulates a bouncing ball using @keyframes translateY.",
  },
  {
    id: "spin",
    name: "Spin",
    emoji: "🌀",
    description: "Continuous 360° rotation using transform: rotate().",
  },
  {
    id: "pulse",
    name: "Pulse",
    emoji: "💓",
    description: "Scale oscillation to create a heartbeat-like effect.",
  },
  {
    id: "fade",
    name: "Fade In/Out",
    emoji: "🌫️",
    description: "Opacity animation for smooth entrance/exit transitions.",
  },
  {
    id: "slide",
    name: "Slide",
    emoji: "➡️",
    description: "Horizontal slide using translateX keyframes.",
  },
  {
    id: "shake",
    name: "Shake",
    emoji: "📳",
    description: "Quick left-right motion to draw attention.",
  },
];

const EASING_OPTIONS = [
  "ease", "ease-in", "ease-out", "ease-in-out", "linear",
  "cubic-bezier(0.68, -0.55, 0.27, 1.55)",
];

function AnimCard({ anim, active, onToggle, duration, easing }) {
  return (
    <div className="anim-card">
      <div
        className={`anim-box ${active ? `anim-${anim.id}` : ""}`}
        style={active ? {
          animationDuration: `${duration}s`,
          animationTimingFunction: easing,
        } : {}}
      >
        <span className="anim-emoji">{anim.emoji}</span>
      </div>
      <div className="anim-info">
        <strong>{anim.name}</strong>
        <p>{anim.description}</p>
      </div>
      <button
        className={`demo-btn ${active ? "danger" : "primary"} small`}
        onClick={() => onToggle(anim.id)}
      >
        {active ? "⏹ Stop" : "▶ Play"}
      </button>
    </div>
  );
}

function LoadingDots() {
  return (
    <div className="loading-dots-demo">
      <span className="dot" style={{ animationDelay: "0s" }}></span>
      <span className="dot" style={{ animationDelay: "0.2s" }}></span>
      <span className="dot" style={{ animationDelay: "0.4s" }}></span>
    </div>
  );
}

function ProgressBar() {
  const [progress, setProgress] = useState(0);
  const [running, setRunning] = useState(false);

  function start() {
    setProgress(0);
    setRunning(true);
    let val = 0;
    const id = setInterval(() => {
      val += Math.random() * 10;
      if (val >= 100) { val = 100; clearInterval(id); setRunning(false); }
      setProgress(Math.floor(val));
    }, 200);
  }

  return (
    <div className="progress-demo">
      <div className="progress-track">
        <div
          className="progress-fill"
          style={{ width: `${progress}%`, transition: "width 0.2s ease" }}
        />
      </div>
      <span>{progress}%</span>
      <button className="demo-btn primary small" onClick={start} disabled={running}>
        {running ? "Loading..." : "▶ Simulate Load"}
      </button>
    </div>
  );
}

export default function Exp9() {
  const [activeAnims, setActiveAnims] = useState(new Set());
  const [duration, setDuration] = useState(1);
  const [easing, setEasing] = useState("ease");

  function toggleAnim(id) {
    setActiveAnims((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function playAll() {
    setActiveAnims(new Set(ANIMATIONS.map((a) => a.id)));
  }

  function stopAll() {
    setActiveAnims(new Set());
  }

  return (
    <div className="experiment-content">
      <h2>Experiment 9: CSS Animations</h2>
      <p className="exp-description">
        Demonstrates CSS animation techniques — keyframes, transitions, timing
        functions, and delay. Control duration and easing live.
      </p>

      <div className="anim-controls">
        <label>
          Duration: <strong>{duration}s</strong>
          <input
            type="range" min={0.2} max={3} step={0.1} value={duration}
            onChange={(e) => setDuration(Number(e.target.value))}
            className="step-slider"
          />
        </label>
        <label>
          Easing:&nbsp;
          <select
            className="demo-select"
            value={easing}
            onChange={(e) => setEasing(e.target.value)}
          >
            {EASING_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        </label>
        <div>
          <button className="demo-btn primary small" onClick={playAll}>▶ Play All</button>
          <button className="demo-btn small" onClick={stopAll} style={{ marginLeft: "0.5rem" }}>⏹ Stop All</button>
        </div>
      </div>

      <div className="anim-grid">
        {ANIMATIONS.map((anim) => (
          <AnimCard
            key={anim.id}
            anim={anim}
            active={activeAnims.has(anim.id)}
            onToggle={toggleAnim}
            duration={duration}
            easing={easing}
          />
        ))}
      </div>

      <div className="anim-extras">
        <h3>Loading Animations</h3>
        <LoadingDots />

        <h3 style={{ marginTop: "1.5rem" }}>Animated Progress Bar</h3>
        <ProgressBar />
      </div>

      <div className="code-highlight">
        <h3>Key Concepts</h3>
        <ul>
          <li><code>@keyframes</code> — define animation steps</li>
          <li><code>animation-name</code>, <code>animation-duration</code>, <code>animation-timing-function</code></li>
          <li><code>animation-iteration-count: infinite</code> for looping</li>
          <li>CSS <code>transition</code> for smooth property changes</li>
        </ul>
      </div>
    </div>
  );
}
