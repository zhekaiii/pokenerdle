import { Button } from "@/components/ui/Button";
import { useAbilityNames } from "@/hooks/useAbilityNames";
import { usePokemonNames } from "@/hooks/usePokemonNames";
import { MAX_LINKS } from "@/utils/pokeChainUtils";
import { resolveSpriteUrl } from "@/utils/pokemonSprites";
import { PokemonWithAbilities } from "@pokenerdle/shared";
import clsx from "clsx";
import { uniqBy } from "es-toolkit";
import { X } from "lucide-react";
import React, { useMemo, useState } from "react";
import { Card, CardContent } from "../../ui/Card";
import classes from "./index.module.scss";

interface Props {
  pokemon: PokemonWithAbilities;
  showAbility?: boolean;
  removable?: boolean;
  sharedLinks?: Record<string, number>;
  onRemove?: () => void;
}

const SHINY_PROBABILITY = 1 / 2 ** 12;

const PokemonCard: React.FC<Props> = ({
  pokemon,
  showAbility,
  removable,
  sharedLinks = {},
  onRemove,
}) => {
  const pokemonNames = usePokemonNames();
  const getAbilityName = useAbilityNames();
  const pokemonName = pokemonNames[pokemon.id];
  const [isShiny] = useState(() => Math.random() <= SHINY_PROBABILITY);
  const abilities = useMemo(
    () => uniqBy(pokemon.abilities, (ability) => ability.name),
    [pokemon],
  );
  const [timesUsed] = useState(() =>
    abilities.reduce(
      (acc, ability) => {
        return {
          ...acc,
          [ability.name]: sharedLinks[ability.name] ?? 0,
        };
      },
      {} as Record<string, number>,
    ),
  );
  const pokemonNumber = pokemon.pokemon_species_id;
  const pokemonSpriteUrl = useMemo(
    () => resolveSpriteUrl(pokemon, isShiny),
    [isShiny, pokemon],
  );
  return (
    <Card className={classes["PokemonCard"]}>
      <CardContent className={classes["PokemonCard__Content"]}>
        {removable && (
          <Button
            variant="transparent"
            className={classes["PokemonCard__RemoveButton"]}
            onClick={onRemove}
          >
            <X />
          </Button>
        )}
        <img
          className={clsx(classes["PokemonCard__Sprite"], {
            [classes["PokemonCard__Sprite--gmax"]]:
              pokemon.name.includes("gmax"),
          })}
          src={pokemonSpriteUrl}
          alt={pokemonName?.name || pokemonName?.speciesName}
        />

        <span className={classes["PokemonCard__PkmnName"]}>
          #{pokemonNumber} {pokemonName?.name || pokemonName?.speciesName}{" "}
          {isShiny && "✨"}
        </span>
        {showAbility &&
          abilities.map((ability) => {
            const usage = timesUsed[ability.name];
            return (
              <span
                className={clsx(usage === MAX_LINKS && "tw:line-through")}
                key={ability.name}
              >
                {getAbilityName(ability.name)}{" "}
                <span className="tw:text-muted-foreground tw:text-sm">
                  {usage > 0 && `${usage}/${MAX_LINKS}`}
                </span>
              </span>
            );
          })}
      </CardContent>
    </Card>
  );
};

export default PokemonCard;
