import { Link } from 'react-router'

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="footer-container">
        <p>© {currentYear} Yasir Mohamed</p>

        <div className="footer-links">
          <a
            href="https://github.com/Yasirwiifto"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>

          <Link to="/contact">Contact</Link>
        </div>
      </div>
    </footer>
  )
}

export default Footer
