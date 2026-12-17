import { Link } from 'react-router'
import { projects } from '../data/projects'
import useLanguage from '../routing/useLanguage'

function FeaturedProjects() {
    const { localizePath } = useLanguage()

    return (
        <section className="featured-projects" lang="en-GB">
            <h2>Featured Projects</h2>

            <p>Explore my practical projects and technical learning.</p>

            <div className="featured-projects-grid">
                {projects.slice(0, 3).map((project) => (
                    <article key={project.slug} className="project-card">
                        <h3>{project.title}</h3>

                        <p>{project.description}</p>

                        <p>Status: {project.status}</p>

                        <ul>
                            {project.technologies.map((technology) => (
                                <li key={technology}>{technology}</li>
                            ))}
                        </ul>

                        <Link to={localizePath(`/projects/${project.slug}`)}>
                            View Project
                        </Link>
                    </article>
                ))}
            </div>

            <Link to={localizePath('/projects')}>
                View All Projects
            </Link>
        </section>
    )
}

export default FeaturedProjects