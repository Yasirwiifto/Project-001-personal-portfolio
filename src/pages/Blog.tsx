
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { publishedArticles } from '../data/articles'
import useLanguage from '../routing/useLanguage'

function Blog() {
  const { t } = useTranslation()
  const { localizePath } = useLanguage()

  return (
    <section className="profile-page">
      <div className="profile-introduction">
        <h1>{t('blog.heading')}</h1>
        <p>{t('blog.description')}</p>
      </div>

      {publishedArticles.length === 0 ? (
        <div className="cv-request blog-empty-state">
          <h2>{t('blog.emptyHeading')}</h2>
          <p>{t('blog.emptyDescription')}</p>
        </div>
      ) : (
        <div className="experience-grid">
          {publishedArticles.map((article) => (
            <article
              key={article.slug}
              className="experience-card"
              lang="en-GB"
            >
              <h2>
                <Link to={localizePath(`/blog/${article.slug}`)}>
                  {article.title}
                </Link>
              </h2>
              <p>{article.description}</p>
              <p>{article.category}</p>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

export default Blog
