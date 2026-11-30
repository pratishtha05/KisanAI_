"use client";

import { useCallback } from "react";
import { useLanguage } from "@/lib/LanguageContext";
import { fillSchemeText, toSchemeLanguage, translateSchemeText } from "@/lib/schemesTranslations";

/** Gives schemes screens one function, tr("English text", { n: 3 }), that returns the user's language. */
export function useSchemeText() {
  const { language: appLanguage } = useLanguage();
  const language = toSchemeLanguage(appLanguage);
  const tr = useCallback(
    (text: string | null | undefined, vars?: Record<string, string | number>) => {
      const out = translateSchemeText(text, language);
      return vars ? fillSchemeText(out, vars) : out;
    },
    [language],
  );
  return { tr, language };
}
