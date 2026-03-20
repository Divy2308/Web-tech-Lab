// Experiment 6: React State & Hooks (useState, useEffect, useRef)
import { useState, useEffect, useRef } from "react";

// --- Counter with useState ---
function Counter() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);
  return (
    <div className="hook-demo">
      <h3>useState — Counter</h3>
      <div className="counter-display">{count}</div>
      <div className="counter-controls">
        <button className="demo-btn" onClick={() => setCount((c) => c - step)}>− {step}</button>
        <button className="demo-btn danger" onClick={() => setCount(0)}>Reset</button>
        <button className="demo-btn" onClick={() => setCount((c) => c + step)}>+ {step}</button>
      </div>
      <label className="step-label">
        Step:&nbsp;
        <input
          type="range" min={1} max={10} value={step}
          onChange={(e) => setStep(Number(e.target.value))}
          className="step-slider"
        />
        &nbsp;{step}
      </label>
    </div>
  );
}

// --- Stopwatch with useEffect & useRef ---
function Stopwatch() {
  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const intervalRef = useRef(null);
  const startRef = useRef(null);

  useEffect(() => {
    if (running) {
      startRef.current = Date.now() - elapsed;
      intervalRef.current = setInterval(() => {
        setElapsed(Date.now() - startRef.current);
      }, 50);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
    // elapsed intentionally omitted: we only capture it when `running` flips to true
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running]);

  const mins = String(Math.floor(elapsed / 60000)).padStart(2, "0");
  const secs = String(Math.floor((elapsed % 60000) / 1000)).padStart(2, "0");
  const ms = String(Math.floor((elapsed % 1000) / 10)).padStart(2, "0");

  return (
    <div className="hook-demo">
      <h3>useEffect + useRef — Stopwatch</h3>
      <div className="stopwatch-display">
        {mins}:{secs}.<small>{ms}</small>
      </div>
      <div className="counter-controls">
        <button className="demo-btn primary" onClick={() => setRunning((r) => !r)}>
          {running ? "⏸ Pause" : "▶ Start"}
        </button>
        <button className="demo-btn danger" onClick={() => { setRunning(false); setElapsed(0); }}>
          ⏹ Reset
        </button>
      </div>
    </div>
  );
}

// --- Theme Toggle with useState & useEffect ---
function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme-demo", dark ? "dark" : "light");
  }, [dark]);

  return (
    <div className="hook-demo" style={{
      background: dark ? "#1e1e2e" : "#f0f4ff",
      color: dark ? "#cdd6f4" : "#333",
      transition: "all 0.3s",
      borderRadius: "8px",
      padding: "1.5rem",
    }}>
      <h3>useEffect — Theme Toggle</h3>
      <p>Current theme: <strong>{dark ? "🌙 Dark" : "☀️ Light"}</strong></p>
      <p style={{ fontSize: "0.9rem", opacity: 0.8 }}>
        useEffect updates the document attribute whenever the theme state changes.
      </p>
      <button
        className="demo-btn primary"
        onClick={() => setDark((d) => !d)}
      >
        {dark ? "Switch to Light ☀️" : "Switch to Dark 🌙"}
      </button>
    </div>
  );
}

// --- useRef: Text input focus ---
function FocusDemo() {
  const inputRef = useRef(null);
  const [value, setValue] = useState("");

  return (
    <div className="hook-demo">
      <h3>useRef — Focus Input</h3>
      <p style={{ fontSize: "0.9rem", color: "#666" }}>
        <code>useRef</code> holds a reference to the DOM input element, allowing
        programmatic focus without re-rendering.
      </p>
      <div className="demo-input-row">
        <input
          ref={inputRef}
          className="demo-input"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Click 'Focus' to focus this input"
        />
        <button className="demo-btn primary" onClick={() => inputRef.current.focus()}>
          Focus
        </button>
      </div>
      {value && <p className="demo-message">You typed: <strong>{value}</strong></p>}
    </div>
  );
}

export default function Exp6() {
  return (
    <div className="experiment-content">
      <h2>Experiment 6: React State &amp; Hooks</h2>
      <p className="exp-description">
        Demonstrates React&apos;s core hooks — <code>useState</code> for local state,
        <code> useEffect</code> for side effects, and <code>useRef</code> for DOM
        references and mutable values.
      </p>

      <div className="hooks-grid">
        <Counter />
        <Stopwatch />
        <ThemeToggle />
        <FocusDemo />
      </div>

      <div className="code-highlight">
        <h3>Key Concepts</h3>
        <ul>
          <li><code>useState(initialValue)</code> — local state with setter function</li>
          <li><code>useEffect(fn, [deps])</code> — runs side effects after render</li>
          <li><code>useRef(null)</code> — persistent mutable ref, no re-render on change</li>
          <li>Cleanup function in <code>useEffect</code> to clear intervals</li>
        </ul>
      </div>
    </div>
  );
}
