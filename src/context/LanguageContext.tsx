"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { translations } from "@/data/translations";

export type Language = "en" | "bn";

interface LanguageContextProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string, fallback?: string) => string;
  translateObject: <T extends Record<string, any>>(obj: T) => T;
}

const LanguageContext = createContext<LanguageContextProps | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("wdc_lang") as Language;
    if (stored === "en" || stored === "bn") {
      setLanguageState(stored);
    }
    setMounted(true);
  }, []);

  const cacheRef = React.useRef<WeakMap<any, any>>(new WeakMap());

  useEffect(() => {
    cacheRef.current = new WeakMap();
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("wdc_lang", lang);
    if (typeof document !== "undefined") {
      document.documentElement.lang = lang;
    }
  };

  const t = React.useCallback((key: string, fallback?: string): string => {
    if (!mounted) return fallback || key;
    
    const keys = key.split(".");
    let current: any = translations[language];
    
    for (const k of keys) {
      if (current && typeof current === "object" && k in current) {
        current = current[k];
      } else {
        return fallback || key;
      }
    }
    
    return typeof current === "string" ? current : fallback || key;
  }, [language, mounted]);

  const translateObject = React.useCallback(<T extends Record<string, any>>(obj: T): T => {
    if (!mounted || language === "en" || !obj || typeof obj !== "object") return obj;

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
  }, [language, mounted]);

  const value = React.useMemo(() => ({
    language,
    setLanguage,
    t,
    translateObject
  }), [language, t, translateObject]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
