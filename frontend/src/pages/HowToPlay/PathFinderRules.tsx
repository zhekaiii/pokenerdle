import battleBoardClasses from "@/components/PokeChain/BattleBoard.module.scss";
import LinkChip from "@/components/PokeChain/LinkChip";
import PokemonCard from "@/components/recyclables/PokemonCard";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Ability, PokemonWithAbilities } from "@pokenerdle/shared";
import { Link } from "@tanstack/react-router";
import clsx from "clsx";
import React from "react";
import { Trans, useTranslation } from "react-i18next";

const OVERGROW: Ability = {
  id: 65,
  name: "overgrow",
  names: { en: "Overgrow", "zh-Hans": "茂盛", "zh-Hant": "茂盛" },
};

const CHLOROPHYLL: Ability = {
  id: 34,
  name: "chlorophyll",
  names: { en: "Chlorophyll", "zh-Hans": "叶绿素", "zh-Hant": "葉綠素" },
};

const UNBURDEN: Ability = {
  id: 84,
  name: "unburden",
  names: { en: "Unburden", "zh-Hans": "轻装", "zh-Hant": "輕裝" },
};

const SOLAR_POWER: Ability = {
  id: 94,
  name: "solar-power",
  names: { en: "Solar Power", "zh-Hans": "太阳之力", "zh-Hant": "太陽之力" },
};

const BULBASAUR: PokemonWithAbilities = {
  id: 1,
  name: "bulbasaur",
  pokemon_species_id: 1,
  abilities: [
    OVERGROW,
    CHLOROPHYLL,
  ],
  speciesName: "bulbasaur",
  sprites: {
    front_default:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png",
    front_shiny:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/shiny/1.png",
  },
};

const TREECKO: PokemonWithAbilities = {
  id: 252,
  name: "treecko",
  pokemon_species_id: 252,
  abilities: [
    OVERGROW,
    UNBURDEN,
  ],
  speciesName: "treecko",
  sprites: {
    front_default:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/252.png",
    front_shiny:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/shiny/252.png",
  },
};

const SUNFLORA: PokemonWithAbilities = {
  id: 192,
  name: "sunflora",
  pokemon_species_id: 192,
  abilities: [
    CHLOROPHYLL,
    SOLAR_POWER,
  ],
  speciesName: "sunflora",
  sprites: {
    front_default:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/192.png",
    front_shiny:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/shiny/192.png",
  },
};

const HOW_TO_PLAY_STEPS = ["given", "build", "noReuse", "shorter"] as const;

const PathFinderRules: React.FC = () => {
  const { t } = useTranslation("rules");
  return (
    <Card>
      <CardHeader>
        <CardTitle className="tw:text-3xl tw:text-center">
          {t("pathFinder.title")}
        </CardTitle>
      </CardHeader>
      <CardContent className="tw:space-y-6">
        <section>
          <h2 className="tw:text-xl tw:font-semibold tw:mb-3">
            {t("pathFinder.objective.title")}
          </h2>
          <p>
            <Trans
              ns="rules"
              i18nKey="pathFinder.objective.description"
              components={{ strong: <strong /> }}
            />
          </p>
        </section>

        <section>
          <h2 className="tw:text-xl tw:font-semibold tw:mb-3">
            {t("pathFinder.howToPlay.title")}
          </h2>
          <ol className="tw:list-decimal tw:ms-4 tw:space-y-2">
            {HOW_TO_PLAY_STEPS.map((step) => (
              <li key={step}>{t(`pathFinder.howToPlay.steps.${step}`)}</li>
            ))}
          </ol>
        </section>

        <section>
          <h2 className="tw:text-xl tw:font-semibold tw:mb-3">
            {t("pathFinder.example.title")}
          </h2>
          <p>
            <Trans
              ns="rules"
              i18nKey="pathFinder.example.intro"
              components={{ b: <b /> }}
            />
          </p>
          <div className={clsx("tw:mt-2", battleBoardClasses["BattleBoard"])}>
            <PokemonCard pokemon={TREECKO} showAbility />
            <div className={battleBoardClasses["BattleBoard__Separator"]} />
            <LinkChip variant="ability" ability={OVERGROW} />
            <div className={battleBoardClasses["BattleBoard__Separator"]} />
            <PokemonCard pokemon={BULBASAUR} showAbility />
            <div className={battleBoardClasses["BattleBoard__Separator"]} />
            <LinkChip variant="ability" ability={CHLOROPHYLL} />
            <div className={battleBoardClasses["BattleBoard__Separator"]} />
            <PokemonCard pokemon={SUNFLORA} showAbility />
          </div>
          <p className="tw:mt-2">
            <Trans
              ns="rules"
              i18nKey="pathFinder.example.explanation"
              components={{ b: <b /> }}
            />
          </p>
        </section>

        <Button asChild className="tw:flex">
          <Link to="/path-finder">{t("pathFinder.buttons.playNow")}</Link>
        </Button>
      </CardContent>
    </Card>
  );
};

export const Component = PathFinderRules;

Component.displayName = "PathFinderRules";

export default Component;
