import { useState } from "react";
import Exp1 from "./experiments/Exp1";
import Exp2 from "./experiments/Exp2";
import Exp3 from "./experiments/Exp3";
import Exp4 from "./experiments/Exp4";
import Exp5 from "./experiments/Exp5";
import Exp6 from "./experiments/Exp6";
import Exp7 from "./experiments/Exp7";
import Exp8 from "./experiments/Exp8";
import Exp9 from "./experiments/Exp9";
import Exp10 from "./experiments/Exp10";
import "./App.css";

const EXPERIMENTS = [
  { id: 1, title: "Static HTML & CSS", icon: "🌐", component: Exp1 },
  { id: 2, title: "DOM Manipulation", icon: "🖱️", component: Exp2 },
  { id: 3, title: "Form Validation", icon: "📋", component: Exp3 },
  { id: 4, title: "Responsive Design", icon: "📱", component: Exp4 },
  { id: 5, title: "React Components", icon: "🧩", component: Exp5 },
  { id: 6, title: "React Hooks", icon: "🪝", component: Exp6 },
  { id: 7, title: "Fetch API", icon: "🔗", component: Exp7 },
  { id: 8, title: "Local Storage", icon: "💾", component: Exp8 },
  { id: 9, title: "CSS Animations", icon: "✨", component: Exp9 },
  { id: 10, title: "Canvas Drawing", icon: "🎨", component: Exp10 },
];

export default function App() {
  const [active, setActive] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const ActiveComponent = active ? EXPERIMENTS[active - 1].component : null;

  return (
    <div className="app-layout">
      <header className="app-header">
        <button
          className="sidebar-toggle"
          onClick={() => setSidebarOpen((s) => !s)}
          aria-label="Toggle sidebar"
        >
          ☰
        </button>
        <div className="header-brand">
          <span className="header-icon">⚗️</span>
          <div>
            <h1 className="header-title">Web Technology Lab</h1>
            <p className="header-subtitle">Vite + React Experiments</p>
          </div>
        </div>
        {active && (
          <button className="back-btn" onClick={() => setActive(null)}>
            ← Back to Index
          </button>
        )}
      </header>

      <div className="content-area">
        <aside className={"sidebar" + (sidebarOpen ? " sidebar-open" : "")}>
          <div className="sidebar-header">Experiments</div>
          <nav className="sidebar-nav">
            {EXPERIMENTS.map((exp) => (
              <button
                key={exp.id}
                className={"nav-item" + (active === exp.id ? " nav-item-active" : "")}
                onClick={() => {
                  setActive(exp.id);
                  setSidebarOpen(false);
                }}
              >
                <span className="nav-icon">{exp.icon}</span>
                <span className="nav-text">
                  <small>Lab {exp.id}</small>
                  {exp.title}
                </span>
              </button>
            ))}
          </nav>
        </aside>

        <main className="main-content">
          {!active ? (
            <div className="home-screen">
              <div className="home-hero">
                <div className="hero-emoji">⚗️</div>
                <h2>Web Technology Lab</h2>
                <p>
                  10 hands-on Vite + React experiments covering core web
                  technologies — from static HTML/CSS to the Canvas API.
                </p>
              </div>
              <div className="experiments-index">
                {EXPERIMENTS.map((exp) => (
                  <button
                    key={exp.id}
                    className="exp-index-card"
                    onClick={() => setActive(exp.id)}
                  >
                    <span className="exp-index-number">Lab {exp.id}</span>
                    <span className="exp-index-icon">{exp.icon}</span>
                    <span className="exp-index-title">{exp.title}</span>
                    <span className="exp-index-arrow">→</span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="experiment-wrapper">
              <ActiveComponent />
              <div className="exp-navigation">
                <button
                  className="demo-btn"
                  disabled={active === 1}
                  onClick={() => setActive((a) => a - 1)}
                >
                  ← Previous
                </button>
                <span className="exp-counter">
                  {active} / {EXPERIMENTS.length}
                </span>
                <button
                  className="demo-btn primary"
                  disabled={active === EXPERIMENTS.length}
                  onClick={() => setActive((a) => a + 1)}
                >
                  Next →
                </button>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
