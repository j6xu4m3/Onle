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
          {locked ? "未習得" : `Lv.${skill.level}`}
        </Text>
      </View>
      <Text style={styles.effect}>{describeSkillEffect(skill)}</Text>
      {maxed ? (
        <Text style={styles.progress}>已達最高等級</Text>
      ) : (
        <Text style={styles.progress}>
          熟練度 {xpInLevel} / {SKILL_XP_PER_LEVEL} ・ 再完成 {xpToNextLevel(skill)}{" "}
          次同類現實任務即可{locked ? "習得" : "升級"}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: colors.panelBorder,
    borderRadius: 8,
    padding: spacing.md,
    marginBottom: spacing.sm,
    backgroundColor: colors.panelInner,
  },
  locked: {
    opacity: 0.55,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: spacing.xs,
  },
  name: {
    color: colors.text,
    fontSize: 15,
    fontWeight: "700",
    letterSpacing: 1,
  },
  nameLocked: {
    color: colors.textDim,
  },
  level: {
    color: colors.gold,
    fontSize: 13,
    fontWeight: "800",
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
