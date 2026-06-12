import { useRouter } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { DiceRollPanel } from "../src/components/DiceRollPanel";
import { ProgressBar } from "../src/components/ProgressBar";
import { SystemButton } from "../src/components/SystemButton";
import { SystemPanel } from "../src/components/SystemPanel";
import {
  finishBattle,
  openBattleGate,
  pickBestAttack,
  resolveBattleRound,
} from "../src/game/dice-battle";
import { STAT_LABELS } from "../src/game/types";
import { useGameState } from "../src/storage/use-game-state";
import { colors, spacing } from "../src/theme";

const ROLL_DURATION_MS = 1100;
const ROLL_TICK_MS = 80;

export default function BattleScreen() {
  const router = useRouter();
  const { state, update } = useGameState();
  const [rolling, setRolling] = useState(false);
  const [rollingFaces, setRollingFaces] = useState<[number, number]>([1, 1]);
  const timersRef = useRef<{ interval?: number; timeout?: number }>({});

  useEffect(() => {
    return () => {
      const { interval, timeout } = timersRef.current;
      if (interval !== undefined) clearInterval(interval);
      if (timeout !== undefined) clearTimeout(timeout);
    };
  }, []);

  if (!state) {
    return <View style={styles.container} />;
  }

  // 戰鬥之門被「挑戰鑰匙」封印：只有現實任務能產生鑰匙。
  if (!state.battle && state.battleKeys <= 0) {
    return (
      <View style={[styles.container, styles.content]}>
        <SystemPanel variant="notification" title="門扉緊閉">
          <Text style={styles.body}>
            戰鬥之門被封印著。{"\n\n"}
            完成現實世界的任務，取得「挑戰鑰匙」後再來吧。
          </Text>
        </SystemPanel>
        <SystemButton label="查看每日任務" onPress={() => router.replace("/quest")} />
        <SystemButton
          label="回到狀態視窗"
          variant="ghost"
          onPress={() => router.replace("/status")}
        />
      </View>
    );
  }

  if (!state.battle) {
    return (
      <View style={[styles.container, styles.content]}>
        <SystemPanel variant="notification" title="門扉開啟">
          <Text style={styles.body}>
            你以現實中的行動取得了鑰匙。{"\n"}
            門的另一側，敵人正在等待。{"\n\n"}
            （將消耗 1 把挑戰鑰匙）
          </Text>
        </SystemPanel>
        <SystemButton label="踏入戰鬥" onPress={() => update(openBattleGate(state))} />
        <SystemButton
          label="回到狀態視窗"
          variant="ghost"
          onPress={() => router.replace("/status")}
        />
      </View>
    );
  }

  const battle = state.battle;
  const lastRound = battle.log[battle.log.length - 1] ?? null;
  const best = pickBestAttack(state.player);

  const attack = () => {
    if (battle.finished || rolling) {
      return;
    }
    const next = resolveBattleRound(state.player, battle, best.stat);
    setRolling(true);
    timersRef.current.interval = setInterval(() => {
      setRollingFaces([
        1 + Math.floor(Math.random() * 6),
        1 + Math.floor(Math.random() * 6),
      ]);
    }, ROLL_TICK_MS) as unknown as number;
    timersRef.current.timeout = setTimeout(async () => {
      if (timersRef.current.interval !== undefined) {
        clearInterval(timersRef.current.interval);
      }
      setRolling(false);
      await update({ ...state, battle: next });
    }, ROLL_DURATION_MS) as unknown as number;
  };

  const viewResult = async () => {
    await update(finishBattle(state));
    router.replace("/battle-result");
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <SystemPanel title="戰況">
        <Text style={styles.enemyName}>{battle.enemy.name}</Text>
        <ProgressBar
          label="敵方生命"
          current={battle.enemyHp}
          max={battle.enemy.hp}
          color={colors.danger}
        />
        <ProgressBar
          label={`${state.player.name} 生命`}
          current={battle.playerHp}
          max={state.player.maxHp}
          color={colors.success}
        />
      </SystemPanel>

      <SystemPanel title={rolling ? "擲骰中" : `第 ${battle.round} 回合`}>
        <DiceRollPanel
          rolling={rolling}
          rollingFaces={rollingFaces}
          round={lastRound}
          enemyName={battle.enemy.name}
        />
      </SystemPanel>

      {battle.finished && !rolling ? (
        <>
          <SystemPanel
            variant="notification"
            title={battle.victory ? "討伐成功" : "敗　北"}
          >
            <Text style={battle.victory ? styles.victory : styles.defeat}>
              {battle.victory
                ? `「${battle.enemy.name}」已被討伐。`
                : "你被擊倒了。回到現實繼續鍛鍊，再來挑戰吧。"}
            </Text>
          </SystemPanel>
          <SystemButton label="查看戰鬥結果" onPress={viewResult} />
        </>
      ) : (
        <>
          <SystemButton
            label={
              rolling
                ? "骰子滾動中⋯⋯"
                : `擲骰攻擊：${best.label}（${STAT_LABELS[best.stat]} ${best.statValue}${
                    best.skillBonus > 0 ? ` ＋ 技能 ${best.skillBonus}` : ""
                  }）`
            }
            onPress={attack}
            disabled={rolling}
          />
          <Text style={styles.hint}>
            系統已自動選擇你最強的戰技
            {best.skillName ? `——加成來自被動技能「${best.skillName}」` : ""}。
            擲骰結果 ＝ d6 ＋ 能力值 ＋ 技能加成。
          </Text>
        </>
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
  enemyName: {
    color: colors.danger,
    fontSize: 18,
    fontWeight: "800",
    letterSpacing: 2,
    textAlign: "center",
    marginBottom: spacing.md,
  },
  victory: {
    color: colors.gold,
    fontSize: 15,
    fontWeight: "700",
    textAlign: "center",
  },
  defeat: {
    color: colors.danger,
    fontSize: 15,
    fontWeight: "700",
    textAlign: "center",
    lineHeight: 22,
  },
  body: {
    color: colors.textDim,
    fontSize: 13,
    textAlign: "center",
    lineHeight: 21,
  },
  hint: {
    color: colors.textDim,
    fontSize: 11,
    fontStyle: "italic",
    textAlign: "center",
    marginTop: spacing.sm,
    lineHeight: 17,
  },
});
