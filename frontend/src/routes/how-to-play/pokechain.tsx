import { createFileRoute } from "@tanstack/react-router";
import PokeChainRules from "../../pages/HowToPlay/PokeChainRules";

export const Route = createFileRoute("/how-to-play/pokechain")({
  component: PokeChainRules,
  head: async ({ match }) => {
    await match.context.i18n.loadNamespaces("metadata");
    const title = match.context.i18n.t("metadata:title.rulesPokechain");
    return {
      meta: [{ title }, { property: "og:title", content: title }],
    };
  },
});
