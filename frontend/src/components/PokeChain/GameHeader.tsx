import React from "react";
import { useTranslation } from "react-i18next";
import AnimatedNumber from "../recyclables/AnimatedNumber";
import { Card } from "../ui/Card";
import {
  getOpponentDisplayName,
  usePokeChainContext,
} from "./context/PokeChainContext";

interface GameHeaderProps {
  playerPoints: number;
  opponentPoints: number;
  playerStreak: number;
  opponentStreak: number;
  chainLength: number;
}

const GameHeader: React.FC<GameHeaderProps> = ({
  playerPoints,
  opponentPoints,
  playerStreak,
  opponentStreak,
  chainLength,
}) => {
  const { t } = useTranslation("pokechain");
  const { isSinglePlayer, opponentDisplayName } = usePokeChainContext();
  return (
    <Card>
      <div className="tw:flex tw:justify-between tw:items-center tw:px-4 tw:py-2 tw:gap-2">
        <div>
          <b className="tw:block">{t("header.you")}</b>
          <small className="tw:me-1">
            <AnimatedNumber as="span" number={playerPoints} />{" "}
            {t("header.points")}
          </small>
          <small>🔥 {playerStreak}</small>
        </div>
        <div className={isSinglePlayer ? "tw:text-end" : "tw:text-center"}>
          <b className="tw:block">{t("lobby.title")}</b>
          <small className="tw:me-1">{t("header.length", { length: chainLength })}</small>
        </div>
        {!isSinglePlayer && (
          <div className="tw:text-end">
            <b className="tw:block">
              {getOpponentDisplayName(opponentDisplayName, t("opponent"))}
            </b>
            <small className="tw:me-1">
              <AnimatedNumber as="span" number={opponentPoints} />{" "}
              {t("header.points")}
            </small>
            <small>🔥 {opponentStreak}</small>
          </div>
        )}
      </div>
    </Card>
  );
};

export default GameHeader;
