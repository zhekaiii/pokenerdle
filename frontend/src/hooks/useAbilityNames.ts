import api from "@/api";
import { formatAbilityName } from "@/utils/formatters";
import { useQueryClient } from "@tanstack/react-query";
import { atom, useAtom } from "jotai";
import { atomWithStorage } from "jotai/utils";
import { useCallback, useEffect } from "react";
import { useTranslation } from "react-i18next";

// Ability display names per language, keyed by ability slug (e.g. "static").
type AbilityNamesByLanguage = Record<string, Record<string, string>>;

let globalSSRAbilityNames: AbilityNamesByLanguage = {};

export const setSSRAbilityNamesData = (data: AbilityNamesByLanguage) => {
  globalSSRAbilityNames = data;
};

const abilityNamesAtom = import.meta.env.SSR
  ? atom(
      () => globalSSRAbilityNames,
      // In SSR, we don't need to set the value and this removes typescript errors
      // since it's no longer a ReadonlyAtom
      () => {},
    )
  : atomWithStorage<AbilityNamesByLanguage>("abilityNames", {}, undefined, {
      getOnInit: true,
    });

/**
 * Returns a function mapping an ability slug to its name in the current
 * language. Only for display: game logic keeps using the slug.
 */
export const useAbilityNames = () => {
  const [abilityNames, setAbilityNames] = useAtom(abilityNamesAtom);
  const queryClient = useQueryClient();
  const {
    i18n: { language },
  } = useTranslation();

  useEffect(() => {
    // Don't fetch in SSR - data is already available from global store
    if (import.meta.env.SSR || !language) return;

    queryClient
      .fetchQuery({
        queryKey: ["abilityNames", language],
        queryFn: () => api.data.getAbilityNames(language),
      })
      .then((data) => {
        setAbilityNames((prev) => ({ ...prev, [language]: data }));
      });
  }, [language, queryClient, setAbilityNames]);

  const names = language ? abilityNames[language] : undefined;

  return useCallback(
    (slug: string) => names?.[slug] ?? formatAbilityName(slug),
    [names],
  );
};
