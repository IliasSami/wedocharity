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

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("wdc_lang", lang);
    if (typeof document !== "undefined") {
      document.documentElement.lang = lang;
    }
  };

  const t = (key: string, fallback?: string): string => {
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
  };

  const translateObject = <T extends Record<string, any>>(obj: T): T => {
    if (!mounted || language === "en" || !obj) return obj;

    if (Array.isArray(obj)) {
      return obj.map((item: any) => 
        typeof item === "object" && item !== null ? translateObject(item) : item
      ) as unknown as T;
    }

    const newObj = { ...obj };
    Object.keys(obj).forEach((key) => {
      const bnKey = `${key}_bn`;
      if (bnKey in obj && obj[bnKey] !== undefined && obj[bnKey] !== null) {
        (newObj as any)[key] = obj[bnKey];
      } else if (typeof obj[key] === "object" && obj[key] !== null) {
        if (Array.isArray(obj[key])) {
          (newObj as any)[key] = obj[key].map((item: any) => 
            typeof item === "object" && item !== null ? translateObject(item) : item
          );
        } else {
          (newObj as any)[key] = translateObject(obj[key]);
        }
      }
    });

    return newObj;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, translateObject }}>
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
