import React, { ReactNode } from "react";
import { SafeAreaView } from "react-native";

export default function GuestProfileLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <SafeAreaView className="flex-1 bg-white mt-10 p-6">
      {children}
    </SafeAreaView>
  );
}
