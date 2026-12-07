import { displayNameAtom } from "@/pages/Settings";
import { useNavigate, useSearch } from "@tanstack/react-router";
import { useAtomValue } from "jotai";
import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { useSocket } from "../../hooks/useSocket";
import {
  getOpponentDisplayName,
  PokeChainContextProvider,
  usePokeChainContext,
} from "./context/PokeChainContext";
import GameScreen from "./GameScreen";
import PokeChainLobby from "./PokeChainLobby";
import WaitingLobby from "./WaitingLobby";

const PokeChain: React.FC = () => {
  const { t } = useTranslation("pokechain");
  // The socket listener effect below reads t through this ref so a language
  // switch doesn't re-run it: its cleanup's socket.off() would also remove
  // listeners other components registered (e.g. the lobby's roomError one).
  const tRef = useRef(t);
  useEffect(() => {
    tRef.current = t;
  }, [t]);
  const socket = useSocket();
  const {
    roomCode,
    isSinglePlayer,
    isOpponentConnected,
    setSettings,
    setIsSinglePlayer,
    setIsOpponentConnected,
    setRoomCode,
    setOpponentDisplayName,
  } = usePokeChainContext();
  const searchParams = useSearch({ strict: false }) as { roomCode?: string };
  const navigate = useNavigate();
  const displayName = useAtomValue(displayNameAtom);

  const exitRoom = () => {
    if (!roomCode) return;
    socket.emit("leave", roomCode, () => {
      setRoomCode(null);
      setIsOpponentConnected(false);
      setSettings({ timer: 20, showAbility: true });
      navigate({ to: ".", replace: true });
    });
  };

  useEffect(() => {
    socket.on("roomCode", (roomCode, settings, isSinglePlayer) => {
      setRoomCode(roomCode);
      setSettings(settings);
      setIsSinglePlayer(!!isSinglePlayer);
    });
    socket.on("disconnect", () => {
      setRoomCode("");
    });
    socket.on("roomError", (error) => {
      console.error(error);
      setRoomCode("");
      const t = tRef.current;
      toast.error(
        error.code === "opponentLeft"
          ? t("errors.opponentLeft", {
              name: getOpponentDisplayName(error.opponentName, t("opponent")),
            })
          : t("errors.roomNotFound"),
      );
      navigate({ to: ".", replace: true });
    });
    socket.on("opponentJoined", (displayName: string | null) => {
      setIsOpponentConnected(true);
      setOpponentDisplayName(displayName);
    });

    return () => {
      socket.off("roomCode");
      socket.off("disconnect");
      socket.off("roomError");
      socket.off("opponentJoined");
    };
  }, [navigate, socket]);

  useEffect(() => {
    const roomCode = searchParams.roomCode;
    if (roomCode) {
      socket.emit("join", roomCode, displayName);
      navigate({ to: ".", replace: true });
    }
  }, []);

  useEffect(() => {
    if (roomCode) return;
    setIsOpponentConnected(false);
  }, [roomCode]);

  // Leave the room on unmount. The leave is deferred by a tick and cancelled if
  // this effect re-runs for the same room: in dev, StrictMode re-runs effects
  // (cleanup, then setup) when a Suspense boundary above re-reveals, e.g. when
  // the battle screen first suspends on the "pokemon" i18n namespace.
  const pendingLeaveRef = useRef<{
    roomCode: string;
    timeout: ReturnType<typeof setTimeout>;
  } | null>(null);

  useEffect(() => {
    if (pendingLeaveRef.current?.roomCode === roomCode) {
      clearTimeout(pendingLeaveRef.current.timeout);
      pendingLeaveRef.current = null;
    }
    return () => {
      if (roomCode) {
        pendingLeaveRef.current = {
          roomCode,
          timeout: setTimeout(() => socket.emit("leave", roomCode)),
        };
      }
    };
  }, [roomCode]);

  return (
    <>
      {roomCode && socket ? (
        isSinglePlayer || isOpponentConnected ? (
          <GameScreen exitRoom={exitRoom} />
        ) : (
          <WaitingLobby roomCode={roomCode} exitRoom={exitRoom} />
        )
      ) : (
        <PokeChainLobby />
      )}
    </>
  );
};

export const Component = () => (
  <PokeChainContextProvider>
    <PokeChain />
  </PokeChainContextProvider>
);

Component.displayName = "PokeChain";

export default Component;
