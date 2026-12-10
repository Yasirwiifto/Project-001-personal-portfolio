export interface Article {
    slug: string
    title: string
    description: string
    category: string
    status: 'Draft' | 'Published'
}

export const articles: Article[] = [
    {
        slug: 'cloud-learning-journey',
        title: 'My Cloud Learning Journey',
        description:
            'An upcoming article about my journey into cloud computing and IT.',
        category: 'Cloud Computing',
        status: 'Draft',
    },
]