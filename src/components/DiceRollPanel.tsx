import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { RoundLog, STAT_LABELS } from "../game/types";
import { colors, glowBorder, spacing } from "../theme";

const DICE_FACES = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];

type Props = {
  // 擲骰動畫中：顯示快速翻動的骰面
  rolling: boolean;
  rollingFaces: [number, number];
  // 已結算的回合（rolling 結束後顯示明細）
  round: RoundLog | null;
  enemyName: string;
};

function Die({ value, color }: { value: number; color: string }) {
  return (
    <View style={[styles.die, { borderColor: color, shadowColor: color }]}>
      <Text style={[styles.dieFace, { color }]}>{DICE_FACES[value - 1]}</Text>
    </View>
  );
}

export function DiceRollPanel({ rolling, rollingFaces, round, enemyName }: Props) {
  const playerFace = rolling ? rollingFaces[0] : round?.playerRoll ?? 1;
  const enemyFace = rolling ? rollingFaces[1] : round?.enemyRoll ?? 1;

  return (
    <View style={styles.panel}>
      <View style={styles.diceRow}>
        <View style={styles.diceSide}>
          <Text style={styles.sideLabel}>宿主</Text>
          <Die value={playerFace} color={colors.accent} />
        </View>
        <Text style={styles.vs}>VS</Text>
        <View style={styles.diceSide}>
          <Text style={styles.sideLabelEnemy}>{enemyName}</Text>
          <Die value={enemyFace} color={colors.danger} />
        </View>
      </View>

      {rolling ? (
        <Text style={styles.rollingText}>命運的骰子滾動中⋯⋯</Text>
      ) : round ? (
        <>
          <Text style={styles.breakdown}>
            你的擲骰 {round.playerRoll} ＋ {STAT_LABELS[round.statUsed]}{" "}
            {round.statValue}
            {round.skillBonus > 0 ? ` ＋ 技能 ${round.skillBonus}` : ""} ＝{" "}
            <Text style={styles.total}>{round.playerTotal}</Text>
            {"　"}對上{"　"}
            敵方 {round.enemyRoll} ＋ 防禦 ＝{" "}
            <Text style={styles.totalEnemy}>{round.enemyTotal}</Text>
          </Text>
          <Text style={styles.damage}>
            造成 <Text style={styles.damageValue}>{round.damage}</Text> 點傷害
            {round.enemyDefeated
              ? "——敵人倒下了！"
              : round.counterDamage > 0
                ? `・反擊使你受到 ${round.counterDamage} 點傷害`
                : "・你閃過了反擊"}
          </Text>
        </>
      ) : (
        <Text style={styles.rollingText}>擲出骰子，以現實鍛鍊出的力量一決勝負。</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  panel: {
    alignItems: "center",
    paddingVertical: spacing.sm,
  },
  diceRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.md,
  },
  diceSide: {
    alignItems: "center",
    width: 110,
  },
  sideLabel: {
    color: colors.accent,
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 2,
    marginBottom: spacing.sm,
  },
  sideLabelEnemy: {
    color: colors.danger,
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 1,
    marginBottom: spacing.sm,
  },
  die: {
    width: 72,
    height: 72,
    borderRadius: 12,
    ...glowBorder,
    backgroundColor: colors.panelInner,
    alignItems: "center",
    justifyContent: "center",
  },
  dieFace: {
    fontSize: 52,
    lineHeight: 64,
  },
  vs: {
    color: colors.textDim,
    fontSize: 14,
    fontWeight: "800",
    marginHorizontal: spacing.md,
    letterSpacing: 2,
  },
  rollingText: {
    color: colors.textDim,
    fontSize: 13,
    fontStyle: "italic",
  },
  breakdown: {
    color: colors.textDim,
    fontSize: 12,
    textAlign: "center",
    lineHeight: 19,
    marginBottom: spacing.xs,
  },
  total: {
    color: colors.success,
    fontWeight: "800",
    fontSize: 14,
  },
  totalEnemy: {
    color: colors.danger,
    fontWeight: "800",
    fontSize: 14,
  },
  damage: {
    color: colors.text,
    fontSize: 13,
    textAlign: "center",
  },
  damageValue: {
    color: colors.gold,
    fontWeight: "800",
    fontSize: 16,
  },
});
