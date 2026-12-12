
import { useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { useTranslation } from 'react-i18next'

import Navigation from './Navigation'
import LanguageSwitcher from './LanguageSwitcher'
import useLanguage from '../routing/useLanguage'

function Header() {
  const location = useLocation()
  const { t } = useTranslation()
  const { localizePath } = useLanguage()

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
          to={localizePath()}
          className="brand"
          aria-label={t('header.homeLabel', {
            defaultValue: 'Yasir Mohamed — Home',
          })}
          onClick={() => setIsMenuOpen(false)}
        >
          {t('common.brandName')}<span>.</span>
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

          {isMenuOpen
            ? t('header.close', { defaultValue: 'Close' })
            : t('header.menu', { defaultValue: 'Menu' })}
        </button>

        <Navigation
          isOpen={isMenuOpen}
          onNavigate={closeMenu}
        />
        <LanguageSwitcher />
      </div>
    </header>
  )
}

export default Header
