import { Link } from 'react-router'
import { articles } from '../data/articles'

function Blog() {
    return (
        <section>
            <h1>Blog</h1>
            <p>
                Articles, research, reflections and personal insights.
            </p>

            <div>
                {articles.map((article) => (
                    <article key={article.slug}>
                        <h2>
                            <Link to={`/blog/${article.slug}`}>
                                {article.title}
                            </Link>
                        </h2>

                        <p>{article.description}</p>
                        <p>Category: {article.category}</p>
                        <p>Status: {article.status}</p>
                    </article>
                ))}
            </div>
        </section>
    )
}

export default Blog