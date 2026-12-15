
import { Link } from 'react-router'
import { projects } from '../data/projects'
import useLanguage from '../routing/useLanguage'

function Projects() {
  const { localizePath } = useLanguage()

  return (
    <section lang="en-GB">
      <h1>Projects</h1>
      <p>
        Explore my projects, technical implementations
        and case studies.
      </p>

      <div>
        {projects.map((project) => (
          <article key={project.slug}>
            <h2>
              <Link to={localizePath(`/projects/${project.slug}`)}>
                {project.title}
              </Link>
            </h2>

            <p>{project.description}</p>
            <p>Status: {project.status}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Projects
