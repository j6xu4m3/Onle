import React from "react";
import { StyleSheet, Text, View, ViewStyle } from "react-native";
import { colors, glowBorder, spacing } from "../theme";

type Props = {
  title?: string;
  // notification 樣式：仿《我獨自升級》置中的「！通知」系統視窗
  variant?: "default" | "notification";
  children: React.ReactNode;
  style?: ViewStyle;
};

export function SystemPanel({ title, variant = "default", children, style }: Props) {
  if (variant === "notification") {
    return (
      <View style={[styles.panel, styles.notification, style]}>
        <View style={styles.alertIcon}>
          <Text style={styles.alertMark}>!</Text>
        </View>
        {title ? <Text style={styles.notificationTitle}>{title}</Text> : null}
        <View style={styles.divider} />
        {children}
      </View>
    );
  }
  return (
    <View style={[styles.panel, style]}>
      {title ? (
        <View style={styles.titleRow}>
          <View style={styles.titleLine} />
          <Text style={styles.title}>{title}</Text>
          <View style={styles.titleLine} />
        </View>
      ) : null}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  panel: {
    backgroundColor: colors.panel,
    ...glowBorder,
    borderRadius: 10,
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  notification: {
    alignItems: "center",
  },
  alertIcon: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 2,
    borderColor: colors.accent,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.sm,
  },
  alertMark: {
    color: colors.accent,
    fontSize: 20,
    fontWeight: "800",
  },
  notificationTitle: {
    color: colors.accent,
    fontSize: 17,
    fontWeight: "800",
    letterSpacing: 8,
    marginBottom: spacing.sm,
  },
  divider: {
    alignSelf: "stretch",
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.panelBorder,
    marginBottom: spacing.md,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: spacing.md,
  },
  titleLine: {
    flex: 1,
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.panelBorder,
  },
  title: {
    color: colors.accent,
    fontSize: 13,
    fontWeight: "800",
    letterSpacing: 4,
    marginHorizontal: spacing.md,
  },
});
