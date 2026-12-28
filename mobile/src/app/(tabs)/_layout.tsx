import { Tabs } from "expo-router";

import { TabBar } from "@/components/tab-bar";
import { C } from "@/theme";

export default function TabsLayout() {
  return (
    <Tabs tabBar={(p) => <TabBar {...p} />} screenOptions={{ headerShown: false, sceneStyle: { backgroundColor: C.bg } }}>
      <Tabs.Screen name="home" />
      <Tabs.Screen name="codes" />
      <Tabs.Screen name="card" />
      <Tabs.Screen name="account" />
    </Tabs>
  );
}
