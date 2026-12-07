import { useAbilityNames } from "@/hooks/useAbilityNames";
import { cn } from "@/lib/utils";
import clsx from "clsx";
import { GitBranch, ShieldCheck, X } from "lucide-react";
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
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
      abilityName: string;
      count?: number;
    }
);

const LinkChip: React.FC<Props> = ({
  className,
  reactive,
  count = 0,
  ...props
}) => {
  const { t } = useTranslation("pokechain");
  const getAbilityName = useAbilityNames();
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
            ? getAbilityName(props.abilityName)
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
