import { Link, useLocation, useParams } from 'react-router'
import { useTranslation } from 'react-i18next'
import {
    SUPPORTED_LANGUAGES,
    LANGUAGE_LOCALES,
    getLocalizedPath,
    isSupportedLanguage,
} from '../routing/languages'
import { setPreferredLanguage } from '../routing/languagePreference'

function LanguageSwitcher() {
    const { lang } = useParams<{ lang: string }>()
    const { pathname, search, hash } = useLocation()
    const { t } = useTranslation()

    const isValidLanguage = isSupportedLanguage(lang)

    const pagePath = isValidLanguage
        ? pathname.replace(/^\/[^/]+/, '') || '/'
        : '/'

    return (
        <div
            className="language-switcher"
            role="group"
            aria-label={t('common.switchLanguage')}
        >
            {SUPPORTED_LANGUAGES.map((language) => {
                const isActive =
                    isValidLanguage && lang === language

                return (
                    <Link
                        key={language}
                        to={{
                            pathname: getLocalizedPath(
                                language,
                                pagePath
                            ),
                            search,
                            hash,
                        }}
                        className={`language-option${isActive ? ' is-active' : ''}`}
                        aria-current={isActive ? 'page' : undefined}
                        aria-label={
                            language === 'en' ? 'English' : 'Soomaali'
                        }
                        lang={LANGUAGE_LOCALES[language]}
                        hrefLang={LANGUAGE_LOCALES[language]}
                        replace={isActive}
                        onClick={() => setPreferredLanguage(language)}
                    >
                        {language.toUpperCase()}
                    </Link>
                )
            })}
        </div>
    )
}

export default LanguageSwitcher
