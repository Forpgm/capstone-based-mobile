import { Stack } from "expo-router";
import React from "react";

export default function _layout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="brand-home" />
      <Stack.Screen name="mall-home" />
    </Stack>
  );
}
