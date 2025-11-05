import { useSearchParams } from "expo-router/build/hooks";
import React from "react";
import { SafeAreaView, Text } from "react-native";

export default function Home() {
  const params = useSearchParams();
  const { onboardingStatus } = params as { onboardingStatus?: string };
  console.log(onboardingStatus);
  return (
    <SafeAreaView>
      <Text>Home</Text>
    </SafeAreaView>
  );
}
