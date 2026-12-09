import type { SupportedLanguage } from "./lang.js";

export type PokemonNamesResponse = {
  id: number;
  name: string;
  speciesName: string;
};

type Pokemon = {
  name: string;
  id: number;
  pokemon_species_id: number | null;
};

export type Ability = {
  id: number;
  // PokeAPI identifier, e.g. "lightning-rod". Used as the key for link counts.
  name: string;
  // Display names per app language. A language may be missing.
  names: Partial<Record<SupportedLanguage, string>>;
};

export type PokemonWithAbilities = Pokemon & {
  abilities: Ability[];
  speciesName: string;
  sprites: Record<string, string | null | Record<string, any>>;
};

export type PathFinderResponse = {
  startPokemon: PokemonWithAbilities;
  endPokemon: PokemonWithAbilities;
  pathLength: number;
};

export type PokemonIdsByGenerationResponse = number[];
