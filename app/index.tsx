import { useRouter } from "expo-router";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { SystemButton } from "../src/components/SystemButton";
import { resetGameState } from "../src/storage/local-store";
import { colors, spacing } from "../src/theme";

export default function TitleScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.center}>
        <Text style={styles.kicker}>[ SYSTEM ONLINE ]</Text>
        <Text style={styles.title}>SOLO SYSTEM</Text>
        <Text style={styles.tagline}>
          A real-life powered RPG. Your real-world actions train your
          character, unlock skills, and decide dice battles.
        </Text>
      </View>
      <View style={styles.actions}>
        <SystemButton
          label="OPEN STATUS WINDOW"
          onPress={() => router.push("/status")}
        />
        <SystemButton
          label="RESET PROGRESS"
          variant="ghost"
          onPress={async () => {
            await resetGameState();
            router.push("/status");
          }}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.xl,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  kicker: {
    color: colors.accent,
    fontSize: 12,
    letterSpacing: 3,
    marginBottom: spacing.md,
  },
  title: {
    color: colors.text,
    fontSize: 36,
    fontWeight: "800",
    letterSpacing: 6,
    marginBottom: spacing.lg,
  },
  tagline: {
    color: colors.textDim,
    fontSize: 14,
    textAlign: "center",
    lineHeight: 22,
  },
  actions: {
    paddingBottom: spacing.xl,
  },
});
