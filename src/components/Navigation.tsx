import { NavLink } from 'react-router'

const navigationLinks = [
  { label: 'About', path: '/about' },
  { label: 'Experience', path: '/experience' },
  { label: 'Projects', path: '/projects' },
  { label: 'Blog', path: '/blog' },
  { label: 'Contact', path: '/contact' },
]

function Navigation() {
  return (
    <nav className="site-navigation" aria-label="Main navigation">
      <ul className="navigation-list">
        {navigationLinks.map((link) => (
          <li key={link.path}>
            <NavLink to={link.path}>
              {link.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default Navigation