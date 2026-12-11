
import { NavLink } from 'react-router'
import { useTranslation } from 'react-i18next'

import useLanguage from '../routing/useLanguage'

interface NavigationProps {
  isOpen: boolean
  onNavigate: () => void
}

const navigationLinks = [
  { labelKey: 'navigation.about', path: '/about' },
  { labelKey: 'navigation.experience', path: '/experience' },
  { labelKey: 'navigation.projects', path: '/projects' },
  { labelKey: 'navigation.blog', path: '/blog' },
  { labelKey: 'navigation.contact', path: '/contact' },
]

function Navigation({ isOpen, onNavigate }: NavigationProps) {
  const { localizePath } = useLanguage()
  const { t } = useTranslation()

  return (
    <nav
      id="main-navigation"
      className={`site-navigation${isOpen ? ' is-open' : ''}`}
      aria-label={t('navigation.ariaLabel', {
        defaultValue: 'Main navigation',
      })}
    >
      <ul className="navigation-list">
        {navigationLinks.map((link) => (
          <li key={link.path}>
            <NavLink
              to={localizePath(link.path)}
              onClick={onNavigate}
            >
              {t(link.labelKey)}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default Navigation
