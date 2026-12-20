
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { projects } from '../data/projects'
import useLanguage from '../routing/useLanguage'

function FeaturedProjects() {
    const { t } = useTranslation()
    const { localizePath } = useLanguage()

    return (
        <section className="featured-projects">
            <h2>{t('featuredProjects.heading')}</h2>

            <p>{t('featuredProjects.description')}</p>

            <div className="featured-projects-grid">
                {projects.slice(0, 3).map((project) => (
                    <article key={project.slug} className="project-card">
                        <h3>
                            {t(`projects.items.${project.slug}.title`)}
                        </h3>

                        <p>
                            {t(`projects.items.${project.slug}.description`)}
                        </p>

                        <p>
                            {t('projects.statusLabel')}: {t(`projects.status.${project.status}`)}
                        </p>

                        <ul>
                            {project.technologies.map((technology) => (
                                <li key={technology}>{technology}</li>
                            ))}
                        </ul>

                        <Link to={localizePath(`/projects/${project.slug}`)}>
                            {t('featuredProjects.viewProject')}
                        </Link>
                    </article>
                ))}
            </div>

            <Link to={localizePath('/projects')}>
                {t('featuredProjects.viewAllProjects')}
            </Link>
        </section>
    )
}

export default FeaturedProjects