import { Stack } from "expo-router";

import { C } from "@/theme";

export default function CreateLayout() {
  return <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: C.bg } }} />;
}
