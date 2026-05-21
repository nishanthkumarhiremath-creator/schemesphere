import { getRequestConfig } from "next-intl/server";
import { defaultLanguage, supportedLanguages } from "@/config/languages";

export default getRequestConfig(async () => {
  const locale = defaultLanguage;
  const codes = supportedLanguages.map((language) => language.code);
  const safeLocale = codes.includes(locale) ? locale : defaultLanguage;
  return {
    locale: safeLocale,
    messages: {}
  };
});
