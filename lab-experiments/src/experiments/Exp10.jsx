// Experiment 10: Canvas Drawing
import { useRef, useState, useEffect, useCallback } from "react";

const TOOLS = ["pen", "line", "rect", "circle", "eraser", "fill"];
const COLORS = [
  "#000000", "#e74c3c", "#e67e22", "#f1c40f",
  "#2ecc71", "#3498db", "#9b59b6", "#ffffff",
];
const SIZES = [2, 4, 8, 16];

function floodFill(ctx, x, y, fillColor) {
  const canvas = ctx.canvas;
  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const data = imageData.data;
  const idx = (y * canvas.width + x) * 4;
  const targetR = data[idx], targetG = data[idx + 1], targetB = data[idx + 2], targetA = data[idx + 3];

  const [fR, fG, fB] = fillColor.match(/\w\w/g).map((c) => parseInt(c, 16));
  if (targetR === fR && targetG === fG && targetB === fB) return;

  const stack = [[x, y]];
  while (stack.length) {
    const [cx, cy] = stack.pop();
    if (cx < 0 || cx >= canvas.width || cy < 0 || cy >= canvas.height) continue;
    const i = (cy * canvas.width + cx) * 4;
    if (data[i] !== targetR || data[i + 1] !== targetG || data[i + 2] !== targetB || data[i + 3] !== targetA) continue;
    data[i] = fR; data[i + 1] = fG; data[i + 2] = fB; data[i + 3] = 255;
    stack.push([cx + 1, cy], [cx - 1, cy], [cx, cy + 1], [cx, cy - 1]);
  }
  ctx.putImageData(imageData, 0, 0);
}

export default function Exp10() {
  const canvasRef = useRef(null);
  const overlayRef = useRef(null);
  const [tool, setTool] = useState("pen");
  const [color, setColor] = useState("#000000");
  const [size, setSize] = useState(4);
  const [drawing, setDrawing] = useState(false);
  const [startPos, setStartPos] = useState({ x: 0, y: 0 });
  const snapshotRef = useRef(null);
  const historyRef = useRef([]);
  const [canUndo, setCanUndo] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }, []);

  function getPos(e) {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: Math.round((clientX - rect.left) * scaleX),
      y: Math.round((clientY - rect.top) * scaleY),
    };
  }

  const saveHistory = useCallback(() => {
    const ctx = canvasRef.current.getContext("2d");
    historyRef.current.push(ctx.getImageData(0, 0, canvasRef.current.width, canvasRef.current.height));
    if (historyRef.current.length > 30) historyRef.current.shift();
    setCanUndo(true);
  }, []);

  function undo() {
    if (!historyRef.current.length) return;
    const ctx = canvasRef.current.getContext("2d");
    const snap = historyRef.current.pop();
    ctx.putImageData(snap, 0, 0);
    setCanUndo(historyRef.current.length > 0);
  }

  function clearCanvas() {
    saveHistory();
    const ctx = canvasRef.current.getContext("2d");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvasRef.current.width, canvasRef.current.height);
  }

  function download() {
    const link = document.createElement("a");
    link.download = "canvas-drawing.png";
    link.href = canvasRef.current.toDataURL();
    link.click();
  }

  function onMouseDown(e) {
    e.preventDefault();
    const pos = getPos(e);
    const ctx = canvasRef.current.getContext("2d");

    if (tool === "fill") {
      saveHistory();
      const hexColor = color.replace("#", "");
      floodFill(ctx, pos.x, pos.y, hexColor);
      return;
    }

    saveHistory();
    setDrawing(true);
    setStartPos(pos);
    snapshotRef.current = ctx.getImageData(0, 0, canvasRef.current.width, canvasRef.current.height);

    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
    ctx.strokeStyle = tool === "eraser" ? "#ffffff" : color;
    ctx.lineWidth = tool === "eraser" ? size * 3 : size;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
  }

  function onMouseMove(e) {
    if (!drawing) return;
    e.preventDefault();
    const pos = getPos(e);
    const ctx = canvasRef.current.getContext("2d");

    if (tool === "pen" || tool === "eraser") {
      ctx.strokeStyle = tool === "eraser" ? "#ffffff" : color;
      ctx.lineWidth = tool === "eraser" ? size * 3 : size;
      ctx.lineCap = "round";
      ctx.lineTo(pos.x, pos.y);
      ctx.stroke();
      return;
    }

    ctx.putImageData(snapshotRef.current, 0, 0);
    ctx.strokeStyle = color;
    ctx.lineWidth = size;
    ctx.lineCap = "round";

    if (tool === "line") {
      ctx.beginPath();
      ctx.moveTo(startPos.x, startPos.y);
      ctx.lineTo(pos.x, pos.y);
      ctx.stroke();
    } else if (tool === "rect") {
      ctx.strokeRect(startPos.x, startPos.y, pos.x - startPos.x, pos.y - startPos.y);
    } else if (tool === "circle") {
      const rx = Math.abs(pos.x - startPos.x) / 2;
      const ry = Math.abs(pos.y - startPos.y) / 2;
      const cx = startPos.x + (pos.x - startPos.x) / 2;
      const cy = startPos.y + (pos.y - startPos.y) / 2;
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  function onMouseUp() {
    setDrawing(false);
  }

  return (
    <div className="experiment-content">
      <h2>Experiment 10: Canvas Drawing</h2>
      <p className="exp-description">
        Demonstrates the HTML5 Canvas API — freehand drawing, shapes, eraser,
        flood fill, undo, and image download.
      </p>

      <div className="canvas-toolbar">
        <div className="tool-group">
          <span className="toolbar-label">Tool:</span>
          {TOOLS.map((t) => (
            <button
              key={t}
              className={`tool-btn ${tool === t ? "active" : ""}`}
              onClick={() => setTool(t)}
              title={t.charAt(0).toUpperCase() + t.slice(1)}
            >
              {t === "pen" ? "✏️" : t === "line" ? "📏" : t === "rect" ? "⬜" : t === "circle" ? "⭕" : t === "eraser" ? "🧹" : "🪣"}
            </button>
          ))}
        </div>

        <div className="tool-group">
          <span className="toolbar-label">Color:</span>
          {COLORS.map((c) => (
            <button
              key={c}
              className={`color-swatch ${color === c ? "active" : ""}`}
              style={{ backgroundColor: c, border: c === "#ffffff" ? "1px solid #ccc" : "none" }}
              onClick={() => setColor(c)}
              title={c}
            />
          ))}
          <input type="color" value={color} onChange={(e) => setColor(e.target.value)} title="Custom color" />
        </div>

        <div className="tool-group">
          <span className="toolbar-label">Size:</span>
          {SIZES.map((s) => (
            <button
              key={s}
              className={`size-btn ${size === s ? "active" : ""}`}
              onClick={() => setSize(s)}
            >
              {s}
            </button>
          ))}
        </div>

        <div className="tool-group">
          <button className="demo-btn small" onClick={undo} disabled={!canUndo} title="Undo">↩ Undo</button>
          <button className="demo-btn danger small" onClick={clearCanvas} title="Clear">🗑️ Clear</button>
          <button className="demo-btn primary small" onClick={download} title="Download">⬇️ Save</button>
        </div>
      </div>

      <div className="canvas-container">
        <canvas
          ref={canvasRef}
          width={800}
          height={450}
          className="drawing-canvas"
          onMouseDown={onMouseDown}
          onMouseMove={onMouseMove}
          onMouseUp={onMouseUp}
          onMouseLeave={onMouseUp}
          onTouchStart={onMouseDown}
          onTouchMove={onMouseMove}
          onTouchEnd={onMouseUp}
          style={{ cursor: tool === "fill" ? "crosshair" : tool === "eraser" ? "cell" : "default" }}
        />
        <canvas ref={overlayRef} width={800} height={450} className="overlay-canvas" />
      </div>

      <div className="code-highlight">
        <h3>Key Concepts</h3>
        <ul>
          <li><code>canvas.getContext("2d")</code> — 2D rendering context</li>
          <li><code>ctx.beginPath()</code>, <code>ctx.moveTo()</code>, <code>ctx.lineTo()</code>, <code>ctx.stroke()</code></li>
          <li><code>ctx.getImageData() / putImageData()</code> — pixel manipulation for undo &amp; flood fill</li>
          <li><code>ctx.ellipse()</code> and <code>ctx.strokeRect()</code> for shapes</li>
          <li><code>canvas.toDataURL()</code> — export drawing as PNG</li>
        </ul>
      </div>
    </div>
  );
}
