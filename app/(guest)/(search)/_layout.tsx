import { Stack } from "expo-router";
import React from "react";

export default function SearchStackLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="search" options={{ headerTitle: "Search" }} />
      <Stack.Screen name="search-result" options={{ headerTitle: "Results" }} />
    </Stack>
  );
}
