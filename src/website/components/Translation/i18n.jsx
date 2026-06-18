import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import ar from  "./ar.json";
import en from "./en.json";

const resources = {
  en: {translation: en},
  ar: {translation: ar},
};

i18n
.use(initReactI18next)
.init({
  resources,
 lng: "ar", // اللغة الافتراضية عند فتح الموقع لأول مرة
  fallbackLng: "en",
  interpolation: {escapeValue: false},
});

i18n.on("languageChanged", (lng) =>{
  document.documentElement.dir= lng === "ar" ? "rtl" : "ltr";
  document.documentElement.lang = lng;
});

export default i18n;