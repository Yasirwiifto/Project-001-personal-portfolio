export interface Project {
    slug: string
    title: string
    description: string
    technologies: string[]
    status: 'In progress' | 'Completed' | 'Planned'
}

export const projects: Project[] = [
    {
        slug: 'personal-portfolio',
        title: 'Personal Portfolio Website',
        description:
            'A responsive personal website and professional portfolio built using React and TypeScript.',
        technologies: [
            'React',
            'TypeScript',
            'Vite',
            'CSS',
            'Git',
            'GitHub',
        ],
        status: 'In progress',
    },
]