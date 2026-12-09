import {
  isSupportedLanguage,
  type SupportedLanguage,
} from "@pokenerdle/shared";
import { LanguageId } from "../lib/constants.js";

const LANGUAGE_IDS: Record<SupportedLanguage, LanguageId> = {
  en: LanguageId.English,
  "zh-Hans": LanguageId.SimplifiedChinese,
  "zh-Hant": LanguageId.TraditionalChinese,
};

// PokeAPI language id for an app language code. Unknown codes read English.
export const getLanguageId = (lang: string) =>
  isSupportedLanguage(lang) ? LANGUAGE_IDS[lang] : LanguageId.English;
