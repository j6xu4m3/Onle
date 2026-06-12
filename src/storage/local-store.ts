import AsyncStorage from "@react-native-async-storage/async-storage";
import { ensureDailyQuests, todayKey } from "../game/daily-quests";
import { createInitialGameState } from "../game/sample-data";
import { GameState } from "../game/types";

const STORAGE_KEY = "solo-system/state/v2";

export async function loadGameState(): Promise<GameState> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as GameState;
      // 簡單的版本檢查：缺少新欄位就視為舊資料，重新開始。
      if (typeof parsed.awakened === "boolean" && Array.isArray(parsed.dailyQuests)) {
        // 跨日自動刷新每日任務
        const refreshed = ensureDailyQuests(parsed, todayKey());
        if (refreshed !== parsed) {
          await saveGameState(refreshed);
        }
        return refreshed;
      }
    }
  } catch {
    // 資料毀損：回到全新狀態。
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
