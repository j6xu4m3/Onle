import { useRouter } from "expo-router";
import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { ProgressBar } from "../src/components/ProgressBar";
import { QuestCard } from "../src/components/QuestCard";
import { SkillCard } from "../src/components/SkillCard";
import { StatRow } from "../src/components/StatRow";
import { SystemButton } from "../src/components/SystemButton";
import { SystemPanel } from "../src/components/SystemPanel";
import { startNewDay } from "../src/game/daily-quests";
import { PLAYER_XP_PER_LEVEL } from "../src/game/growth-rules";
import { STAT_KEYS, STAT_LABELS } from "../src/game/types";
import { useGameState } from "../src/storage/use-game-state";
import { colors, spacing } from "../src/theme";

export default function StatusScreen() {
  const router = useRouter();
  const { state, update } = useGameState();

  if (!state) {
    return <View style={styles.container} />;
  }

  if (!state.awakened) {
    return (
      <View style={[styles.container, styles.content]}>
        <SystemPanel variant="notification" title="通　知">
          <Text style={styles.hintCenter}>尚未偵測到覺醒紀錄。</Text>
        </SystemPanel>
        <SystemButton
          label="開始覺醒檢測"
          onPress={() => router.replace("/awakening")}
        />
      </View>
    );
  }

  const { player } = state;
  const xpIntoLevel = player.xp % PLAYER_XP_PER_LEVEL;
  const completedToday = state.dailyQuests.filter((q) => q.completed).length;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <SystemPanel title="狀態視窗">
        <View style={styles.headerRow}>
          <Text style={styles.name}>{player.name}</Text>
          <Text style={styles.level}>Lv.{player.level}</Text>
        </View>
        <ProgressBar
          label="生命"
          current={player.hp}
          max={player.maxHp}
          color={colors.danger}
        />
        <ProgressBar
          label="經驗"
          current={xpIntoLevel}
          max={PLAYER_XP_PER_LEVEL}
          color={colors.accent}
        />
        <StatRow label="挑戰鑰匙" value={`× ${state.battleKeys}`} />
        <StatRow label="累計完成任務" value={state.questsCompleted} />
        <StatRow label="戰鬥勝場" value={state.battlesWon} />
      </SystemPanel>

      <SystemPanel title={`每日任務（${completedToday} / ${state.dailyQuests.length}）`}>
        {state.dailyQuests.map((quest) => (
          <QuestCard key={quest.id} quest={quest} compact />
        ))}
        <SystemButton
          label="前往每日任務"
          onPress={() => router.push("/quest")}
          style={{ marginTop: spacing.sm }}
        />
        {state.battle ? (
          <SystemButton
            label="返回進行中的戰鬥"
            onPress={() => router.push("/battle")}
          />
        ) : state.battleKeys > 0 ? (
          <SystemButton
            label={`開啟戰鬥之門（鑰匙 × ${state.battleKeys}）`}
            onPress={() => router.push("/battle")}
          />
        ) : (
          <Text style={styles.hint}>
            完成現實任務可獲得挑戰鑰匙，開啟戰鬥之門。
          </Text>
        )}
      </SystemPanel>

      <SystemPanel title="能力值">
        {STAT_KEYS.map((key) => (
          <StatRow key={key} label={STAT_LABELS[key]} value={player.stats[key]} />
        ))}
        <Text style={styles.hint}>能力值只會因現實任務的完成而成長。</Text>
      </SystemPanel>

      <SystemPanel title="被動技能">
        {player.skills.map((skill) => (
          <SkillCard key={skill.id} skill={skill} />
        ))}
      </SystemPanel>

      <SystemButton
        label="（測試用）跳到隔日，刷新每日任務"
        variant="ghost"
        onPress={() => update(startNewDay(state, state.dayKey))}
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
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing.md,
  },
  name: {
    color: colors.text,
    fontSize: 20,
    fontWeight: "800",
    letterSpacing: 2,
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
  hintCenter: {
    color: colors.textDim,
    fontSize: 13,
    textAlign: "center",
  },
});
