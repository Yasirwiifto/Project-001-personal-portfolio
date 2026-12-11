
import { useParams } from 'react-router'

import {
    DEFAULT_LANGUAGE,
    LANGUAGE_LOCALES,
    getLocalizedPath,
    isSupportedLanguage,
} from './languages'

function useLanguage() {
    const { lang } = useParams<{ lang: string }>()

    const language = isSupportedLanguage(lang)
        ? lang
        : DEFAULT_LANGUAGE

    const locale = LANGUAGE_LOCALES[language]

    function localizePath(path = '/') {
        return getLocalizedPath(language, path)
    }

    return {
        language,
        locale,
        localizePath,
    }
}

export default useLanguage
