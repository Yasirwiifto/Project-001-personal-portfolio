import { Link, useParams } from 'react-router'
import { articles } from '../data/articles'

function ArticleDetails() {
    const { slug } = useParams()

    const article = articles.find(
        (article) => article.slug === slug
    )

    if (!article) {
        return (
            <section>
                <h1>Article Not Found</h1>
                <p>The requested article could not be found.</p>
                <Link to="/blog">Back to Blog</Link>
            </section>
        )
    }

    return (
        <section>
            <h1>{article.title}</h1>
            <p>{article.description}</p>
            <p>Category: {article.category}</p>
            <p>Status: {article.status}</p>

            <Link to="/blog">Back to Blog</Link>
        </section>
    )
}

export default ArticleDetails