import { Ability, isSupportedLanguage } from "@pokenerdle/shared";

export const formatAbilityName = (abilityName: string) => {
  return abilityName
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

export const formatPokemonHeight = (height: number | null) =>
  ((height ?? 0) / 10).toFixed(1);

// Localized ability name, falling back to English, then to the prettified slug.
export const getAbilityDisplayName = (ability: Ability, lang: string) =>
  (isSupportedLanguage(lang) ? ability.names[lang] : undefined) ??
  ability.names.en ??
  formatAbilityName(ability.name);
