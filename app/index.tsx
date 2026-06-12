import { useRouter } from "expo-router";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { SystemButton } from "../src/components/SystemButton";
import { resetGameState } from "../src/storage/local-store";
import { useGameState } from "../src/storage/use-game-state";
import { colors, spacing } from "../src/theme";

export default function TitleScreen() {
  const router = useRouter();
  const { state, setState } = useGameState();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.center}>
        <Text style={styles.kicker}>［ 系統連線中 ］</Text>
        <Text style={styles.title}>SOLO SYSTEM</Text>
        <Text style={styles.subtitle}>獨自系統</Text>
        <Text style={styles.tagline}>
          現實行動驅動的 RPG。{"\n"}
          你在現實中完成任務，角色才會成長、習得技能，{"\n"}
          並在骰子戰鬥中變強。
        </Text>
      </View>
      <View style={styles.actions}>
        {state ? (
          state.awakened ? (
            <SystemButton
              label="開啟狀態視窗"
              onPress={() => router.push("/status")}
            />
          ) : (
            <SystemButton
              label="開始覺醒檢測"
              onPress={() => router.push("/awakening")}
            />
          )
        ) : null}
        {state?.awakened ? (
          <SystemButton
            label="重置所有進度"
            variant="ghost"
            onPress={async () => {
              const fresh = await resetGameState();
              setState(fresh);
            }}
          />
        ) : null}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.xl,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  kicker: {
    color: colors.accent,
    fontSize: 12,
    letterSpacing: 4,
    marginBottom: spacing.lg,
  },
  title: {
    color: colors.text,
    fontSize: 34,
    fontWeight: "800",
    letterSpacing: 6,
    marginBottom: spacing.sm,
    textShadowColor: colors.glow,
    textShadowRadius: 12,
    textShadowOffset: { width: 0, height: 0 },
  },
  subtitle: {
    color: colors.accent,
    fontSize: 16,
    letterSpacing: 10,
    marginBottom: spacing.xl,
  },
  tagline: {
    color: colors.textDim,
    fontSize: 13,
    textAlign: "center",
    lineHeight: 22,
  },
  actions: {
    paddingBottom: spacing.xl,
  },
});
