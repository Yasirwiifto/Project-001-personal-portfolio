
import {
    DEFAULT_LANGUAGE,
    isSupportedLanguage,
} from './languages'

import type { Language } from './languages'

const STORAGE_KEY = 'preferredLanguage'

export function getPreferredLanguage(): Language {
    try {
        const storedLanguage =
            window.localStorage.getItem(STORAGE_KEY)

        return isSupportedLanguage(storedLanguage ?? undefined)
            ? storedLanguage as Language
            : DEFAULT_LANGUAGE
    } catch {
        return DEFAULT_LANGUAGE
    }
}

export function setPreferredLanguage(language: Language): void {
    try {
        window.localStorage.setItem(STORAGE_KEY, language)
    } catch {
        // Continue without persistence if storage is unavailable.
    }
}
