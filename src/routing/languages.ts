
export const SUPPORTED_LANGUAGES = ['en', 'so'] as const

export type Language = (typeof SUPPORTED_LANGUAGES)[number]

export const DEFAULT_LANGUAGE: Language = 'en'

export const LANGUAGE_LOCALES: Record<Language, string> = {
    en: 'en-GB',
    so: 'so',
}

export function isSupportedLanguage(
    language: string | undefined
): language is Language {
    return SUPPORTED_LANGUAGES.some(
        (supportedLanguage) => supportedLanguage === language
    )
}

export function getLocalizedPath(
    language: Language,
    path = '/'
): string {
    const normalizedPath = path.startsWith('/')
        ? path
        : `/${path}`

    return normalizedPath === '/'
        ? `/${language}`
        : `/${language}${normalizedPath}`
}
