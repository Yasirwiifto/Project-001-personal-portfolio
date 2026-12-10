import { Link } from 'react-router'
import { projects } from '../data/projects'

function Projects() {
    return (
        <section>
            <h1>Projects</h1>
            <p>
                Explore my projects, technical implementations
                and case studies.
            </p>

            <div>
                {projects.map((project) => (
                    <article key={project.slug}>
                        <h2>
                            <Link to={`/projects/${project.slug}`}>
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