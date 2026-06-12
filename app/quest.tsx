import { useRouter } from "expo-router";
import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { QuestCard } from "../src/components/QuestCard";
import { SystemButton } from "../src/components/SystemButton";
import { SystemPanel } from "../src/components/SystemPanel";
import { currentQuest } from "../src/game/sample-data";
import { useGameState } from "../src/storage/use-game-state";
import { colors, spacing } from "../src/theme";

export default function QuestScreen() {
  const router = useRouter();
  const { state } = useGameState();

  if (!state) {
    return <View style={styles.container} />;
  }

  const quest = currentQuest(state);
  const questSkill = state.player.skills.find(
    (s) => s.id === quest.skillXpTargetId
  );

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <SystemPanel title="CURRENT QUEST">
        <QuestCard quest={quest} skillName={questSkill?.name} />
        <Text style={styles.note}>
          This quest must be completed in the real world. Only real action
          makes your character stronger.
        </Text>
      </SystemPanel>

      <SystemButton
        label="I COMPLETED THIS IN REAL LIFE"
        onPress={() => router.push("/proof")}
      />
      <SystemButton
        label="BACK TO STATUS"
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
  note: {
    color: colors.textDim,
    fontSize: 12,
    fontStyle: "italic",
    marginTop: spacing.md,
    lineHeight: 18,
  },
});
