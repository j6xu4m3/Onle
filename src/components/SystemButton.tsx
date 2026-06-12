import React from "react";
import { Pressable, StyleSheet, Text, ViewStyle } from "react-native";
import { colors, spacing } from "../theme";

type Props = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  variant?: "primary" | "ghost" | "danger";
  style?: ViewStyle;
};

export function SystemButton({
  label,
  onPress,
  disabled = false,
  variant = "primary",
  style,
}: Props) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.base,
        variant === "primary" && styles.primary,
        variant === "ghost" && styles.ghost,
        variant === "danger" && styles.danger,
        pressed && styles.pressed,
        disabled && styles.disabled,
        style,
      ]}
    >
      <Text
        style={[
          styles.label,
          variant === "primary" && styles.labelPrimary,
          variant === "danger" && styles.labelDanger,
          disabled && styles.labelDisabled,
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: 6,
    borderWidth: 1,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    alignItems: "center",
    marginBottom: spacing.sm,
  },
  primary: {
    backgroundColor: "#13335C",
    borderColor: colors.accent,
  },
  ghost: {
    backgroundColor: "transparent",
    borderColor: colors.panelBorder,
  },
  danger: {
    backgroundColor: "#3A1320",
    borderColor: colors.danger,
  },
  pressed: {
    opacity: 0.7,
  },
  disabled: {
    opacity: 0.4,
  },
  label: {
    color: colors.textDim,
    fontSize: 14,
    fontWeight: "700",
    letterSpacing: 1.5,
  },
  labelPrimary: {
    color: colors.accent,
  },
  labelDanger: {
    color: colors.danger,
  },
  labelDisabled: {
    color: colors.textDim,
  },
});
