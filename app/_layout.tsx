import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React from "react";
import { colors } from "../src/theme";

export default function RootLayout() {
  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: colors.accent,
          headerTitleStyle: {
            color: colors.accent,
            fontWeight: "700",
            letterSpacing: 4,
            fontSize: 14,
          },
          headerShadowVisible: false,
          headerBackButtonDisplayMode: "minimal",
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="awakening" options={{ headerShown: false }} />
        <Stack.Screen name="status" options={{ title: "狀態視窗" }} />
        <Stack.Screen name="quest" options={{ title: "每日任務" }} />
        <Stack.Screen name="proof" options={{ title: "完成回報" }} />
        <Stack.Screen
          name="growth"
          options={{ title: "成長結果", headerBackVisible: false }}
        />
        <Stack.Screen
          name="battle"
          options={{ title: "骰子戰鬥", headerBackVisible: false }}
        />
        <Stack.Screen
          name="battle-result"
          options={{ title: "戰鬥結果", headerBackVisible: false }}
        />
      </Stack>
    </>
  );
}
