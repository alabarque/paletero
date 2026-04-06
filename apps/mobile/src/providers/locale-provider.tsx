import { getLocales } from "expo-localization";
import { createContext, useContext, useState, type PropsWithChildren } from "react";

export type AppLocale = "en" | "es";

const LocaleContext = createContext<AppLocale>("en");

function detectLocale(): AppLocale {
  const [locale] = getLocales();
  const code = locale?.languageCode?.toLowerCase() ?? "en";

  return code.startsWith("es") ? "es" : "en";
}

export function LocaleProvider({ children }: PropsWithChildren): JSX.Element {
  const [locale] = useState<AppLocale>(detectLocale);

  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;
}

export function useLocale(): AppLocale {
  return useContext(LocaleContext);
}
