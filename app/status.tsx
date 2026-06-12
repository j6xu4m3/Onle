import { useRouter } from "expo-router";
import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { QuestCard } from "../src/components/QuestCard";
import { SkillCard } from "../src/components/SkillCard";
import { StatRow } from "../src/components/StatRow";
import { SystemButton } from "../src/components/SystemButton";
import { SystemPanel } from "../src/components/SystemPanel";
import { PLAYER_XP_PER_LEVEL } from "../src/game/growth-rules";
import { currentQuest } from "../src/game/sample-data";
import { STAT_KEYS, STAT_LABELS } from "../src/game/types";
import { useGameState } from "../src/storage/use-game-state";
import { colors, spacing } from "../src/theme";

export default function StatusScreen() {
  const router = useRouter();
  const { state } = useGameState();

  if (!state) {
    return <View style={styles.container} />;
  }

  const { player } = state;
  const quest = currentQuest(state);
  const questSkill = player.skills.find((s) => s.id === quest.skillXpTargetId);
  const xpIntoLevel = player.xp % PLAYER_XP_PER_LEVEL;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <SystemPanel title="HUNTER">
        <View style={styles.headerRow}>
          <Text style={styles.name}>{player.name}</Text>
          <Text style={styles.level}>Lv.{player.level}</Text>
        </View>
        <StatRow label="HP" value={`${player.hp} / ${player.maxHp}`} />
        <StatRow
          label="XP"
          value={`${xpIntoLevel} / ${PLAYER_XP_PER_LEVEL}`}
        />
        <StatRow label="QUESTS CLEARED" value={state.questsCompleted} />
        <StatRow label="BATTLES WON" value={state.battlesWon} />
      </SystemPanel>

      <SystemPanel title="STATS">
        {STAT_KEYS.map((key) => (
          <StatRow key={key} label={STAT_LABELS[key]} value={player.stats[key]} />
        ))}
        <Text style={styles.hint}>
          Stats grow only through real-world quest completion.
        </Text>
      </SystemPanel>

      <SystemPanel title="PASSIVE SKILLS">
        {player.skills.map((skill) => (
          <SkillCard key={skill.id} skill={skill} />
        ))}
      </SystemPanel>

      <SystemPanel title="TODAY'S QUEST">
        <QuestCard quest={quest} skillName={questSkill?.name} />
        <View style={styles.questActions}>
          <SystemButton label="VIEW QUEST" onPress={() => router.push("/quest")} />
          {state.battle ? (
            <SystemButton
              label="RESUME DICE BATTLE"
              onPress={() => router.push("/battle")}
            />
          ) : state.battleReady ? (
            <SystemButton
              label="ENTER DICE BATTLE"
              onPress={() => router.push("/battle")}
            />
          ) : (
            <Text style={styles.hint}>
              Complete a real quest to unlock the next dice battle.
            </Text>
          )}
        </View>
      </SystemPanel>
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
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing.sm,
  },
  name: {
    color: colors.text,
    fontSize: 20,
    fontWeight: "800",
    letterSpacing: 1,
  },
  level: {
    color: colors.gold,
    fontSize: 18,
    fontWeight: "800",
  },
  hint: {
    color: colors.textDim,
    fontSize: 11,
    fontStyle: "italic",
    marginTop: spacing.sm,
  },
  questActions: {
    marginTop: spacing.md,
  },
});
