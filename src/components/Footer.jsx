export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">

        {/* LINKS GRID */}
        <div className="footer-grid">
          <div className="footer-col">
            <h4>Explore</h4>
            <a href="#">Home</a>
            <a href="#">Questions</a>
            <a href="#">Articles</a>
            <a href="#">Tutorials</a>
          </div>

          <div className="footer-col">
            <h4>Support</h4>
            <a href="#">FAQs</a>
            <a href="#">Help</a>
            <a href="#">Contact Us</a>
          </div>

          <div className="footer-col footer-col-right">
            <h4>Stay connected</h4>
            <div className="social-row">
              {/* simple inline SVG icons so we don’t need any package */}
              <a className="social" aria-label="Facebook" href="#">
                <svg viewBox="0 0 24 24"><path d="M22 12a10 10 0 1 0-11.6 9.9v-7h-2.3V12h2.3V9.7c0-2.3 1.3-3.6 3.4-3.6.98 0 2 .17 2 .17v2.2h-1.1c-1.1 0-1.5.69-1.5 1.4V12h2.6l-.42 2.9h-2.2v7A10 10 0 0 0 22 12z" /></svg>
              </a>
              <a className="social" aria-label="Twitter" href="#">
                <svg viewBox="0 0 24 24"><path d="M19.6 7.4c.01.17.01.35.01.52 0 5.3-4.03 11.4-11.4 11.4-2.26 0-4.36-.66-6.13-1.8.31.03.62.05.94.05a8.06 8.06 0 0 0 4.99-1.72 4.03 4.03 0 0 1-3.76-2.8c.25.04.5.06.76.06.37 0 .73-.05 1.07-.14A4.02 4.02 0 0 1 3.2 9.4v-.05c.67.37 1.44.6 2.25.63A4.02 4.02 0 0 1 3.9 4.9a11.43 11.43 0 0 0 8.29 4.2 4.54 4.54 0 0 1-.1-.92 4.02 4.02 0 0 1 6.96-2.75 7.93 7.93 0 0 0 2.55-.98 4.03 4.03 0 0 1-1.77 2.22 8.06 8.06 0 0 0 2.31-.63 8.64 8.64 0 0 1-1.49 1.6z"/></svg>
              </a>
              <a className="social" aria-label="Instagram" href="#">
                <svg viewBox="0 0 24 24"><path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm5 5a5 5 0 1 0 .001 10.001A5 5 0 0 0 12 7zm6.5-.9a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2zM12 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6z"/></svg>
              </a>
            </div>
          </div>
        </div>

        {/* COPYRIGHT + POLICIES */}
        <div className="footer-brand">DEV@Deakin 2022</div>
        <div className="footer-meta">
          <a href="#">Privacy Policy</a>
          <span>·</span>
          <a href="#">Terms</a>
          <span>·</span>
          <a href="#">Code of Conduct</a>
        </div>
      </div>
    </footer>
  )
}

