
import { useTranslation } from 'react-i18next'

const interests = [
  'cloud',
  'support',
  'networking',
  'linux',
  'security',
] as const

const values = [
  'integrity',
  'learning',
  'responsibility',
  'community',
] as const

function About() {
  const { t } = useTranslation()

  return (
    <section className="profile-page">
      <header className="profile-introduction">
        <h1>{t('about.heading')}</h1>
        <p className="profile-headline">
          {t('about.headline')}
        </p>
        <p>{t('about.introduction')}</p>
      </header>

      <section className="profile-section">
        <h2>{t('about.journeyHeading')}</h2>
        <p>{t('about.journeyDescription')}</p>
      </section>

      <section className="profile-section">
        <h2>{t('about.interestsHeading')}</h2>

        <ul className="profile-tags">
          {interests.map((interest) => (
            <li key={interest}>
              {t(`about.interests.${interest}`)}
            </li>
          ))}
        </ul>
      </section>

      <section className="profile-section">
        <h2>{t('about.valuesHeading')}</h2>

        <ul className="profile-values">
          {values.map((value) => (
            <li key={value}>
              {t(`about.values.${value}`)}
            </li>
          ))}
        </ul>
      </section>
    </section>
  )
}

export default About