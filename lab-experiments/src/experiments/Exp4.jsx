// Experiment 4: Responsive Design
import { useState } from "react";

const products = [
  { id: 1, name: "Laptop Pro", price: "₹85,000", category: "Electronics", emoji: "💻" },
  { id: 2, name: "Wireless Headphones", price: "₹4,500", category: "Electronics", emoji: "🎧" },
  { id: 3, name: "Running Shoes", price: "₹3,200", category: "Fashion", emoji: "👟" },
  { id: 4, name: "Coffee Maker", price: "₹2,800", category: "Kitchen", emoji: "☕" },
  { id: 5, name: "Smart Watch", price: "₹15,000", category: "Electronics", emoji: "⌚" },
  { id: 6, name: "Yoga Mat", price: "₹1,200", category: "Fitness", emoji: "🧘" },
  { id: 7, name: "Novel Collection", price: "₹800", category: "Books", emoji: "📚" },
  { id: 8, name: "Backpack", price: "₹2,100", category: "Fashion", emoji: "🎒" },
];

const categories = ["All", "Electronics", "Fashion", "Kitchen", "Fitness", "Books"];

export default function Exp4() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [viewMode, setViewMode] = useState("grid");

  const filtered =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <div className="experiment-content">
      <h2>Experiment 4: Responsive Design</h2>
      <p className="exp-description">
        Demonstrates responsive layout techniques — CSS Grid, Flexbox, and
        media queries. The product grid adapts from 1 column on mobile to 4
        columns on desktop.
      </p>

      <div className="responsive-demo">
        <div className="responsive-toolbar">
          <div className="category-filters">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`filter-btn ${selectedCategory === cat ? "active" : ""}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="view-toggles">
            <button
              className={`view-btn ${viewMode === "grid" ? "active" : ""}`}
              onClick={() => setViewMode("grid")}
              title="Grid view"
            >
              ⊞
            </button>
            <button
              className={`view-btn ${viewMode === "list" ? "active" : ""}`}
              onClick={() => setViewMode("list")}
              title="List view"
            >
              ☰
            </button>
          </div>
        </div>

        <div className={viewMode === "grid" ? "product-grid" : "product-list"}>
          {filtered.map((product) => (
            <div key={product.id} className={`product-card ${viewMode === "list" ? "list-card" : ""}`}>
              <div className="product-emoji">{product.emoji}</div>
              <div className="product-info">
                <h3 className="product-name">{product.name}</h3>
                <span className="product-category">{product.category}</span>
                <p className="product-price">{product.price}</p>
              </div>
              <button className="add-to-cart-btn">Add to Cart</button>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="no-results">No products found in this category.</p>
        )}
      </div>

      <div className="breakpoints-info">
        <h3>Responsive Breakpoints</h3>
        <div className="breakpoints-grid">
          <div className="bp-card">
            <span className="bp-icon">📱</span>
            <strong>Mobile</strong>
            <span>&lt; 600px — 1 column</span>
          </div>
          <div className="bp-card">
            <span className="bp-icon">📟</span>
            <strong>Tablet</strong>
            <span>600–900px — 2 columns</span>
          </div>
          <div className="bp-card">
            <span className="bp-icon">🖥</span>
            <strong>Desktop</strong>
            <span>&gt; 900px — 4 columns</span>
          </div>
        </div>
      </div>

      <div className="code-highlight">
        <h3>Key Concepts</h3>
        <ul>
          <li>CSS Grid with <code>repeat(auto-fill, minmax(...))</code> for fluid columns</li>
          <li>Flexbox for toolbar and card layout</li>
          <li>Media queries: <code>@media (max-width: 600px)</code></li>
          <li>Dynamic filtering and view toggling with React state</li>
        </ul>
      </div>
    </div>
  );
}
