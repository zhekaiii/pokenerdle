import { cn } from "@/lib/utils";
import clsx from "clsx";
import { GitBranch, ShieldCheck, X } from "lucide-react";
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { Ability } from "@pokenerdle/shared";
import { getAbilityDisplayName } from "../../utils/formatters";
import { Chip } from "../ui/Chip";

type Props = {
  className?: string;
  reactive?: boolean;
} & (
  | {
      variant: "evolution";
      count?: number;
    }
  | {
      variant: "ability";
      ability: Ability;
      count?: number;
    }
);

const LinkChip: React.FC<Props> = ({
  className,
  reactive,
  count = 0,
  ...props
}) => {
  const { t, i18n } = useTranslation("pokechain");
  const [frozenCount] = useState(count ?? 0);
  return (
    <Chip
      className={cn(
        "tw:capitalize tw:self-center tw:my-1 tw:whitespace-nowrap tw:text-white",
        className,
      )}
    >
      <div className="tw:inline-flex tw:items-center">
        {props.variant == "ability" ? <ShieldCheck /> : <GitBranch />}
        <span className="tw:mx-1">
          {props.variant == "ability"
            ? getAbilityDisplayName(props.ability, i18n.language)
            : t("linkChip.sameEvolutionLine")}
        </span>
        <div className="tw:flex">
          {Array.from({ length: reactive ? count : frozenCount }, (_, i) => (
            <X
              className={clsx(i > 0 && "tw:-ml-2", "tw:text-red-600")}
              key={i}
            />
          ))}
        </div>
      </div>
    </Chip>
  );
};

export default LinkChip;
