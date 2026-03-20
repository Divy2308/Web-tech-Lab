// Experiment 8: Local Storage
import { useState, useEffect } from "react";

const STORAGE_KEY = "lab_notes";

function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = localStorage.getItem(key);
      return stored ? JSON.parse(stored) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}

const COLORS = ["#fffde7", "#e8f5e9", "#e3f2fd", "#fce4ec", "#f3e5f5", "#e0f7fa"];

export default function Exp8() {
  const [notes, setNotes] = useLocalStorage(STORAGE_KEY, []);
  const [text, setText] = useState("");
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");
  const [notification, setNotification] = useState("");

  function notify(msg) {
    setNotification(msg);
    setTimeout(() => setNotification(""), 2500);
  }

  function addNote() {
    if (!text.trim()) return;
    const newNote = {
      id: Date.now(),
      text: text.trim(),
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      createdAt: new Date().toLocaleString(),
    };
    setNotes([...notes, newNote]);
    setText("");
    notify("Note saved to localStorage ✅");
  }

  function deleteNote(id) {
    setNotes(notes.filter((n) => n.id !== id));
    notify("Note deleted 🗑️");
  }

  function startEdit(note) {
    setEditId(note.id);
    setEditText(note.text);
  }

  function saveEdit() {
    setNotes(notes.map((n) => (n.id === editId ? { ...n, text: editText } : n)));
    setEditId(null);
    setEditText("");
    notify("Note updated ✏️");
  }

  function clearAll() {
    if (window.confirm("Clear all notes from localStorage?")) {
      setNotes([]);
      notify("All notes cleared 🗑️");
    }
  }

  const storageUsed = new Blob([JSON.stringify(notes)]).size;

  return (
    <div className="experiment-content">
      <h2>Experiment 8: Local Storage</h2>
      <p className="exp-description">
        Demonstrates the Browser <code>localStorage</code> API — persist notes
        across page refreshes, edit and delete entries, all stored in the
        browser with no server needed.
      </p>

      {notification && <div className="notification-toast">{notification}</div>}

      <div className="storage-info-bar">
        <span>📦 Notes stored: <strong>{notes.length}</strong></span>
        <span>💾 Storage used: <strong>~{storageUsed} bytes</strong></span>
        {notes.length > 0 && (
          <button className="demo-btn danger small" onClick={clearAll}>
            🗑️ Clear All
          </button>
        )}
      </div>

      <div className="note-input-area">
        <textarea
          className="note-textarea"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Write a note... (persists in localStorage)"
          rows={3}
          onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && (e.preventDefault(), addNote())}
        />
        <button className="demo-btn primary" onClick={addNote} disabled={!text.trim()}>
          + Add Note
        </button>
      </div>

      {notes.length === 0 ? (
        <div className="no-results">
          No notes yet. Add a note above — it will survive a page refresh!
        </div>
      ) : (
        <div className="notes-grid">
          {notes.map((note) => (
            <div
              key={note.id}
              className="note-card"
              style={{ backgroundColor: note.color }}
            >
              {editId === note.id ? (
                <>
                  <textarea
                    className="note-edit-textarea"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    rows={3}
                    autoFocus
                  />
                  <div className="note-actions">
                    <button className="demo-btn primary small" onClick={saveEdit}>
                      Save
                    </button>
                    <button className="demo-btn small" onClick={() => setEditId(null)}>
                      Cancel
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <p className="note-text">{note.text}</p>
                  <small className="note-date">{note.createdAt}</small>
                  <div className="note-actions">
                    <button className="demo-btn small" onClick={() => startEdit(note)}>
                      ✏️ Edit
                    </button>
                    <button className="demo-btn danger small" onClick={() => deleteNote(note.id)}>
                      🗑️ Delete
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      )}

      <div className="code-highlight">
        <h3>Key Concepts</h3>
        <ul>
          <li><code>localStorage.setItem(key, value)</code> — persist data</li>
          <li><code>localStorage.getItem(key)</code> — retrieve data</li>
          <li><code>JSON.stringify / JSON.parse</code> — serialize objects</li>
          <li>Custom hook <code>useLocalStorage()</code> for reactive persistence</li>
        </ul>
      </div>
    </div>
  );
}
