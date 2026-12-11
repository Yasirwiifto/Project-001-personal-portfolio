
import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import enGB from "./locales/en-GB.json";
import so from "./locales/so.json";

i18n.use(initReactI18next).init({
    resources: {
        "en-GB": {
            translation: enGB,
        },
        so: {
            translation: so,
        },
    },

    lng: "en-GB",

    fallbackLng: "en-GB",

    supportedLngs: ["en-GB", "so"],

    interpolation: {
        escapeValue: false,
    },
});

export default i18n;
