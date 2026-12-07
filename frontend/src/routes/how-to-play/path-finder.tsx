import { createFileRoute } from "@tanstack/react-router";
import PathFinderRules from "../../pages/HowToPlay/PathFinderRules";

export const Route = createFileRoute("/how-to-play/path-finder")({
  component: PathFinderRules,
  head: async ({ match }) => {
    await match.context.i18n.loadNamespaces("metadata");
    const title = match.context.i18n.t("metadata:title.rulesPathFinder");
    return {
      meta: [{ title }, { property: "og:title", content: title }],
    };
  },
});
