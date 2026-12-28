import { router } from "expo-router";
import { Alert, FlatList, Pressable, Text, View } from "react-native";

import { Icon } from "@/components/icon";
import { Button, Empty, Header, Screen } from "@/components/ui";
import { clearHistory, useHistory } from "@/lib/history";
import { describeScan } from "@/lib/scanned";
import { C, F } from "@/theme";

const VERDICT: Record<string, { text: string; color: string }> = {
  safe: { text: "Looked safe", color: C.accent },
  unknown: { text: "No problems found", color: C.soft },
  caution: { text: "Needed a check", color: C.warning },
  danger: { text: "Flagged as dangerous", color: C.dangerText },
};

const when = (t: number) => {
  const d = Date.now() - t;
  if (d < 60_000) return "Just now";
  if (d < 3_600_000) return `${Math.round(d / 60_000)} min ago`;
  if (d < 86_400_000) return `${Math.round(d / 3_600_000)} h ago`;
  return new Date(t).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
};

export default function History() {
  const { items, reload } = useHistory();
  return (
    <Screen edges={["top", "bottom"]}>
      <Header title="Scan history" right={items?.length ? (
        <Pressable onPress={() => Alert.alert("Clear history?", "This removes every scan from this phone.", [{ text: "Cancel", style: "cancel" }, { text: "Clear", style: "destructive", onPress: async () => { await clearHistory(); reload(); } }])} hitSlop={8}>
          <Text style={{ fontFamily: F.medium, fontSize: 15, color: C.soft, paddingHorizontal: 4 }}>Clear</Text>
        </Pressable>
      ) : undefined} />
      <Text style={{ marginTop: 8, marginBottom: 12, fontFamily: F.body, fontSize: 13, color: C.subtle }}>Kept on this phone only. We never upload what you scan.</Text>
      <FlatList
        data={items ?? []}
        keyExtractor={(x) => x.id}
        ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
        renderItem={({ item }) => {
          const p = describeScan(item.data);
          const v = item.verdict ? VERDICT[item.verdict] : null;
          return (
            <Pressable onPress={() => router.push({ pathname: "/scan-result", params: { data: item.data } })} style={({ pressed }) => [{ flexDirection: "row", alignItems: "center", gap: 12, padding: 12, borderRadius: 16, backgroundColor: C.raised, borderWidth: 1, borderColor: C.line }, pressed && { opacity: 0.75 }]}>
              <View style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: C.overlay, alignItems: "center", justifyContent: "center" }}>
                <Icon d={p.icon} size={20} />
              </View>
              <View style={{ flex: 1, minWidth: 0 }}>
                <Text numberOfLines={1} style={{ fontFamily: F.medium, fontSize: 15, color: C.text }}>{item.host ?? p.title}</Text>
                <Text numberOfLines={1} style={{ marginTop: 2, fontFamily: F.body, fontSize: 12, color: v?.color ?? C.subtle }}>
                  {v?.text ?? p.label}<Text style={{ color: C.subtle }}> · {when(item.at)}</Text>
                </Text>
              </View>
            </Pressable>
          );
        }}
        ListEmptyComponent={items ? <Empty title="Nothing scanned yet" body="Codes you scan show up here, with what our safety check found." action={<Button kind="secondary" title="Scan a code" onPress={() => router.replace("/scan")} />} /> : undefined}
      />
    </Screen>
  );
}
