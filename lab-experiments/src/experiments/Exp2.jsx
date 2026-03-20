// Experiment 2: JavaScript DOM Manipulation
import { useState } from "react";

export default function Exp2() {
  const [items, setItems] = useState(["Item 1", "Item 2", "Item 3"]);
  const [input, setInput] = useState("");
  const [bgColor, setBgColor] = useState("#ffffff");
  const [fontSize, setFontSize] = useState(16);
  const [clickCount, setClickCount] = useState(0);
  const [message, setMessage] = useState("");

  const colors = ["#ffcccc", "#ccffcc", "#ccccff", "#ffffcc", "#ffccff", "#ccffff"];

  function addItem() {
    if (input.trim()) {
      setItems([...items, input.trim()]);
      setInput("");
    }
  }

  function removeItem(index) {
    setItems(items.filter((_, i) => i !== index));
  }

  function randomBg() {
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    setBgColor(randomColor);
    setMessage(`Background changed to ${randomColor}`);
  }

  function handleClick() {
    setClickCount((c) => c + 1);
    setMessage(`Button clicked ${clickCount + 1} time(s)!`);
  }

  return (
    <div className="experiment-content">
      <h2>Experiment 2: JavaScript DOM Manipulation</h2>
      <p className="exp-description">
        Demonstrates dynamic DOM manipulation — adding/removing list items,
        changing styles, and responding to user events.
      </p>

      <div className="demo-box" style={{ backgroundColor: bgColor, transition: "background 0.4s" }}>
        <h3>Dynamic Styled Box</h3>
        <p style={{ fontSize: `${fontSize}px` }}>
          This text changes size and the box background changes color dynamically.
        </p>

        <div className="demo-controls">
          <button className="demo-btn" onClick={randomBg}>
            🎨 Random Background
          </button>
          <button className="demo-btn" onClick={() => setFontSize((s) => Math.min(s + 2, 36))}>
            A+
          </button>
          <button className="demo-btn" onClick={() => setFontSize((s) => Math.max(s - 2, 10))}>
            A-
          </button>
          <button className="demo-btn" onClick={handleClick}>
            Click Me!
          </button>
        </div>

        {message && <p className="demo-message">✅ {message}</p>}
      </div>

      <div className="demo-box">
        <h3>Dynamic List</h3>
        <div className="demo-input-row">
          <input
            className="demo-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addItem()}
            placeholder="Type an item and press Enter or Add"
          />
          <button className="demo-btn primary" onClick={addItem}>
            Add
          </button>
        </div>
        <ul className="demo-dynamic-list">
          {items.map((item, i) => (
            <li key={i} className="demo-list-item">
              <span>{item}</span>
              <button className="remove-btn" onClick={() => removeItem(i)}>
                ✕
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="code-highlight">
        <h3>Key Concepts</h3>
        <ul>
          <li>Event listeners: <code>onClick</code>, <code>onKeyDown</code>, <code>onChange</code></li>
          <li>Dynamic element creation and removal</li>
          <li>Inline style manipulation via JavaScript</li>
          <li>State management with React <code>useState</code></li>
        </ul>
      </div>
    </div>
  );
}
