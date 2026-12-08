import { createContext } from "react";
import type { Direction, Locale, TranslationDictionary } from "./types";

export interface LocaleContextValue {
  locale: Locale;
  dir: Direction;
  isRtl: boolean;
  t: TranslationDictionary;
  switchLocale: (nextLocale?: Locale) => void;
  localizedPath: (subPath?: string) => string;
}

export const LocaleContext = createContext<LocaleContextValue | null>(null);
