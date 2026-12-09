import { Link } from 'react-router'
import Navigation from './Navigation'

function Header() {
  return (
    <header className="site-header">
      <div className="header-container">
        <Link to="/" className="brand" aria-label="Yasir Mohamed — Home">
          Yasir Mohamed<span>.</span>
        </Link>

        <Navigation />
      </div>
    </header>
  )
}

export default Header