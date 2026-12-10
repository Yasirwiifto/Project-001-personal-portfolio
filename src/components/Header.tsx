import { useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'
import Navigation from './Navigation'

function Header() {
  const location = useLocation()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [previousLocation, setPreviousLocation] = useState(location.key)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  if (previousLocation !== location.key) {
    setPreviousLocation(location.key)
    setIsMenuOpen(false)
  }

  function closeMenu() {
    if (isMenuOpen) {
      setIsMenuOpen(false)
      menuButtonRef.current?.focus()
    }
  }

  return (
    <header
      className="site-header"
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          closeMenu()
        }
      }}
    >
      <div className="header-container">
        <Link
          to="/"
          className="brand"
          aria-label="Yasir Mohamed — Home"
          onClick={() => setIsMenuOpen(false)}
        >
          Yasir Mohamed<span>.</span>
        </Link>

        <button
          ref={menuButtonRef}
          type="button"
          className="menu-toggle"
          aria-expanded={isMenuOpen}
          aria-controls="main-navigation"
          onClick={() => setIsMenuOpen((current) => !current)}
        >
          <span aria-hidden="true">
            {isMenuOpen ? '✕' : '☰'}
          </span>
          {isMenuOpen ? 'Close' : 'Menu'}
        </button>

        <Navigation
          isOpen={isMenuOpen}
          onNavigate={closeMenu}
        />
      </div>
    </header>
  )
}

export default Header
