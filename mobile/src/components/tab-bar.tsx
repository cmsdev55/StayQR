import type { BottomTabBarProps } from "expo-router/js-tabs";
import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Icon, I } from "@/components/icon";
import { C, F } from "@/theme";

const TABS: Record<string, { label: string; icon: string }> = {
  home: { label: "Home", icon: I.home },
  codes: { label: "My codes", icon: I.codes },
  card: { label: "Card", icon: I.card },
  account: { label: "Account", icon: I.account },
};

/** The design's tab bar: four tabs with a raised lime Scan button in the middle that opens the scanner. */
export function TabBar({ state, navigateToTab }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const routes = state.routes.filter((r) => TABS[r.name]);
  const tab = (r: (typeof routes)[number]) => {
    const i = state.routes.indexOf(r);
    const on = state.index === i;
    const t = TABS[r.name];
    return (
      <Pressable
        key={r.key}
        accessibilityRole="tab"
        accessibilityState={{ selected: on }}
        accessibilityLabel={t.label}
        onPress={() => {
          if (on) return;
          Haptics.selectionAsync().catch(() => {});
          navigateToTab(r.key);
        }}
        style={st.tab}>
        <Icon d={t.icon} size={24} color={on ? C.text : C.tabOff} />
        <Text style={[st.label, { color: on ? C.text : C.tabOff }]}>{t.label}</Text>
      </Pressable>
    );
  };
  return (
    <View style={[st.bar, { paddingBottom: Math.max(insets.bottom, 10) }]}>
      {routes.slice(0, 2).map(tab)}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Scan a code"
        onPress={() => {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
          router.push("/scan");
        }}
        style={({ pressed }) => [st.scan, pressed && { transform: [{ scale: 0.95 }] }]}>
        <Icon d={I.scan} size={28} color={C.accentInk} width={2} />
      </Pressable>
      {routes.slice(2).map(tab)}
    </View>
  );
}

const st = StyleSheet.create({
  bar: { flexDirection: "row", alignItems: "flex-start", justifyContent: "space-between", paddingTop: 8, paddingHorizontal: 12, backgroundColor: "rgba(13,15,20,0.98)", borderTopWidth: 1, borderTopColor: C.line },
  tab: { width: 64, height: 52, alignItems: "center", justifyContent: "center", gap: 4 },
  label: { fontFamily: F.medium, fontSize: 11 },
  scan: {
    width: 64, height: 64, marginTop: -22, borderRadius: 999, backgroundColor: C.accent, alignItems: "center", justifyContent: "center",
    borderWidth: 6, borderColor: C.bg, boxShadow: "0 0 28px rgba(182,255,59,0.35)",
  },
});
