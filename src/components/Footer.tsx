
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import useLanguage from '../routing/useLanguage'

function Footer() {
  const currentYear = new Date().getFullYear()
  const { t } = useTranslation()
  const { localizePath } = useLanguage()

  return (
    <footer className="site-footer">
      <div className="footer-container">
        <p>© {currentYear} {t('common.brandName')}</p>

        <div className="footer-links">
          <a
            href="https://github.com/Yasirwiifto"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>

          <Link to={localizePath('/contact')}>
            {t('navigation.contact')}
          </Link>
        </div>
      </div>
    </footer>
  )
}

export default Footer
