import { Button } from "@/components/ui/Button";
import { debounce } from "es-toolkit";
import { X } from "lucide-react";
import React, { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import classes from "./WaitingLobby.module.scss";

interface Props {
  roomCode: string;
  exitRoom: () => void;
}

const WaitingLobby: React.FC<Props> = ({ roomCode, exitRoom }) => {
  const { t } = useTranslation("pokechain");
  const [isCopied, setIsCopied] = useState(false);
  const shareLink = useMemo(() => {
    if (import.meta.env.SSR) return "";
    const url = new URL(location.href);
    url.searchParams.set("roomCode", roomCode);
    return url.toString();
  }, [roomCode]);

  const resetButtonLabel = useMemo(
    () =>
      debounce(() => {
        setIsCopied(false);
      }, 4000),
    []
  );

  const onClickButton = () => {
    navigator.clipboard.writeText(shareLink);
    setIsCopied(true);
    resetButtonLabel();
  };

  return (
    <div className={classes["WaitingLobby__Card"]}>
      <Button
        style={{
          position: "absolute",
          top: 0,
          right: 0,
        }}
        onClick={exitRoom}
        variant="transparent"
      >
        <X />
      </Button>
      <span className={classes["WaitingLobby__CardTitle"]}>
        {t("waiting.title", { roomCode })}
      </span>
      <Button onClick={onClickButton} variant="secondary">
        {isCopied ? t("waiting.copied") : t("waiting.copyInviteLink")}
      </Button>
    </div>
  );
};

export default WaitingLobby;
