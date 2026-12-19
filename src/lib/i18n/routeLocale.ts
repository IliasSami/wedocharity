import { notFound } from "next/navigation";
import { NON_DEFAULT_LOCALES, isNonDefaultLocale, type LocaleCode } from "./config";

export function resolveRouteLocale(raw: string | undefined): LocaleCode {
  if (!isNonDefaultLocale(raw)) {
    notFound();
  }
  return raw;
}

export function generateNonDefaultLocaleParams() {
  return NON_DEFAULT_LOCALES.map((locale) => ({ locale }));
}
