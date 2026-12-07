import { Button } from "@/components/ui/Button";
import clsx from "clsx";
import { ChevronDown } from "lucide-react";
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import PageContainer from "./PageContainer";

export const ErrorPage: React.FC<{ error: unknown }> = ({ error }) => {
  const [isHidden, setIsHidden] = useState(true);
  // Also rendered by the PostHog error boundary, which sits outside I18nextProvider,
  // so every string carries its English default.
  const { t } = useTranslation("common");
  return (
    <PageContainer>
      <h1 className="tw:font-bold">
        {t("errorPage.title", "Oops! Something went wrong.")}
      </h1>
      <p className="tw:mb-8">
        {t(
          "errorPage.description",
          "We're sorry for the inconvenience. Please try refreshing the page or going back to the home page.",
        )}
      </p>
      {!!error && (
        <p className="tw:my-8 tw:border-destructive tw:text-destructive tw:border-1 tw:rounded-md tw:p-2 tw:whitespace-pre-wrap">
          <button
            className="tw:block tw:text-foreground tw:flex tw:items-center tw:gap-2 tw:text-sm"
            onClick={() => setIsHidden(!isHidden)}
          >
            {isHidden
              ? t("errorPage.showError", "Show Error")
              : t("errorPage.hideError", "Hide Error")}
            <ChevronDown
              className={clsx(
                "tw:size-4 tw:transition-transform",
                !isHidden && "tw:rotate-180"
              )}
            />
          </button>
          {!isHidden && (error instanceof Error ? error.stack : String(error))}
        </p>
      )}
      <Button asChild>
        <a href="/">{t("errorPage.home", "Home")}</a>
      </Button>
    </PageContainer>
  );
};
