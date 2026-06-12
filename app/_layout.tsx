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
            letterSpacing: 2,
            fontSize: 14,
          },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="status" options={{ title: "STATUS WINDOW" }} />
        <Stack.Screen name="quest" options={{ title: "REAL QUEST" }} />
        <Stack.Screen name="proof" options={{ title: "PROOF" }} />
        <Stack.Screen
          name="growth"
          options={{ title: "GROWTH RESULT", headerBackVisible: false }}
        />
        <Stack.Screen
          name="battle"
          options={{ title: "DICE BATTLE", headerBackVisible: false }}
        />
        <Stack.Screen
          name="battle-result"
          options={{ title: "BATTLE RESULT", headerBackVisible: false }}
        />
      </Stack>
    </>
  );
}
