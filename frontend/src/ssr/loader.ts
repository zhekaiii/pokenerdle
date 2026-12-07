import { createApi } from "@/api";
import { setSSRAbilityNamesData } from "@/hooks/useAbilityNames";
import { setSSRPokemonIconsData } from "@/hooks/usePokemonIcons";
import { setSSRPokemonNamesData } from "@/hooks/usePokemonNames";
import { PokemonNamesResponse } from "@pokenerdle/shared";

// Supported languages for Pokemon names
const SUPPORTED_LANGUAGES = ["en", "zh-Hans", "zh-Hant"];

/**
 * Fetches Pokemon icons and names data for SSR and caches it globally.
 * This should be called once at server startup.
 */
export const initializeSSRData = async () => {
  try {
    const api = createApi();

    const abilityNamesPromise = Promise.allSettled(
      SUPPORTED_LANGUAGES.map((lang) => api.data.getAbilityNames(lang)),
    );
    const [iconsResult, ...namesResults] = await Promise.allSettled([
      api.data.getPokemonIcons(),
      ...SUPPORTED_LANGUAGES.map((lang) => api.data.getPokemonNames(lang)),
    ]);
    const abilityNamesResults = await abilityNamesPromise;

    if (iconsResult.status === "fulfilled") {
      setSSRPokemonIconsData(iconsResult.value);
    } else {
      console.warn("Failed to load Pokemon icons:", iconsResult.reason);
    }

    const pokemonNamesData: Record<
      string,
      Record<number, PokemonNamesResponse>
    > = {};

    namesResults.forEach((result, index) => {
      const lang = SUPPORTED_LANGUAGES[index];
      if (result.status === "fulfilled") {
        const data = result.value;
        pokemonNamesData[lang] = Object.fromEntries(
          data.map((pokemon) => [pokemon.id, pokemon])
        );
      } else {
        console.warn(
          `Failed to load Pokemon names for language ${lang}:`,
          result.reason
        );
      }
    });

    setSSRPokemonNamesData(pokemonNamesData);

    const abilityNamesData: Record<string, Record<string, string>> = {};
    abilityNamesResults.forEach((result, index) => {
      const lang = SUPPORTED_LANGUAGES[index];
      if (result.status === "fulfilled") {
        abilityNamesData[lang] = result.value;
      } else {
        console.warn(
          `Failed to load ability names for language ${lang}:`,
          result.reason
        );
      }
    });
    setSSRAbilityNamesData(abilityNamesData);
  } catch (error) {
    console.warn("Failed to initialize SSR Pokemon data:", error);
  }
};
