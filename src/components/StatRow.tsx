import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { colors, spacing } from "../theme";

type Props = {
  label: string;
  value: number | string;
  gain?: number;
};

export function StatRow({ label, value, gain }: Props) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.right}>
        <Text style={styles.value}>{value}</Text>
        {gain ? <Text style={styles.gain}>+{gain}</Text> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: spacing.xs + 2,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.panelBorder,
  },
  label: {
    color: colors.textDim,
    fontSize: 13,
    fontWeight: "600",
    letterSpacing: 1.5,
  },
  right: {
    flexDirection: "row",
    alignItems: "center",
  },
  value: {
    color: colors.text,
    fontSize: 15,
    fontWeight: "700",
  },
  gain: {
    color: colors.gold,
    fontSize: 13,
    fontWeight: "700",
    marginLeft: spacing.sm,
  },
});
