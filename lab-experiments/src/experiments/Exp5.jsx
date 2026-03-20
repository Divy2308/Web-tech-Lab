// Experiment 5: React Components & Props
import { useState } from "react";

function Badge({ text, color }) {
  return (
    <span className="badge" style={{ backgroundColor: color, color: "#fff" }}>
      {text}
    </span>
  );
}

function Avatar({ name, role, avatar, skills, github }) {
  return (
    <div className="team-card">
      <div className="avatar-circle">{avatar}</div>
      <h3 className="team-name">{name}</h3>
      <p className="team-role">{role}</p>
      <div className="skill-badges">
        {skills.map((s) => (
          <Badge key={s.name} text={s.name} color={s.color} />
        ))}
      </div>
      {github && (
        <a className="github-link" href={`https://github.com/${github}`} target="_blank" rel="noreferrer">
          @{github}
        </a>
      )}
    </div>
  );
}

function StatCard({ icon, label, value }) {
  return (
    <div className="stat-card">
      <span className="stat-icon">{icon}</span>
      <span className="stat-value">{value}</span>
      <span className="stat-label">{label}</span>
    </div>
  );
}

function Alert({ type, message, onClose }) {
  const styles = {
    success: { bg: "#d4edda", border: "#c3e6cb", color: "#155724", icon: "✅" },
    warning: { bg: "#fff3cd", border: "#ffeeba", color: "#856404", icon: "⚠️" },
    error: { bg: "#f8d7da", border: "#f5c6cb", color: "#721c24", icon: "❌" },
    info: { bg: "#cce5ff", border: "#b8daff", color: "#004085", icon: "ℹ️" },
  };
  const s = styles[type] || styles.info;
  return (
    <div
      className="alert-box"
      style={{ background: s.bg, border: `1px solid ${s.border}`, color: s.color }}
    >
      <span>{s.icon} {message}</span>
      <button className="alert-close" onClick={onClose}>×</button>
    </div>
  );
}

const team = [
  {
    name: "Arjun Sharma",
    role: "Frontend Developer",
    avatar: "👨‍💻",
    skills: [
      { name: "React", color: "#61dafb80", },
      { name: "CSS", color: "#264de480" },
      { name: "Vite", color: "#646cff80" },
    ],
    github: "arjun",
  },
  {
    name: "Priya Mehta",
    role: "Backend Developer",
    avatar: "👩‍💻",
    skills: [
      { name: "Node.js", color: "#6cc24a80" },
      { name: "MongoDB", color: "#47a24880" },
      { name: "Express", color: "#68768080" },
    ],
    github: "priya",
  },
  {
    name: "Rahul Gupta",
    role: "UI/UX Designer",
    avatar: "🎨",
    skills: [
      { name: "Figma", color: "#f24e1e80" },
      { name: "CSS", color: "#264de480" },
      { name: "Design", color: "#9b59b680" },
    ],
    github: "rahul",
  },
];

const alertTypes = ["success", "warning", "error", "info"];

export default function Exp5() {
  const [alerts, setAlerts] = useState([]);
  const [alertCounter, setAlertCounter] = useState(0);

  function addAlert(type) {
    const messages = {
      success: "Operation completed successfully!",
      warning: "Please check your input carefully.",
      error: "An error occurred. Please try again.",
      info: "Here is some helpful information for you.",
    };
    setAlerts((a) => [
      ...a,
      { id: alertCounter, type, message: messages[type] },
    ]);
    setAlertCounter((c) => c + 1);
  }

  function removeAlert(id) {
    setAlerts((a) => a.filter((alert) => alert.id !== id));
  }

  return (
    <div className="experiment-content">
      <h2>Experiment 5: React Components &amp; Props</h2>
      <p className="exp-description">
        Demonstrates reusable React components with props — Avatar cards, Badge
        labels, Stat cards, and Alert notifications.
      </p>

      <section className="exp-section">
        <h3>Stats Dashboard</h3>
        <div className="stats-row">
          <StatCard icon="👥" label="Team Members" value="12" />
          <StatCard icon="📦" label="Projects" value="34" />
          <StatCard icon="⭐" label="Stars" value="1.2k" />
          <StatCard icon="🚀" label="Deployments" value="89" />
        </div>
      </section>

      <section className="exp-section">
        <h3>Team Cards (Avatar Component with Props)</h3>
        <div className="team-grid">
          {team.map((member) => (
            <Avatar key={member.name} {...member} />
          ))}
        </div>
      </section>

      <section className="exp-section">
        <h3>Alert Component</h3>
        <div className="alert-buttons">
          {alertTypes.map((type) => (
            <button
              key={type}
              className={`demo-btn alert-btn-${type}`}
              onClick={() => addAlert(type)}
            >
              Show {type.charAt(0).toUpperCase() + type.slice(1)}
            </button>
          ))}
        </div>
        <div className="alerts-container">
          {alerts.map((alert) => (
            <Alert
              key={alert.id}
              type={alert.type}
              message={alert.message}
              onClose={() => removeAlert(alert.id)}
            />
          ))}
        </div>
      </section>

      <div className="code-highlight">
        <h3>Key Concepts</h3>
        <ul>
          <li>Reusable components: <code>Avatar</code>, <code>Badge</code>, <code>StatCard</code>, <code>Alert</code></li>
          <li>Passing data via <strong>props</strong>: <code>name</code>, <code>role</code>, <code>skills</code></li>
          <li>Spreading props with <code>&#123;...member&#125;</code></li>
          <li>Component composition and parent-child communication</li>
        </ul>
      </div>
    </div>
  );
}
