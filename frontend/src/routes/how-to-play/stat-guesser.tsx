import { createFileRoute } from "@tanstack/react-router";
import StatGuesserRules from "../../pages/HowToPlay/StatGuesserRules";

export const Route = createFileRoute("/how-to-play/stat-guesser")({
  component: StatGuesserRules,
  head: async ({ match }) => {
    await match.context.i18n.loadNamespaces("metadata");
    const title = match.context.i18n.t("metadata:title.rulesStatGuesser");
    return {
      meta: [{ title }, { property: "og:title", content: title }],
    };
  },
});
