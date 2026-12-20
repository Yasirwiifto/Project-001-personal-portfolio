
export interface Article {
  slug: string
  title: string
  description: string
  category: string
  status: 'Draft' | 'Published'
}

export const articles: Article[] = []

export const publishedArticles = articles.filter(
  (article) => article.status === 'Published'
)
