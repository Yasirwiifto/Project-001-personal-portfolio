import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import useLanguage from '../routing/useLanguage'

function NotFound() {
  const { t } = useTranslation()
  const { locale, localizePath } = useLanguage()

  return (
    <section className="profile-page" lang={locale}>
      <div className="profile-introduction">
        <h1>{t('notFound.heading', { lng: locale })}</h1>
        <p>{t('notFound.description', { lng: locale })}</p>
      </div>

      <Link
        className="profile-action"
        to={localizePath('/')}
      >
        {t('notFound.backHome', { lng: locale })}
      </Link>
    </section>
  )
}

export default NotFound