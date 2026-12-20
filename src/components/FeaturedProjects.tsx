
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { projects } from '../data/projects'
import useLanguage from '../routing/useLanguage'
import ProjectCard from './ProjectCard'

function FeaturedProjects() {
    const { t } = useTranslation()
    const { localizePath } = useLanguage()

    return (
        <section className="featured-projects">
            <h2>{t('featuredProjects.heading')}</h2>

            <p>{t('featuredProjects.description')}</p>

            <div className="featured-projects-grid">
                {projects.slice(0, 3).map((project) => (
                    <ProjectCard key={project.slug} project={project} />
                ))}
            </div>

            <Link to={localizePath('/projects')}>
                {t('featuredProjects.viewAllProjects')}
            </Link>
        </section>
    )
}

export default FeaturedProjects
