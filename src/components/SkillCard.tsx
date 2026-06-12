import React from "react";
import { StyleSheet, Text, View } from "react-native";
import {
  describeSkillEffect,
  MAX_SKILL_LEVEL,
  SKILL_XP_PER_LEVEL,
  xpToNextLevel,
} from "../game/skill-rules";
import { Skill } from "../game/types";
import { colors, spacing } from "../theme";

type Props = {
  skill: Skill;
};

export function SkillCard({ skill }: Props) {
  const locked = skill.level === 0;
  const maxed = skill.level >= MAX_SKILL_LEVEL;
  const xpInLevel = skill.xp - skill.level * SKILL_XP_PER_LEVEL;

  return (
    <View style={[styles.card, locked && styles.locked]}>
      <View style={styles.header}>
        <Text style={[styles.name, locked && styles.nameLocked]}>
          {skill.name}
        </Text>
        <Text style={[styles.level, locked && styles.levelLocked]}>
          {locked ? "LOCKED" : `Lv.${skill.level}`}
        </Text>
      </View>
      <Text style={styles.effect}>{describeSkillEffect(skill)}</Text>
      {maxed ? (
        <Text style={styles.progress}>MAX LEVEL</Text>
      ) : (
        <Text style={styles.progress}>
          {xpInLevel} / {SKILL_XP_PER_LEVEL} XP · {xpToNextLevel(skill)} more real{" "}
          {locked ? "quests to unlock" : "quests to level up"}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: colors.panelBorder,
    borderRadius: 6,
    padding: spacing.md,
    marginBottom: spacing.sm,
    backgroundColor: "#0E1528",
  },
  locked: {
    opacity: 0.6,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: spacing.xs,
  },
  name: {
    color: colors.text,
    fontSize: 14,
    fontWeight: "700",
  },
  nameLocked: {
    color: colors.textDim,
  },
  level: {
    color: colors.gold,
    fontSize: 13,
    fontWeight: "700",
  },
  levelLocked: {
    color: colors.textDim,
  },
  effect: {
    color: colors.accentDim,
    fontSize: 12,
    marginBottom: spacing.xs,
  },
  progress: {
    color: colors.textDim,
    fontSize: 11,
  },
});
