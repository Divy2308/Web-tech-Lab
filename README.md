# Web Technology Lab — Vite Experiments

A collection of **10 hands-on web technology lab experiments** built with [Vite](https://vite.dev/) + [React](https://react.dev/).

## 🚀 Getting Started

```bash
cd lab-experiments
npm install
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

## 📋 Experiments

| Lab | Title | Key Topics |
|-----|-------|------------|
| 1 | **Static HTML & CSS Webpage** | Semantic HTML5, CSS Flexbox, box model, typography |
| 2 | **JavaScript DOM Manipulation** | Event listeners, dynamic elements, inline style changes |
| 3 | **Form Validation** | Client-side validation, regex, real-time error feedback |
| 4 | **Responsive Design** | CSS Grid, Flexbox, media queries, filter & view toggle |
| 5 | **React Components & Props** | Reusable components, prop passing, component composition |
| 6 | **React State & Hooks** | `useState`, `useEffect`, `useRef` — counter, stopwatch, theme toggle |
| 7 | **Fetch API & Data Display** | HTTP requests, loading/error states, search, filter, pagination |
| 8 | **Local Storage** | `localStorage` CRUD, custom `useLocalStorage` hook, persist notes |
| 9 | **CSS Animations** | `@keyframes`, `animation-*` properties, transitions, loading dots |
| 10 | **Canvas Drawing** | HTML5 Canvas API, freehand drawing, shapes, flood fill, undo, export |

## 🛠 Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

## 🏗 Project Structure

```
lab-experiments/
├── src/
│   ├── experiments/
│   │   ├── Exp1.jsx   # Static HTML & CSS
│   │   ├── Exp2.jsx   # DOM Manipulation
│   │   ├── Exp3.jsx   # Form Validation
│   │   ├── Exp4.jsx   # Responsive Design
│   │   ├── Exp5.jsx   # React Components
│   │   ├── Exp6.jsx   # React Hooks
│   │   ├── Exp7.jsx   # Fetch API
│   │   ├── Exp8.jsx   # Local Storage
│   │   ├── Exp9.jsx   # CSS Animations
│   │   └── Exp10.jsx  # Canvas Drawing
│   ├── App.jsx        # Main app with sidebar navigation
│   ├── App.css        # All styles
│   ├── main.jsx       # Entry point
│   └── index.css      # Base styles
├── index.html
├── vite.config.js
└── package.json
```

## 💻 Tech Stack

- **[Vite](https://vite.dev/)** — fast build tool and dev server
- **[React 19](https://react.dev/)** — UI library
- **[react-router-dom 7](https://reactrouter.com/)** — client-side routing
- **ESLint** — code quality

## 📄 License

MIT
