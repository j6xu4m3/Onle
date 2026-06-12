import { useRouter } from "expo-router";
import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { StatRow } from "../src/components/StatRow";
import { SystemButton } from "../src/components/SystemButton";
import { SystemPanel } from "../src/components/SystemPanel";
import { StatKey, STAT_LABELS } from "../src/game/types";
import { useGameState } from "../src/storage/use-game-state";
import { colors, spacing } from "../src/theme";

export default function GrowthScreen() {
  const router = useRouter();
  const { state } = useGameState();

  if (!state) {
    return <View style={styles.container} />;
  }

  const growth = state.lastGrowth;
  if (!growth) {
    return (
      <View style={[styles.container, styles.content]}>
        <SystemPanel variant="notification" title="通　知">
          <Text style={styles.body}>尚無成長紀錄。先完成一個現實任務吧。</Text>
        </SystemPanel>
        <SystemButton label="查看每日任務" onPress={() => router.replace("/quest")} />
      </View>
    );
  }

  const gains = Object.entries(growth.statGains) as [StatKey, number][];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <SystemPanel variant="notification" title="任務完成">
        <Text style={styles.judge}>完成判定⋯⋯通過</Text>
        <Text style={styles.questTitle}>{growth.questTitle}</Text>
      </SystemPanel>

      <SystemPanel title="成長報告">
        {gains.map(([stat, amount]) => (
          <StatRow
            key={stat}
            label={STAT_LABELS[stat]}
            value={state.player.stats[stat]}
            gain={amount}
          />
        ))}
        <StatRow
          label="宿主經驗"
          value={state.player.xp}
          gain={growth.playerXpGained}
        />
        {growth.skillName ? (
          <Text style={styles.skillXp}>
            「{growth.skillName}」熟練度 +{growth.skillXpGained}
          </Text>
        ) : null}
        <Text style={styles.keys}>獲得挑戰鑰匙 × {growth.battleKeysGained}</Text>
      </SystemPanel>

      {growth.skillUnlocked && growth.skillName ? (
        <SystemPanel variant="notification" title="技能習得">
          <Text style={styles.unlock}>
            習得被動技能{"\n"}「{growth.skillName}」Lv.{growth.skillLevelAfter}
          </Text>
          <Text style={styles.body}>你反覆的現實行動，已化為永久的力量。</Text>
        </SystemPanel>
      ) : growth.skillLeveledUp && growth.skillName ? (
        <SystemPanel variant="notification" title="技能升級">
          <Text style={styles.unlock}>
            「{growth.skillName}」{"\n"}Lv.{growth.skillLevelBefore} → Lv.
            {growth.skillLevelAfter}
          </Text>
        </SystemPanel>
      ) : null}

      {growth.playerLeveledUp ? (
        <SystemPanel variant="notification" title="等級提升">
          <Text style={styles.unlock}>Lv.{growth.playerLevel}</Text>
          <Text style={styles.body}>生命上限提升，並已完全恢復。</Text>
        </SystemPanel>
      ) : null}

      {growth.allClear ? (
        <SystemPanel variant="notification" title="每日全清">
          <Text style={styles.unlock}>今日任務全數完成！</Text>
          <Text style={styles.body}>
            額外獲得 {growth.allClearBonusXp} 點宿主經驗。
          </Text>
        </SystemPanel>
      ) : null}

      {state.battleKeys > 0 ? (
        <SystemButton
          label={`開啟戰鬥之門（鑰匙 × ${state.battleKeys}）`}
          onPress={() => router.replace("/battle")}
        />
      ) : null}
      <SystemButton
        label="回到狀態視窗"
        variant="ghost"
        onPress={() => router.replace("/status")}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.lg,
  },
  judge: {
    color: colors.success,
    fontSize: 13,
    fontWeight: "700",
    letterSpacing: 2,
    textAlign: "center",
    marginBottom: spacing.sm,
  },
  questTitle: {
    color: colors.text,
    fontSize: 16,
    fontWeight: "700",
    textAlign: "center",
  },
  skillXp: {
    color: colors.accent,
    fontSize: 14,
    fontWeight: "700",
    marginTop: spacing.md,
  },
  keys: {
    color: colors.gold,
    fontSize: 14,
    fontWeight: "700",
    marginTop: spacing.sm,
  },
  unlock: {
    color: colors.gold,
    fontSize: 18,
    fontWeight: "800",
    textAlign: "center",
    lineHeight: 28,
    marginBottom: spacing.sm,
  },
  body: {
    color: colors.textDim,
    fontSize: 13,
    textAlign: "center",
    lineHeight: 20,
  },
});
