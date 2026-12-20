
import { useTranslation } from 'react-i18next'
import { projects } from '../data/projects'
import ProjectCard from '../components/ProjectCard'

function Projects() {
  const { t } = useTranslation()

  return (
    <section className="projects-page">
      <h1>{t('projects.heading')}</h1>

      <p>{t('projects.description')}</p>

      <div className="featured-projects-grid">
        {projects.map((project) => (
          <ProjectCard
            key={project.slug}
            project={project}
            headingLevel="h2"
          />
        ))}
      </div>
    </section>
  )
}

export default Projects
