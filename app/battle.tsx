import { useRouter } from "expo-router";
import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { DiceRollPanel } from "../src/components/DiceRollPanel";
import { SystemButton } from "../src/components/SystemButton";
import { SystemPanel } from "../src/components/SystemPanel";
import {
  finishBattle,
  getAttackOptions,
  resolveBattleRound,
  startBattle,
} from "../src/game/dice-battle";
import { STAT_LABELS, StatKey } from "../src/game/types";
import { useGameState } from "../src/storage/use-game-state";
import { colors, spacing } from "../src/theme";

export default function BattleScreen() {
  const router = useRouter();
  const { state, update } = useGameState();

  if (!state) {
    return <View style={styles.container} />;
  }

  // Dice battle is gated behind real-world quest completion.
  if (!state.battle && !state.battleReady) {
    return (
      <View style={[styles.container, styles.content]}>
        <SystemPanel title="GATE SEALED">
          <Text style={styles.body}>
            The battle gate only opens after real-world effort. Complete a real
            quest to challenge the next enemy.
          </Text>
        </SystemPanel>
        <SystemButton label="VIEW QUEST" onPress={() => router.replace("/quest")} />
        <SystemButton
          label="BACK TO STATUS"
          variant="ghost"
          onPress={() => router.replace("/status")}
        />
      </View>
    );
  }

  if (!state.battle) {
    const begin = async () => {
      await update({ ...state, battle: startBattle(state), battleReady: false });
    };
    return (
      <View style={[styles.container, styles.content]}>
        <SystemPanel title="GATE OPEN">
          <Text style={styles.body}>
            Your real-world effort opened the gate. An enemy awaits.
          </Text>
        </SystemPanel>
        <SystemButton label="BEGIN BATTLE" onPress={begin} />
      </View>
    );
  }

  const battle = state.battle;
  const lastRound = battle.log[battle.log.length - 1];
  const options = getAttackOptions(state.player);

  const attack = async (stat: StatKey) => {
    if (battle.finished) {
      return;
    }
    const next = resolveBattleRound(state.player, battle, stat);
    await update({ ...state, battle: next });
  };

  const viewResult = async () => {
    await update(finishBattle(state));
    router.replace("/battle-result");
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <SystemPanel title="ENEMY">
        <View style={styles.hpRow}>
          <Text style={styles.enemyName}>{battle.enemy.name}</Text>
          <Text style={styles.enemyHp}>
            HP {battle.enemyHp} / {battle.enemy.hp}
          </Text>
        </View>
        <View style={styles.hpRow}>
          <Text style={styles.playerLabel}>
            {state.player.name} (Lv.{state.player.level})
          </Text>
          <Text style={styles.playerHp}>
            HP {battle.playerHp} / {state.player.maxHp}
          </Text>
        </View>
      </SystemPanel>

      {lastRound ? (
        <SystemPanel title="LAST ROLL">
          <DiceRollPanel round={lastRound} enemyName={battle.enemy.name} />
        </SystemPanel>
      ) : null}

      {battle.finished ? (
        <>
          <SystemPanel title={battle.victory ? "VICTORY" : "DEFEAT"}>
            <Text style={battle.victory ? styles.victory : styles.defeat}>
              {battle.victory
                ? `${battle.enemy.name} has been defeated.`
                : "You were overwhelmed. Train in the real world and return."}
            </Text>
          </SystemPanel>
          <SystemButton label="VIEW RESULT" onPress={viewResult} />
        </>
      ) : (
        <SystemPanel title="CHOOSE YOUR ATTACK">
          {options.map((option) => (
            <SystemButton
              key={option.stat}
              label={`${option.label} · ${STAT_LABELS[option.stat]} ${option.statValue}${
                option.skillBonus > 0 ? ` +${option.skillBonus} skill` : ""
              }`}
              onPress={() => attack(option.stat)}
            />
          ))}
          <Text style={styles.body}>
            Roll = d6 + stat + passive skill bonus vs enemy d6 + defense.
          </Text>
        </SystemPanel>
      )}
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
  hpRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing.sm,
  },
  enemyName: {
    color: colors.danger,
    fontSize: 16,
    fontWeight: "800",
  },
  enemyHp: {
    color: colors.danger,
    fontSize: 14,
    fontWeight: "700",
  },
  playerLabel: {
    color: colors.success,
    fontSize: 14,
    fontWeight: "700",
  },
  playerHp: {
    color: colors.success,
    fontSize: 14,
    fontWeight: "700",
  },
  victory: {
    color: colors.gold,
    fontSize: 15,
    fontWeight: "700",
  },
  defeat: {
    color: colors.danger,
    fontSize: 15,
    fontWeight: "700",
  },
  body: {
    color: colors.textDim,
    fontSize: 12,
    fontStyle: "italic",
    marginTop: spacing.sm,
    lineHeight: 18,
  },
});
