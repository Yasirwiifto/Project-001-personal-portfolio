
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import useLanguage from '../routing/useLanguage'

const training = [
  {
    id: 'aPlus',
    status: 'inProgress',
  },
  {
    id: 'networkPlus',
    status: 'inProgress',
  },
  {
    id: 'aws',
    status: 'completed',
  },
] as const

const roles = [
  {
    id: 'interviewPanel',
    responsibilities: 2,
    context: true,
    period: false,
  },
  {
    id: 'sanctuaryPanel',
    responsibilities: 2,
    context: false,
    period: true,
  },
  {
    id: 'youthIntern',
    responsibilities: 3,
    context: false,
    period: false,
  },
  {
    id: 'youthCoach',
    responsibilities: 3,
    context: false,
    period: false,
  },
] as const

function Experience() {
  const { t } = useTranslation()
  const { localizePath } = useLanguage()

  return (
    <section className="profile-page">
      <header className="profile-introduction">
        <h1>{t('experience.heading')}</h1>
        <p>{t('experience.description')}</p>
      </header>

      <section className="profile-section">
        <h2>{t('experience.technicalHeading')}</h2>

        <div className="experience-grid">
          {training.map((item) => (
            <article
              key={item.id}
              className="experience-card"
            >
              <h3>
                {t(`experience.training.${item.id}.title`)}
              </h3>

              <p className="experience-status">
                {t(`experience.status.${item.status}`)}

                {item.status === 'completed' && (
                  <>
                    {' · '}
                    {t('experience.status.certificate')}
                  </>
                )}
              </p>

              <p>
                {t(`experience.training.${item.id}.description`)}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="profile-section">
        <h2>{t('experience.professionalHeading')}</h2>

        <div className="experience-grid">
          {roles.map((role) => (
            <article
              key={role.id}
              className="experience-card"
            >
              <h3>
                {t(`experience.roles.${role.id}.title`)}
              </h3>

              <p className="experience-organisation">
                {t(`experience.roles.${role.id}.organisation`)}
              </p>

              {role.context && (
                <p className="experience-meta">
                  {t(`experience.roles.${role.id}.context`)}
                </p>
              )}

              {role.period && (
                <p className="experience-meta">
                  {t(`experience.roles.${role.id}.period`)}
                </p>
              )}

              <ul className="experience-responsibilities">
                {Array.from(
                  { length: role.responsibilities },
                  (_, index) => (
                    <li key={index}>
                      {t(
                        `experience.roles.${role.id}.responsibility${index + 1}`
                      )}
                    </li>
                  )
                )}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="profile-section cv-request">
        <h2>{t('experience.cv.heading')}</h2>

        <p>{t('experience.cv.description')}</p>

        <Link
          className="profile-action"
          to={localizePath('/contact')}
        >
          {t('experience.cv.button')}
        </Link>
      </section>
    </section>
  )
}

export default Experience