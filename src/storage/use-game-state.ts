import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { GameState } from "../game/types";
import { loadGameState, saveGameState } from "./local-store";

// Loads the persisted game state whenever the screen gains focus, and
// exposes an update helper that persists before re-rendering.
export function useGameState() {
  const [state, setState] = useState<GameState | null>(null);

  useFocusEffect(
    useCallback(() => {
      let active = true;
      loadGameState().then((loaded) => {
        if (active) {
          setState(loaded);
        }
      });
      return () => {
        active = false;
      };
    }, [])
  );

  const update = useCallback(async (next: GameState) => {
    await saveGameState(next);
    setState(next);
  }, []);

  return { state, setState, update };
}
