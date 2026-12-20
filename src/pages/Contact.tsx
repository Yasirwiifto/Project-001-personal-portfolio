import { useTranslation } from 'react-i18next'

const contactMethods = [
  {
    key: 'email',
    href: 'mailto:yasirwiifto@gmail.com',
    external: false,
  },
  {
    key: 'linkedin',
    href: 'https://www.linkedin.com/in/yasirwiifto/',
    external: true,
  },
  {
    key: 'github',
    href: 'https://github.com/Yasirwiifto',
    external: true,
  },
]

function Contact() {
  const { t } = useTranslation()

  return (
    <section className="profile-page">
      <div className="profile-introduction">
        <h1>{t('contact.heading')}</h1>
        <p>{t('contact.description')}</p>
      </div>

      <div className="contact-grid">
        {contactMethods.map(({ key, href, external }) => (
          <article className="experience-card contact-card" key={key}>
            <h2>{t(`contact.${key}`)}</h2>
            <p>{t(`contact.${key}Description`)}</p>

            <a
              className="profile-action"
              href={href}
              target={external ? '_blank' : undefined}
              rel={external ? 'noopener noreferrer' : undefined}
            >
              {t(`contact.${key}Action`)}
            </a>
          </article>
        ))}
      </div>

      <p className="contact-location">
        {t('contact.location')}
      </p>
    </section>
  )
}

export default Contact