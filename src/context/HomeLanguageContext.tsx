import { createContext, useContext, useEffect, useMemo, useState } from "react";

export type HomeLanguage = "en" | "zh";

type HomeLanguageContextValue = {
  language: HomeLanguage;
  setLanguage: (language: HomeLanguage) => void;
  toggleLanguage: () => void;
};

const STORAGE_KEY = "jixu-home-language";

const HomeLanguageContext = createContext<HomeLanguageContextValue | null>(null);

export function HomeLanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<HomeLanguage>(() => {
    if (typeof window === "undefined") return "en";
    return window.localStorage.getItem(STORAGE_KEY) === "zh" ? "zh" : "en";
  });

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, language);
  }, [language]);

  const value = useMemo<HomeLanguageContextValue>(() => ({
    language,
    setLanguage,
    toggleLanguage: () => setLanguage((current) => current === "en" ? "zh" : "en"),
  }), [language]);

  return <HomeLanguageContext.Provider value={value}>{children}</HomeLanguageContext.Provider>;
}

export function useHomeLanguage() {
  const context = useContext(HomeLanguageContext);
  if (!context) throw new Error("useHomeLanguage must be used inside HomeLanguageProvider");
  return context;
}
