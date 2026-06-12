import { useRouter } from "expo-router";
import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { StatRow } from "../src/components/StatRow";
import { SystemButton } from "../src/components/SystemButton";
import { SystemPanel } from "../src/components/SystemPanel";
import { useGameState } from "../src/storage/use-game-state";
import { colors, spacing } from "../src/theme";

export default function BattleResultScreen() {
  const router = useRouter();
  const { state } = useGameState();

  if (!state) {
    return <View style={styles.container} />;
  }

  const outcome = state.lastBattle;
  if (!outcome) {
    return (
      <View style={[styles.container, styles.content]}>
        <SystemPanel variant="notification" title="通　知">
          <Text style={styles.body}>尚無戰鬥紀錄。</Text>
        </SystemPanel>
        <SystemButton label="回到狀態視窗" onPress={() => router.replace("/status")} />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <SystemPanel
        variant="notification"
        title={outcome.victory ? "討伐完成" : "敗　北"}
      >
        <Text style={outcome.victory ? styles.victory : styles.defeat}>
          {outcome.victory
            ? `「${outcome.enemyName}」已被討伐！`
            : `這次敗給了「${outcome.enemyName}」。`}
        </Text>
      </SystemPanel>

      <SystemPanel title="戰鬥紀錄">
        <StatRow label="回合數" value={outcome.rounds} />
        <StatRow label="造成傷害" value={outcome.damageDealt} />
        <StatRow label="受到傷害" value={outcome.damageTaken} />
        <StatRow label="剩餘挑戰鑰匙" value={`× ${state.battleKeys}`} />
      </SystemPanel>

      <SystemPanel title="系統提示">
        <Text style={styles.body}>{outcome.nextUnlock}</Text>
        <Text style={styles.hint}>
          戰鬥不會讓角色變強。你在這裡揮出的每一分力量，
          都是現實中行動的記憶——想變強，就回到現實完成任務。
        </Text>
      </SystemPanel>

      {state.battleKeys > 0 ? (
        <SystemButton
          label={`再戰一場（鑰匙 × ${state.battleKeys}）`}
          onPress={() => router.replace("/battle")}
        />
      ) : null}
      <SystemButton label="查看每日任務" onPress={() => router.replace("/quest")} />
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
  victory: {
    color: colors.gold,
    fontSize: 18,
    fontWeight: "800",
    textAlign: "center",
  },
  defeat: {
    color: colors.danger,
    fontSize: 18,
    fontWeight: "800",
    textAlign: "center",
  },
  body: {
    color: colors.text,
    fontSize: 14,
    lineHeight: 21,
  },
  hint: {
    color: colors.textDim,
    fontSize: 11,
    fontStyle: "italic",
    marginTop: spacing.md,
    lineHeight: 17,
  },
});
