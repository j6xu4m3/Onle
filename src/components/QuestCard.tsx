import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { RealQuest, StatKey, STAT_LABELS } from "../game/types";
import { colors, spacing } from "../theme";

type Props = {
  quest: RealQuest;
  skillName?: string;
};

export function QuestCard({ quest, skillName }: Props) {
  const gains = Object.entries(quest.statGains) as [StatKey, number][];

  return (
    <View style={styles.card}>
      <Text style={styles.tag}>REAL WORLD QUEST · {quest.tag.toUpperCase()}</Text>
      <Text style={styles.title}>{quest.title}</Text>
      <Text style={styles.description}>{quest.description}</Text>
      <Text style={styles.minimum}>Minimum: {quest.minimumCompletion}</Text>
      <View style={styles.chips}>
        {gains.map(([stat, amount]) => (
          <View key={stat} style={styles.chip}>
            <Text style={styles.chipText}>
              +{amount} {STAT_LABELS[stat]}
            </Text>
          </View>
        ))}
        {skillName ? (
          <View style={[styles.chip, styles.skillChip]}>
            <Text style={[styles.chipText, styles.skillChipText]}>
              +{quest.skillXpGain} {skillName} XP
            </Text>
          </View>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: colors.accentDim,
    borderRadius: 6,
    padding: spacing.md,
    backgroundColor: "#0E1528",
  },
  tag: {
    color: colors.accent,
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1.5,
    marginBottom: spacing.xs,
  },
  title: {
    color: colors.text,
    fontSize: 16,
    fontWeight: "700",
    marginBottom: spacing.xs,
  },
  description: {
    color: colors.textDim,
    fontSize: 13,
    marginBottom: spacing.xs,
  },
  minimum: {
    color: colors.textDim,
    fontSize: 11,
    fontStyle: "italic",
    marginBottom: spacing.sm,
  },
  chips: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.xs,
  },
  chip: {
    borderWidth: 1,
    borderColor: colors.gold,
    borderRadius: 4,
    paddingVertical: 2,
    paddingHorizontal: spacing.sm,
  },
  chipText: {
    color: colors.gold,
    fontSize: 11,
    fontWeight: "700",
  },
  skillChip: {
    borderColor: colors.accent,
  },
  skillChipText: {
    color: colors.accent,
  },
});
