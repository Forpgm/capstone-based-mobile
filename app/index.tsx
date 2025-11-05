import { Redirect } from "expo-router";
import React from "react";

export default function index() {
  const user = null;
  if (user) {
    return <Redirect href="/(tabs)/(home)/brand-home" />;
  }
  return <Redirect href="/(guest)/(search)" />;
}
