
import { Link, useParams } from 'react-router'
import { useTranslation } from 'react-i18next'
import { projects } from '../data/projects'
import useLanguage from '../routing/useLanguage'

function ProjectDetails() {
  const { t } = useTranslation()
  const { slug } = useParams()
  const { localizePath } = useLanguage()

  const project = projects.find(
    (project) => project.slug === slug
  )

  if (!project) {
    return (
      <section className="project-details">
        <h1>{t('projects.notFoundHeading')}</h1>

        <p>{t('projects.notFoundDescription')}</p>

        <Link to={localizePath('/projects')}>
          {t('projects.backToProjects')}
        </Link>
      </section>
    )
  }

  return (
    <section className="project-details">
      <h1>
        {t(`projects.items.${project.slug}.title`)}
      </h1>

      <p>
        {t(`projects.items.${project.slug}.description`)}
      </p>

      <p>
        {t('projects.statusLabel')}: {t(`projects.status.${project.status}`)}
      </p>

      <h2>{t('projects.technologies')}</h2>

      <ul>
        {project.technologies.map((technology) => (
          <li key={technology}>{technology}</li>
        ))}
      </ul>

      <Link to={localizePath('/projects')}>
        {t('projects.backToProjects')}
      </Link>
    </section>
  )
}

export default ProjectDetails
