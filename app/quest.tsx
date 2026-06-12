import { useRouter } from "expo-router";
import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { QuestCard } from "../src/components/QuestCard";
import { SystemButton } from "../src/components/SystemButton";
import { SystemPanel } from "../src/components/SystemPanel";
import { systemObservation } from "../src/game/daily-quests";
import { useGameState } from "../src/storage/use-game-state";
import { colors, spacing } from "../src/theme";

export default function QuestScreen() {
  const router = useRouter();
  const { state } = useGameState();

  if (!state) {
    return <View style={styles.container} />;
  }

  const remaining = state.dailyQuests.filter((q) => !q.completed).length;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <SystemPanel variant="notification" title="每日任務">
        <Text style={styles.observation}>{systemObservation(state)}</Text>
        <Text style={styles.remaining}>
          {remaining > 0
            ? `今日剩餘任務：${remaining} 項`
            : "今日任務已全數完成。等待明日刷新。"}
        </Text>
      </SystemPanel>

      {state.dailyQuests.map((quest) => {
        const skill = state.player.skills.find(
          (s) => s.id === quest.skillXpTargetId
        );
        return (
          <View key={quest.id}>
            <QuestCard quest={quest} skillName={skill?.name} />
            {!quest.completed ? (
              <Pressable
                style={styles.reportButton}
                onPress={() =>
                  router.push({ pathname: "/proof", params: { questId: quest.id } })
                }
              >
                <Text style={styles.reportText}>我已在現實中完成 → 回報</Text>
              </Pressable>
            ) : null}
          </View>
        );
      })}

      <Text style={styles.note}>
        任務必須在現實世界完成。只有真實的行動，能成為你的力量。
      </Text>
      <SystemButton
        label="回到狀態視窗"
        variant="ghost"
        onPress={() => router.back()}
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
  observation: {
    color: colors.text,
    fontSize: 13,
    lineHeight: 21,
    textAlign: "center",
    marginBottom: spacing.sm,
  },
  remaining: {
    color: colors.accent,
    fontSize: 13,
    fontWeight: "700",
    textAlign: "center",
  },
  reportButton: {
    borderWidth: 1,
    borderColor: colors.accent,
    borderRadius: 6,
    paddingVertical: spacing.sm,
    alignItems: "center",
    marginTop: -spacing.xs,
    marginBottom: spacing.md,
    backgroundColor: "#0E2A50",
  },
  reportText: {
    color: colors.accent,
    fontSize: 13,
    fontWeight: "700",
    letterSpacing: 1,
  },
  note: {
    color: colors.textDim,
    fontSize: 12,
    fontStyle: "italic",
    textAlign: "center",
    marginVertical: spacing.md,
    lineHeight: 18,
  },
});
