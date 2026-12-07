import { createFileRoute } from "@tanstack/react-router";
import DailyChallengeRules from "../../pages/HowToPlay/DailyChallengeRules";

export const Route = createFileRoute("/how-to-play/daily")({
  component: DailyChallengeRules,
  head: async ({ match }) => {
    await match.context.i18n.loadNamespaces("metadata");
    const title = match.context.i18n.t("metadata:title.rulesDaily");
    return {
      meta: [{ title }, { property: "og:title", content: title }],
    };
  },
});
