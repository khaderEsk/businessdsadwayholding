import { createContext, useContext, useEffect, useMemo, useState } from "react";
import en from "../data/locales/en.json";
import ar from "../data/locales/ar.json";

const DICTIONARIES = { en, ar };
const STORAGE_KEY = "bw-lang";

const LanguageContext = createContext(null);

function detectInitialLanguage() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored in DICTIONARIES) return stored;
  } catch {
    /* storage unavailable: fall through to browser language */
  }
  return navigator.language?.startsWith("ar") ? "ar" : "en";
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(detectInitialLanguage);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = DICTIONARIES[lang].hero;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* ignore */
    }
  }, [lang]);

  const value = useMemo(
    () => ({
      lang,
      t: DICTIONARIES[lang],
      toggleLanguage: () => setLang((current) => (current === "ar" ? "en" : "ar")),
    }),
    [lang]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used inside <LanguageProvider>");
  return context;
}
