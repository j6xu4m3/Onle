import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { RoundLog, STAT_LABELS } from "../game/types";
import { colors, spacing } from "../theme";

type Props = {
  round: RoundLog;
  enemyName: string;
};

export function DiceRollPanel({ round, enemyName }: Props) {
  return (
    <View style={styles.panel}>
      <Text style={styles.roundLabel}>ROUND {round.round}</Text>
      <View style={styles.side}>
        <Text style={styles.sideLabel}>YOU · {STAT_LABELS[round.statUsed]}</Text>
        <Text style={styles.breakdown}>
          d6 [{round.playerRoll}] + stat {round.statValue}
          {round.skillBonus > 0 ? ` + skill ${round.skillBonus}` : ""} ={" "}
          <Text style={styles.total}>{round.playerTotal}</Text>
        </Text>
      </View>
      <View style={styles.side}>
        <Text style={styles.sideLabelEnemy}>{enemyName.toUpperCase()}</Text>
        <Text style={styles.breakdown}>
          d6 [{round.enemyRoll}] + def ={" "}
          <Text style={styles.totalEnemy}>{round.enemyTotal}</Text>
        </Text>
      </View>
      <Text style={styles.damage}>
        You dealt <Text style={styles.damageValue}>{round.damage}</Text> damage
        {round.enemyDefeated
          ? " — enemy defeated!"
          : round.counterDamage > 0
            ? ` · counterattack hit you for ${round.counterDamage}`
            : " · you evaded the counterattack"}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  panel: {
    borderWidth: 1,
    borderColor: colors.panelBorder,
    borderRadius: 6,
    padding: spacing.md,
    backgroundColor: "#0E1528",
  },
  roundLabel: {
    color: colors.accent,
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.5,
    marginBottom: spacing.sm,
  },
  side: {
    marginBottom: spacing.sm,
  },
  sideLabel: {
    color: colors.success,
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1,
  },
  sideLabelEnemy: {
    color: colors.danger,
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1,
  },
  breakdown: {
    color: colors.textDim,
    fontSize: 13,
  },
  total: {
    color: colors.success,
    fontWeight: "700",
    fontSize: 14,
  },
  totalEnemy: {
    color: colors.danger,
    fontWeight: "700",
    fontSize: 14,
  },
  damage: {
    color: colors.text,
    fontSize: 13,
  },
  damageValue: {
    color: colors.gold,
    fontWeight: "700",
  },
});
