import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SystemButton } from "../src/components/SystemButton";
import { SystemPanel } from "../src/components/SystemPanel";
import { applyQuestGrowth } from "../src/game/growth-rules";
import { Proof } from "../src/game/types";
import { useGameState } from "../src/storage/use-game-state";
import { colors, spacing } from "../src/theme";

export default function ProofScreen() {
  const router = useRouter();
  const { questId } = useLocalSearchParams<{ questId?: string }>();
  const { state, update } = useGameState();
  const [confirmed, setConfirmed] = useState(false);
  const [note, setNote] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (!state) {
    return <View style={styles.container} />;
  }

  const quest = state.dailyQuests.find((q) => q.id === questId && !q.completed);

  if (!quest) {
    return (
      <View style={[styles.container, styles.content]}>
        <SystemPanel variant="notification" title="通　知">
          <Text style={styles.prompt}>找不到可回報的任務，或任務已完成。</Text>
        </SystemPanel>
        <SystemButton label="回到每日任務" onPress={() => router.replace("/quest")} />
      </View>
    );
  }

  const submit = async () => {
    if (!confirmed || submitting) {
      return;
    }
    setSubmitting(true);
    const proof: Proof = {
      questId: quest.id,
      confirmed: true,
      note: note.trim() || undefined,
      submittedAt: new Date().toISOString(),
    };
    await update(applyQuestGrowth(state, quest.id, proof));
    router.replace("/growth");
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <SystemPanel variant="notification" title="完成回報">
        <Text style={styles.questTitle}>{quest.title}</Text>
        <Text style={styles.prompt}>{quest.proofPrompt}</Text>

        <Pressable
          style={styles.checkboxRow}
          onPress={() => setConfirmed((value) => !value)}
        >
          <View style={[styles.checkbox, confirmed && styles.checkboxChecked]}>
            {confirmed ? <Text style={styles.checkmark}>✓</Text> : null}
          </View>
          <Text style={styles.checkboxLabel}>
            我已在「現實世界」完成了這個任務。
          </Text>
        </Pressable>

        <TextInput
          style={styles.input}
          value={note}
          onChangeText={setNote}
          placeholder="備註（選填）：過程如何？"
          placeholderTextColor={colors.textDim}
          multiline
        />
      </SystemPanel>

      <SystemButton
        label="提交回報"
        onPress={submit}
        disabled={!confirmed || submitting}
      />
      <SystemButton
        label="還沒完成，先返回"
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
  questTitle: {
    color: colors.text,
    fontSize: 16,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: spacing.xs,
  },
  prompt: {
    color: colors.textDim,
    fontSize: 13,
    textAlign: "center",
    marginBottom: spacing.lg,
  },
  checkboxRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: spacing.lg,
    alignSelf: "stretch",
  },
  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 1,
    borderColor: colors.accent,
    borderRadius: 4,
    alignItems: "center",
    justifyContent: "center",
    marginRight: spacing.md,
  },
  checkboxChecked: {
    backgroundColor: "#0E2A50",
  },
  checkmark: {
    color: colors.accent,
    fontWeight: "800",
  },
  checkboxLabel: {
    color: colors.text,
    fontSize: 14,
    flex: 1,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.panelBorder,
    borderRadius: 6,
    color: colors.text,
    padding: spacing.md,
    minHeight: 70,
    textAlignVertical: "top",
    fontSize: 13,
    alignSelf: "stretch",
  },
});
