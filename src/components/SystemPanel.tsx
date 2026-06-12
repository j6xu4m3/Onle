import React from "react";
import { StyleSheet, Text, View, ViewStyle } from "react-native";
import { colors, spacing } from "../theme";

type Props = {
  title?: string;
  children: React.ReactNode;
  style?: ViewStyle;
};

export function SystemPanel({ title, children, style }: Props) {
  return (
    <View style={[styles.panel, style]}>
      {title ? <Text style={styles.title}>[ {title} ]</Text> : null}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  panel: {
    backgroundColor: colors.panel,
    borderWidth: 1,
    borderColor: colors.panelBorder,
    borderRadius: 8,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    shadowColor: colors.accent,
    shadowOpacity: 0.25,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 0 },
  },
  title: {
    color: colors.accent,
    fontSize: 13,
    fontWeight: "700",
    letterSpacing: 2,
    marginBottom: spacing.md,
  },
});
