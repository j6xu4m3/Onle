import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { RealQuest, StatKey, STAT_LABELS, TAG_LABELS } from "../game/types";
import { colors, spacing } from "../theme";

type Props = {
  quest: RealQuest;
  skillName?: string;
  compact?: boolean;
};

export function QuestCard({ quest, skillName, compact = false }: Props) {
  const gains = Object.entries(quest.statGains) as [StatKey, number][];

  return (
    <View style={[styles.card, quest.completed && styles.completed]}>
      <View style={styles.tagRow}>
        <Text style={styles.tag}>{TAG_LABELS[quest.tag]}</Text>
        {quest.completed ? <Text style={styles.done}>✓ 已完成</Text> : null}
      </View>
      <Text style={styles.title}>{quest.title}</Text>
      {!compact ? (
        <>
          <Text style={styles.description}>{quest.description}</Text>
          <Text style={styles.minimum}>最低標準：{quest.minimumCompletion}</Text>
        </>
      ) : null}
      <View style={styles.chips}>
        {gains.map(([stat, amount]) => (
          <View key={stat} style={styles.chip}>
            <Text style={styles.chipText}>
              {STAT_LABELS[stat]} +{amount}
            </Text>
          </View>
        ))}
        {skillName ? (
          <View style={[styles.chip, styles.skillChip]}>
            <Text style={[styles.chipText, styles.skillChipText]}>
              {skillName} 熟練 +{quest.skillXpGain}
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
    borderRadius: 8,
    padding: spacing.md,
    backgroundColor: colors.panelInner,
    marginBottom: spacing.sm,
  },
  completed: {
    opacity: 0.55,
    borderColor: colors.panelBorder,
  },
  tagRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing.xs,
  },
  tag: {
    color: colors.accent,
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 2,
  },
  done: {
    color: colors.success,
    fontSize: 12,
    fontWeight: "800",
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
    lineHeight: 19,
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
