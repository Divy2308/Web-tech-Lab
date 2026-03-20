// Experiment 1: Static HTML/CSS Webpage
export default function Exp1() {
  return (
    <div className="experiment-content">
      <h2>Experiment 1: Static HTML &amp; CSS Webpage</h2>
      <p className="exp-description">
        Demonstrates a static HTML page styled with CSS — including headings,
        paragraphs, images, lists, and a styled navigation bar.
      </p>

      <div className="static-page-preview">
        <nav className="demo-nav">
          <span className="demo-brand">MyWebsite</span>
          <ul className="demo-nav-links">
            <li>Home</li>
            <li>About</li>
            <li>Services</li>
            <li>Contact</li>
          </ul>
        </nav>

        <header className="demo-header">
          <h1>Welcome to My Website</h1>
          <p>A simple static webpage built with HTML &amp; CSS</p>
        </header>

        <main className="demo-main">
          <section className="demo-section">
            <h2>About Us</h2>
            <p>
              We are a passionate team dedicated to building beautiful and
              functional websites. Our work spans across design, development, and
              deployment.
            </p>
          </section>

          <section className="demo-section">
            <h2>Our Services</h2>
            <ul className="demo-list">
              <li>🌐 Web Design</li>
              <li>💻 Web Development</li>
              <li>📱 Mobile-Responsive Layouts</li>
              <li>🔍 SEO Optimization</li>
            </ul>
          </section>

          <section className="demo-section demo-cards">
            <div className="demo-card">
              <h3>Fast</h3>
              <p>Optimized for performance with clean, minimal HTML &amp; CSS.</p>
            </div>
            <div className="demo-card">
              <h3>Reliable</h3>
              <p>Static pages load instantly without any server-side logic.</p>
            </div>
            <div className="demo-card">
              <h3>Simple</h3>
              <p>Easy to maintain and deploy on any hosting platform.</p>
            </div>
          </section>
        </main>

        <footer className="demo-footer">
          <p>&copy; 2024 MyWebsite. All rights reserved.</p>
        </footer>
      </div>

      <div className="code-highlight">
        <h3>Key Concepts</h3>
        <ul>
          <li><code>&lt;nav&gt;</code>, <code>&lt;header&gt;</code>, <code>&lt;main&gt;</code>, <code>&lt;footer&gt;</code> — semantic HTML5 elements</li>
          <li>CSS Flexbox for navigation and card layout</li>
          <li>CSS box model: margin, padding, border, background</li>
          <li>Typography: font-family, font-size, line-height</li>
        </ul>
      </div>
    </div>
  );
}
