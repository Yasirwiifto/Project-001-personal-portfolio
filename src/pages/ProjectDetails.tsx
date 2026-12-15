
import { Link, useParams } from 'react-router'
import { projects } from '../data/projects'
import useLanguage from '../routing/useLanguage'

function ProjectDetails() {
  const { slug } = useParams()
  const { localizePath } = useLanguage()

  const project = projects.find(
    (project) => project.slug === slug
  )

  if (!project) {
    return (
      <section lang="en-GB">
        <h1>Project Not Found</h1>
        <p>The requested project could not be found.</p>

        <Link to={localizePath('/projects')}>
          Back to Projects
        </Link>
      </section>
    )
  }

  return (
    <section lang="en-GB">
      <h1>{project.title}</h1>
      <p>{project.description}</p>
      <p>Status: {project.status}</p>

      <h2>Technologies</h2>

      <ul>
        {project.technologies.map((technology) => (
          <li key={technology}>{technology}</li>
        ))}
      </ul>

      <Link to={localizePath('/projects')}>
        Back to Projects
      </Link>
    </section>
  )
}

export default ProjectDetails
