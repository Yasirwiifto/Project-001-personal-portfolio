
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import useLanguage from '../routing/useLanguage'
import CloudArchitecture from '../components/CloudArchitecture'
import FeaturedProjects from '../components/FeaturedProjects'

function Home() {
  const { t } = useTranslation()
  const { localizePath } = useLanguage()

  return (
    <>
      <section className="home-hero">
        <div className="hero-content">
          <p className="hero-greeting">
            {t('home.greeting')}
          </p>

          <h1 className="hero-name">
            {t('common.brandName')}
          </h1>

          <h2 className="hero-headline">
            {t('home.headline')}
          </h2>

          <p className="hero-description">
            {t('home.description')}
          </p>

          <div className="hero-actions">
            <Link
              to={localizePath('/projects')}
              className="hero-button hero-button-primary"
            >
              {t('home.viewProjects')}
            </Link>

            <Link
              to={localizePath('/contact')}
              className="hero-button hero-button-secondary"
            >
              {t('home.contactMe')}
            </Link>
          </div>
        </div>

        <div className="hero-visual">
          <CloudArchitecture />
        </div>
      </section>

      <FeaturedProjects />
    </>
  )
}

export default Home
