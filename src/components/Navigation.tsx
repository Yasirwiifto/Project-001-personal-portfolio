import { NavLink } from 'react-router'

interface NavigationProps {
  isOpen: boolean
  onNavigate: () => void
}

const navigationLinks = [
  { label: 'About', path: '/about' },
  { label: 'Experience', path: '/experience' },
  { label: 'Projects', path: '/projects' },
  { label: 'Blog', path: '/blog' },
  { label: 'Contact', path: '/contact' },
]

function Navigation({ isOpen, onNavigate }: NavigationProps) {
  return (
    <nav
      id="main-navigation"
      className={`site-navigation${isOpen ? ' is-open' : ''}`}
      aria-label="Main navigation"
    >
      <ul className="navigation-list">
        {navigationLinks.map((link) => (
          <li key={link.path}>
            <NavLink
              to={link.path}
              onClick={onNavigate}
            >
              {link.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default Navigation
