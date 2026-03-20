// Experiment 7: Fetch API & Data Display
import { useState, useEffect, useRef } from "react";

const CATEGORIES = ["All", "Technology", "Science", "Sports", "Business"];

const NEWS_DATA = [
  {
    id: 1,
    title: "New JavaScript Framework Released",
    category: "Technology",
    source: "TechNews",
    date: "2024-03-15",
    summary:
      "A new JavaScript framework promises 10x faster builds using compile-time optimizations and zero-config setup.",
    image: "💡",
  },
  {
    id: 2,
    title: "Scientists Discover Water on Mars",
    category: "Science",
    source: "SpaceWatch",
    date: "2024-03-14",
    summary:
      "NASA researchers confirm the presence of liquid water beneath the Martian south polar ice cap using radar data.",
    image: "🔭",
  },
  {
    id: 3,
    title: "India Wins Cricket World Cup",
    category: "Sports",
    source: "SportsDailyIn",
    date: "2024-03-13",
    summary:
      "Team India clinched the Cricket World Cup with a thrilling last-over victory against Australia in the final.",
    image: "🏆",
  },
  {
    id: 4,
    title: "Global EV Sales Surge 40% in 2024",
    category: "Business",
    source: "AutoBiz",
    date: "2024-03-12",
    summary:
      "Electric vehicle sales worldwide reached record highs in Q1 2024, driven by new model launches and subsidies.",
    image: "⚡",
  },
  {
    id: 5,
    title: "AI Model Beats Human Doctors in Diagnosis",
    category: "Technology",
    source: "MedTech",
    date: "2024-03-11",
    summary:
      "A new AI system trained on millions of patient records outperforms specialists in diagnosing rare diseases.",
    image: "🤖",
  },
  {
    id: 6,
    title: "Quantum Computing Achieves New Milestone",
    category: "Science",
    source: "QuantumWorld",
    date: "2024-03-10",
    summary:
      "IBM's latest quantum processor solved a complex optimization problem in seconds that would take classical computers centuries.",
    image: "⚛️",
  },
];

function NewsCard({ article }) {
  return (
    <div className="news-card">
      <div className="news-emoji">{article.image}</div>
      <div className="news-body">
        <div className="news-meta">
          <span className="news-category">{article.category}</span>
          <span className="news-date">{article.date}</span>
        </div>
        <h3 className="news-title">{article.title}</h3>
        <p className="news-summary">{article.summary}</p>
        <span className="news-source">📰 {article.source}</span>
      </div>
    </div>
  );
}

function LoadingSpinner() {
  return (
    <div className="spinner-container">
      <div className="spinner"></div>
      <p>Fetching data...</p>
    </div>
  );
}

function useFakeApi(category, searchTerm, page) {
  const [state, setState] = useState({ data: [], loading: true, error: null });
  const requestRef = useRef(0);

  useEffect(() => {
    const requestId = ++requestRef.current;
    // Mark as loading on the next tick to avoid synchronous setState in effect
    const resetTimer = setTimeout(() => {
      if (requestRef.current !== requestId) return;
      setState({ data: [], loading: true, error: null });
    }, 0);

    const timer = setTimeout(() => {
      if (requestRef.current !== requestId) return;
      try {
        let results = [...NEWS_DATA];
        if (category !== "All") {
          results = results.filter((a) => a.category === category);
        }
        if (searchTerm.trim()) {
          const term = searchTerm.toLowerCase();
          results = results.filter(
            (a) =>
              a.title.toLowerCase().includes(term) ||
              a.summary.toLowerCase().includes(term)
          );
        }
        const PAGE_SIZE = 3;
        const start = (page - 1) * PAGE_SIZE;
        setState({ data: results.slice(start, start + PAGE_SIZE), loading: false, error: null });
      } catch {
        setState({ data: [], loading: false, error: "Failed to fetch data. Please try again." });
      }
    }, 800);

    return () => {
      clearTimeout(resetTimer);
      clearTimeout(timer);
    };
  }, [category, searchTerm, page]);

  return state;
}

export default function Exp7() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [page, setPage] = useState(1);

  const { data, loading, error } = useFakeApi(category, search, page);

  function handleSearch(e) {
    e.preventDefault();
    setSearch(searchInput);
    setPage(1);
  }

  function handleCategory(cat) {
    setCategory(cat);
    setPage(1);
  }

  return (
    <div className="experiment-content">
      <h2>Experiment 7: Fetch API &amp; Data Display</h2>
      <p className="exp-description">
        Simulates a Fetch API call with loading states, error handling, search,
        filtering, and pagination — core patterns for any data-driven web app.
      </p>

      <form className="search-bar" onSubmit={handleSearch}>
        <input
          className="demo-input"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          placeholder="Search articles..."
        />
        <button type="submit" className="demo-btn primary">
          🔍 Search
        </button>
        {(search || category !== "All") && (
          <button
            type="button"
            className="demo-btn"
            onClick={() => {
              setSearch("");
              setSearchInput("");
              setCategory("All");
              setPage(1);
            }}
          >
            ✕ Clear
          </button>
        )}
      </form>

      <div className="category-filters" style={{ marginBottom: "1rem" }}>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            className={`filter-btn ${category === cat ? "active" : ""}`}
            onClick={() => handleCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {loading && <LoadingSpinner />}
      {error && <div className="error-banner">⚠️ {error}</div>}
      {!loading && !error && data.length === 0 && (
        <div className="no-results">No articles found. Try a different search.</div>
      )}
      {!loading && !error && (
        <div className="news-grid">
          {data.map((article) => (
            <NewsCard key={article.id} article={article} />
          ))}
        </div>
      )}

      <div className="pagination">
        <button
          className="demo-btn"
          disabled={page === 1}
          onClick={() => setPage((p) => p - 1)}
        >
          ← Prev
        </button>
        <span className="page-info">Page {page}</span>
        <button
          className="demo-btn"
          disabled={data.length < 3}
          onClick={() => setPage((p) => p + 1)}
        >
          Next →
        </button>
      </div>

      <div className="code-highlight">
        <h3>Key Concepts</h3>
        <ul>
          <li><code>fetch(url)</code> / async-await pattern for HTTP requests</li>
          <li>Loading, error, and empty states</li>
          <li>Custom hook <code>useFakeApi()</code> encapsulating async logic</li>
          <li>Search, filter, and pagination patterns</li>
        </ul>
      </div>
    </div>
  );
}
