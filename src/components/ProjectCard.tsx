
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import type { Project } from '../data/projects'
import useLanguage from '../routing/useLanguage'

interface ProjectCardProps {
    project: Project
    headingLevel?: 'h2' | 'h3'
}

function ProjectCard({
    project,
    headingLevel = 'h3',
}: ProjectCardProps) {
    const { t } = useTranslation()
    const { localizePath } = useLanguage()
    const Heading = headingLevel

    return (
        <article className="project-card">
            <Heading>
                {t(`projects.items.${project.slug}.title`)}
            </Heading>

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
    )
}

export default ProjectCard
