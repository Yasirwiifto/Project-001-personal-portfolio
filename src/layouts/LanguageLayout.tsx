
import { useEffect } from 'react'
import { Outlet, useParams } from 'react-router'
import { useTranslation } from 'react-i18next'

import Header from '../components/Header'
import Footer from '../components/Footer'
import NotFound from '../pages/NotFound'

import useLanguage from '../routing/useLanguage'
import { isSupportedLanguage } from '../routing/languages'

function LanguageLayout() {
    const { lang } = useParams<{ lang: string }>()
    const { locale } = useLanguage()
    const { i18n } = useTranslation()

    const isValidLanguage = isSupportedLanguage(lang)

    useEffect(() => {
        if (i18n.language !== locale) {
            void i18n.changeLanguage(locale)
        }

        document.documentElement.lang = locale
    }, [i18n, locale])

    return (
        <>
            <Header />

            <main className="site-main">
                {isValidLanguage ? <Outlet /> : <NotFound />}
            </main>

            <Footer />
        </>
    )
}

export default LanguageLayout
