import AsyncStorage from "@react-native-async-storage/async-storage";
import { createInitialGameState } from "../game/sample-data";
import { GameState } from "../game/types";

const STORAGE_KEY = "solo-system/state/v1";

export async function loadGameState(): Promise<GameState> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw) as GameState;
    }
  } catch {
    // Corrupt or unreadable state: fall through to a fresh game.
  }
  return createInitialGameState();
}

export async function saveGameState(state: GameState): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export async function resetGameState(): Promise<GameState> {
  const fresh = createInitialGameState();
  await saveGameState(fresh);
  return fresh;
}
