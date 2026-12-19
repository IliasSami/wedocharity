"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export type Language = "en" | "bn";

interface LanguageContextProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string, fallback?: string) => string;
  translateObject: <T extends Record<string, any>>(obj: T) => T;
}

const LanguageContext = createContext<LanguageContextProps | undefined>(undefined);

export function LanguageProvider({
  children,
  dictionary,
  initialLocale = "en",
}: {
  children: React.ReactNode;
  dictionary: any;
  initialLocale?: string;
}) {
  const derivedLang: Language = initialLocale === "bn" ? "bn" : "en";
  const [language, setLanguageState] = useState<Language>(derivedLang);

  useEffect(() => {
    setLanguageState(derivedLang);
  }, [derivedLang]);

  const cacheRef = React.useRef<WeakMap<any, any>>(new WeakMap());

  useEffect(() => {
    cacheRef.current = new WeakMap();
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const t = React.useCallback(
    (key: string, fallback?: string): string => {
      const keys = key.split(".");
      let current: any = dictionary?.[language];

      for (const k of keys) {
        if (current && typeof current === "object" && k in current) {
          current = current[k];
        } else {
          return fallback || key;
        }
      }

      return typeof current === "string" ? current : fallback || key;
    },
    [dictionary, language]
  );

  const translateObject = React.useCallback(
    <T extends Record<string, any>>(obj: T): T => {
      if (language === "en" || !obj || typeof obj !== "object") return obj;

      if (cacheRef.current.has(obj)) {
        return cacheRef.current.get(obj);
      }

      if (Array.isArray(obj)) {
        const arrResult = obj.map((item: any) =>
          typeof item === "object" && item !== null ? translateObject(item) : item
        ) as unknown as T;
        cacheRef.current.set(obj, arrResult);
        return arrResult;
      }

      const newObj = { ...obj };
      Object.keys(obj).forEach((key) => {
        const bnKey = `${key}_bn`;
        if (bnKey in obj && obj[bnKey] !== undefined && obj[bnKey] !== null) {
          (newObj as any)[key] = obj[bnKey];
        } else if (typeof obj[key] === "object" && obj[key] !== null) {
          (newObj as any)[key] = translateObject(obj[key]);
        }
      });

      cacheRef.current.set(obj, newObj);
      return newObj as T;
    },
    [language]
  );

  const value = React.useMemo(
    () => ({
      language,
      setLanguage,
      t,
      translateObject,
    }),
    [language, t, translateObject]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
