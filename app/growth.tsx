import { useRouter } from "expo-router";
import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { StatRow } from "../src/components/StatRow";
import { SystemButton } from "../src/components/SystemButton";
import { SystemPanel } from "../src/components/SystemPanel";
import { startBattle } from "../src/game/dice-battle";
import { StatKey, STAT_LABELS } from "../src/game/types";
import { useGameState } from "../src/storage/use-game-state";
import { colors, spacing } from "../src/theme";

export default function GrowthScreen() {
  const router = useRouter();
  const { state, update } = useGameState();

  if (!state) {
    return <View style={styles.container} />;
  }

  const growth = state.lastGrowth;
  if (!growth) {
    return (
      <View style={[styles.container, styles.content]}>
        <SystemPanel title="GROWTH RESULT">
          <Text style={styles.body}>
            No growth recorded yet. Complete a real-world quest first.
          </Text>
        </SystemPanel>
        <SystemButton label="VIEW QUEST" onPress={() => router.replace("/quest")} />
      </View>
    );
  }

  const gains = Object.entries(growth.statGains) as [StatKey, number][];

  const enterBattle = async () => {
    await update({ ...state, battle: startBattle(state), battleReady: false });
    router.replace("/battle");
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <SystemPanel title="QUEST CLEARED">
        <Text style={styles.questTitle}>{growth.questTitle}</Text>
        {gains.map(([stat, amount]) => (
          <StatRow
            key={stat}
            label={STAT_LABELS[stat]}
            value={state.player.stats[stat]}
            gain={amount}
          />
        ))}
        <StatRow label="PLAYER XP" value={state.player.xp} gain={growth.playerXpGained} />
        {growth.skillName ? (
          <Text style={styles.skillXp}>
            {growth.skillName} XP +{growth.skillXpGained}
          </Text>
        ) : null}
      </SystemPanel>

      {growth.skillUnlocked && growth.skillName ? (
        <SystemPanel title="NEW PASSIVE SKILL LEARNED">
          <Text style={styles.unlock}>
            {growth.skillName} Lv.{growth.skillLevelAfter}
          </Text>
          <Text style={styles.body}>
            Your repeated real-world effort has become a permanent power.
          </Text>
        </SystemPanel>
      ) : growth.skillLeveledUp && growth.skillName ? (
        <SystemPanel title="SKILL LEVEL UP">
          <Text style={styles.unlock}>
            {growth.skillName} Lv.{growth.skillLevelBefore} →{" "}
            Lv.{growth.skillLevelAfter}
          </Text>
        </SystemPanel>
      ) : null}

      {growth.playerLeveledUp ? (
        <SystemPanel title="LEVEL UP">
          <Text style={styles.unlock}>
            You reached Lv.{growth.playerLevel}. Max HP increased and HP fully
            restored.
          </Text>
        </SystemPanel>
      ) : null}

      {state.battleReady ? (
        <SystemButton label="ENTER DICE BATTLE" onPress={enterBattle} />
      ) : null}
      <SystemButton
        label="BACK TO STATUS"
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
  questTitle: {
    color: colors.text,
    fontSize: 16,
    fontWeight: "700",
    marginBottom: spacing.md,
  },
  skillXp: {
    color: colors.accent,
    fontSize: 14,
    fontWeight: "700",
    marginTop: spacing.md,
  },
  unlock: {
    color: colors.gold,
    fontSize: 16,
    fontWeight: "800",
    marginBottom: spacing.xs,
  },
  body: {
    color: colors.textDim,
    fontSize: 13,
    lineHeight: 19,
  },
});
