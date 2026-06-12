import { useRouter } from "expo-router";
import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { QuestCard } from "../src/components/QuestCard";
import { StatRow } from "../src/components/StatRow";
import { SystemButton } from "../src/components/SystemButton";
import { SystemPanel } from "../src/components/SystemPanel";
import { currentQuest } from "../src/game/sample-data";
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
        <SystemPanel title="BATTLE RESULT">
          <Text style={styles.body}>No battle recorded yet.</Text>
        </SystemPanel>
        <SystemButton
          label="BACK TO STATUS"
          onPress={() => router.replace("/status")}
        />
      </View>
    );
  }

  const nextQuest = currentQuest(state);
  const nextQuestSkill = state.player.skills.find(
    (s) => s.id === nextQuest.skillXpTargetId
  );

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <SystemPanel title={outcome.victory ? "VICTORY" : "DEFEAT"}>
        <Text style={outcome.victory ? styles.victory : styles.defeat}>
          {outcome.victory
            ? `${outcome.enemyName} defeated!`
            : `${outcome.enemyName} won this time.`}
        </Text>
        <StatRow label="ROUNDS" value={outcome.rounds} />
        <StatRow label="DAMAGE DEALT" value={outcome.damageDealt} />
        <StatRow label="DAMAGE TAKEN" value={outcome.damageTaken} />
        <StatRow label="PLAYER LEVEL" value={state.player.level} />
        <StatRow label="PLAYER XP" value={state.player.xp} />
      </SystemPanel>

      <SystemPanel title="NEXT UNLOCK">
        <Text style={styles.body}>{outcome.nextUnlock}</Text>
        <Text style={styles.hint}>
          Battles never grow your character. Only real-world quests do — your
          power here is the memory of real effort.
        </Text>
      </SystemPanel>

      <SystemPanel title="NEXT REAL QUEST">
        <QuestCard quest={nextQuest} skillName={nextQuestSkill?.name} />
      </SystemPanel>

      <SystemButton label="NEXT QUEST" onPress={() => router.replace("/quest")} />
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
  victory: {
    color: colors.gold,
    fontSize: 18,
    fontWeight: "800",
    marginBottom: spacing.md,
  },
  defeat: {
    color: colors.danger,
    fontSize: 18,
    fontWeight: "800",
    marginBottom: spacing.md,
  },
  body: {
    color: colors.text,
    fontSize: 14,
    lineHeight: 20,
  },
  hint: {
    color: colors.textDim,
    fontSize: 11,
    fontStyle: "italic",
    marginTop: spacing.md,
    lineHeight: 17,
  },
});
