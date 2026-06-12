import { useRouter } from "expo-router";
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
import { currentQuest } from "../src/game/sample-data";
import { Proof } from "../src/game/types";
import { useGameState } from "../src/storage/use-game-state";
import { colors, spacing } from "../src/theme";

export default function ProofScreen() {
  const router = useRouter();
  const { state, update } = useGameState();
  const [confirmed, setConfirmed] = useState(false);
  const [note, setNote] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (!state) {
    return <View style={styles.container} />;
  }

  const quest = currentQuest(state);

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
    await update(applyQuestGrowth(state, proof));
    router.replace("/growth");
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <SystemPanel title="SUBMIT PROOF">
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
            I completed this quest in the real world.
          </Text>
        </Pressable>

        <TextInput
          style={styles.input}
          value={note}
          onChangeText={setNote}
          placeholder="Optional note: how did it go?"
          placeholderTextColor={colors.textDim}
          multiline
        />
      </SystemPanel>

      <SystemButton
        label="SUBMIT PROOF"
        onPress={submit}
        disabled={!confirmed || submitting}
      />
      <SystemButton
        label="NOT DONE YET"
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
    marginBottom: spacing.xs,
  },
  prompt: {
    color: colors.textDim,
    fontSize: 13,
    marginBottom: spacing.lg,
  },
  checkboxRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: spacing.lg,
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
    backgroundColor: "#13335C",
  },
  checkmark: {
    color: colors.accent,
    fontWeight: "700",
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
  },
});
