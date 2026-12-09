import battleBoardClasses from "@/components/PokeChain/BattleBoard.module.scss";
import GameSettings from "@/components/PokeChain/GameSettings";
import LinkChip from "@/components/PokeChain/LinkChip";
import PokemonCard from "@/components/recyclables/PokemonCard";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Ability, PokemonWithAbilities } from "@pokenerdle/shared";
import { Link } from "@tanstack/react-router";
import clsx from "clsx";
import React, { useState } from "react";
import { Trans, useTranslation } from "react-i18next";

const STATIC: Ability = {
  id: 9,
  name: "static",
  names: { en: "Static", "zh-Hans": "静电", "zh-Hant": "靜電" },
};

const LIGHTNING_ROD: Ability = {
  id: 31,
  name: "lightning-rod",
  names: { en: "Lightning Rod", "zh-Hans": "避雷针", "zh-Hant": "避雷針" },
};

const PLUS: Ability = {
  id: 57,
  name: "plus",
  names: { en: "Plus", "zh-Hans": "正电", "zh-Hant": "正電" },
};

const PIKACHU: PokemonWithAbilities = {
  id: 25,
  name: "pikachu",
  pokemon_species_id: 25,
  abilities: [
    STATIC,
    LIGHTNING_ROD,
  ],
  speciesName: "pikachu",
  sprites: {
    front_default:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png",
    front_shiny:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/shiny/25.png",
  },
};

const RAICHU: PokemonWithAbilities = {
  id: 26,
  name: "raichu",
  pokemon_species_id: 26,
  abilities: [
    STATIC,
    LIGHTNING_ROD,
  ],
  speciesName: "raichu",
  sprites: {
    front_default:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/26.png",
    front_shiny:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/shiny/26.png",
  },
};

const MAREEP: PokemonWithAbilities = {
  id: 179,
  name: "mareep",
  pokemon_species_id: 179,
  abilities: [
    STATIC,
    PLUS,
  ],
  speciesName: "mareep",
  sprites: {
    front_default:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/179.png",
    front_shiny:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/shiny/179.png",
  },
};

const PokeChainRules: React.FC = () => {
  const { t } = useTranslation("rules");
  const [timer, setTimer] = useState(20);
  const [showAbility, setShowAbility] = useState(true);
  return (
    <Card>
      <CardHeader>
        <CardTitle className="tw:text-3xl tw:text-center">
          {t("pokeChain.title")}
        </CardTitle>
      </CardHeader>
      <CardContent className="tw:space-y-6">
        <section>
          <h2 className="tw:text-xl tw:font-semibold tw:mb-3">
            {t("pokeChain.overview.title")}
          </h2>
          <p>{t("pokeChain.overview.description")}</p>
        </section>

        <section>
          <h2 className="tw:text-xl tw:font-semibold tw:mb-3">
            {t("pokeChain.settings.title")}
          </h2>
          <div className="tw:mb-2">{t("pokeChain.settings.intro")}</div>
          <div className="tw:my-4 tw:flex tw:flex-col tw:items-center">
            <GameSettings
              settings={{ showAbility, timer }}
              setShowAbility={setShowAbility}
              setTimer={setTimer}
            />
            <div className="tw:text-muted-foreground">
              {t("pokeChain.settings.tryIt")}
            </div>
          </div>
          <section>
            <ol className="tw:list-decimal tw:ms-4 tw:space-y-2">
              <li>
                <Trans
                  ns="rules"
                  i18nKey="pokeChain.settings.timer"
                  components={{ b: <b /> }}
                />
              </li>
              <li>
                <Trans
                  ns="rules"
                  i18nKey="pokeChain.settings.showAbilities"
                  components={{ b: <b /> }}
                />
              </li>
            </ol>
          </section>
        </section>

        <section>
          <h2 className="tw:text-xl tw:font-semibold tw:mb-3">
            {t("pokeChain.mechanics.title")}
          </h2>
          <div>
            <p>{t("pokeChain.mechanics.turns")}</p>
            <p>
              <Trans
                ns="rules"
                i18nKey="pokeChain.mechanics.sharedAbility"
                components={{ b: <b /> }}
              />
            </p>
            <div className={clsx("tw:mt-2", battleBoardClasses["BattleBoard"])}>
              <PokemonCard pokemon={PIKACHU} showAbility={showAbility} />
              <div className={battleBoardClasses["BattleBoard__Separator"]} />
              <LinkChip variant="ability" ability={STATIC} count={1} />
              <div className={battleBoardClasses["BattleBoard__Separator"]} />
              <PokemonCard
                pokemon={MAREEP}
                showAbility={showAbility}
                sharedLinks={{
                  static: 1,
                }}
              />
            </div>
          </div>
        </section>

        <section>
          <h2 className="tw:text-xl tw:font-semibold tw:mb-3">
            {t("pokeChain.limitations.title")}
          </h2>
          <ol className="tw:list-decimal tw:space-y-2 tw:ms-4">
            <li>
              <Trans
                ns="rules"
                i18nKey="pokeChain.limitations.abilityLimit"
                components={{
                  chip: (
                    <LinkChip
                      className="tw:align-middle"
                      variant="ability"
                      ability={STATIC}
                      count={1}
                    />
                  ),
                }}
              />
              <div
                className={clsx("tw:mt-2", battleBoardClasses["BattleBoard"])}
              >
                <PokemonCard pokemon={PIKACHU} showAbility={showAbility} />
                <div className={battleBoardClasses["BattleBoard__Separator"]} />
                <LinkChip variant="ability" ability={STATIC} count={1} />
                <div className={battleBoardClasses["BattleBoard__Separator"]} />
                <PokemonCard
                  pokemon={MAREEP}
                  showAbility={showAbility}
                  sharedLinks={{
                    static: 1,
                  }}
                />
                <div className={battleBoardClasses["BattleBoard__Separator"]} />
                <LinkChip variant="ability" ability={STATIC} count={2} />
                <div className={battleBoardClasses["BattleBoard__Separator"]} />
                <PokemonCard
                  pokemon={RAICHU}
                  showAbility={showAbility}
                  sharedLinks={{
                    static: 2,
                  }}
                />
              </div>
            </li>
            <li>
              <div>{t("pokeChain.limitations.evolutionLimit")}</div>

              <div
                className={clsx("tw:mt-2", battleBoardClasses["BattleBoard"])}
              >
                <PokemonCard pokemon={PIKACHU} showAbility={showAbility} />
                <div className={battleBoardClasses["BattleBoard__Separator"]} />
                <LinkChip variant="evolution" count={1} />
                <LinkChip variant="ability" ability={STATIC} count={1} />
                <LinkChip
                  variant="ability"
                  ability={LIGHTNING_ROD}
                  count={1}
                />
                <div className={battleBoardClasses["BattleBoard__Separator"]} />
                <PokemonCard
                  pokemon={RAICHU}
                  showAbility={showAbility}
                  sharedLinks={{
                    static: 1,
                    "lightning-rod": 1,
                  }}
                />
              </div>
            </li>
          </ol>
        </section>
        <Button asChild className="tw:flex">
          <Link to="/pokechain">{t("pokeChain.buttons.playNow")}</Link>
        </Button>
      </CardContent>
    </Card>
  );
};

export const Component = PokeChainRules;

Component.displayName = "PokeChainRules";

export default Component;
