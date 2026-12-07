import { createFileRoute } from "@tanstack/react-router";
import Settings from "../pages/Settings";

export const Route = createFileRoute("/settings")({
  component: Settings,
  head: async ({ match }) => {
    await match.context.i18n.loadNamespaces("metadata");
    const title = match.context.i18n.t("metadata:title.settings");
    return {
      meta: [{ title }, { property: "og:title", content: title }],
    };
  },
});
