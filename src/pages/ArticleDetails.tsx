
import { Link, useParams } from 'react-router'
import { useTranslation } from 'react-i18next'
import { publishedArticles } from '../data/articles'
import useLanguage from '../routing/useLanguage'

function ArticleDetails() {
  const { slug } = useParams()
  const { t } = useTranslation()
  const { localizePath } = useLanguage()

  const article = publishedArticles.find(
    (article) => article.slug === slug
  )

  return (
    <section className="profile-page">
      <div className="profile-introduction">
        {article ? (
          <div lang="en-GB">
            <h1>{article.title}</h1>
            <p>{article.description}</p>
            <p>{article.category}</p>
          </div>
        ) : (
          <>
            <h1>{t('blog.notFoundHeading')}</h1>
            <p>{t('blog.notFoundDescription')}</p>
          </>
        )}
        <Link
          className="profile-action"
          to={localizePath('/blog')}
        >
          {t('blog.backToBlog')}
        </Link>
      </div>
    </section>
  )
}

export default ArticleDetails
