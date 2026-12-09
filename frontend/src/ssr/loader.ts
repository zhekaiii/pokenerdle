import { createApi } from "@/api";
import { setSSRPokemonIconsData } from "@/hooks/usePokemonIcons";
import { setSSRPokemonNamesData } from "@/hooks/usePokemonNames";
import { PokemonNamesResponse, SUPPORTED_LANGUAGES } from "@pokenerdle/shared";

/**
 * Fetches Pokemon icons and names data for SSR and caches it globally.
 * This should be called once at server startup.
 */
export const initializeSSRData = async () => {
  try {
    const api = createApi();

    const [iconsResult, ...namesResults] = await Promise.allSettled([
      api.data.getPokemonIcons(),
      ...SUPPORTED_LANGUAGES.map((lang) => api.data.getPokemonNames(lang)),
    ]);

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
  } catch (error) {
    console.warn("Failed to initialize SSR Pokemon data:", error);
  }
};
