// The app's languages, in the order the language selector lists them.
// Adding one here makes the type check point at every per-language table
// (selector labels, PokeAPI language ids) that needs an entry for it.
export const SUPPORTED_LANGUAGES = ["en", "zh-Hans", "zh-Hant"] as const;

export type SupportedLanguage = (typeof SUPPORTED_LANGUAGES)[number];

export const isSupportedLanguage = (code: string): code is SupportedLanguage =>
  (SUPPORTED_LANGUAGES as readonly string[]).includes(code);
