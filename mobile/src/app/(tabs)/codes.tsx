import { router } from "expo-router";
import { useMemo, useState } from "react";
import { FlatList, Pressable, RefreshControl, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { CodeRow } from "@/components/code-row";
import { Icon, I } from "@/components/icon";
import { Button, Empty, Panel } from "@/components/ui";
import { useAuth } from "@/lib/auth";
import { fmt } from "@/lib/format";
import { usePull } from "@/lib/pull";
import { useCodes } from "@/lib/queries";
import { C, F } from "@/theme";

type Filter = "All" | "Live" | "Paused" | "Cards";

export default function Codes() {
  const { user, plan } = useAuth();
  const codes = useCodes();
  const pull = usePull(() => codes.refetch());
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<Filter>("All");

  const rows = useMemo(() => {
    const all = codes.data ?? [];
    const needle = q.trim().toLowerCase();
    return all.filter((c) => {
      if (filter === "Live" && (c.paused || c.disabled || c.kind === "card")) return false;
      if (filter === "Paused" && !c.paused) return false;
      if (filter === "Cards" && c.kind !== "card") return false;
      return !needle || `${c.name} ${c.destination} ${c.slug}`.toLowerCase().includes(needle);
    });
  }, [codes.data, q, filter]);
  const total = (codes.data ?? []).reduce((a, c) => a + c.scans30, 0);

  const head = (
    <View style={{ gap: 12, marginBottom: 14 }}>
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
        <Text style={{ fontFamily: F.display, fontSize: 30, letterSpacing: -0.32, color: C.text }}>My codes</Text>
        <Pressable onPress={() => router.push({ pathname: "/create", params: { mode: "dynamic" } })} accessibilityRole="button" style={{ height: 44, paddingHorizontal: 16, borderRadius: 999, backgroundColor: C.text, flexDirection: "row", alignItems: "center", gap: 6 }}>
          <Icon d={I.plus} size={16} color={C.ink} width={2.4} />
          <Text style={{ fontFamily: F.semibold, fontSize: 14, color: C.ink }}>New</Text>
        </Pressable>
      </View>
      {user ? (
        <>
          <View style={{ height: 46, paddingHorizontal: 14, borderRadius: 12, backgroundColor: C.raised, borderWidth: 1, borderColor: "rgba(255,255,255,0.1)", flexDirection: "row", alignItems: "center", gap: 10 }}>
            <Icon d={I.search} size={18} color={C.subtle} />
            <TextInput value={q} onChangeText={setQ} placeholder="Search codes and links" placeholderTextColor={C.subtle} keyboardAppearance="dark" clearButtonMode="while-editing" style={{ flex: 1, color: C.text, fontFamily: F.body, fontSize: 16 }} accessibilityLabel="Search codes" />
          </View>
          <View style={{ flexDirection: "row", gap: 8 }}>
            {(["All", "Live", "Paused", "Cards"] as Filter[]).map((f) => {
              const on = f === filter;
              return (
                <Pressable key={f} onPress={() => setFilter(f)} accessibilityRole="button" accessibilityState={{ selected: on }} style={{ height: 38, paddingHorizontal: 14, borderRadius: 999, borderWidth: 1, borderColor: on ? C.text : "rgba(255,255,255,0.12)", backgroundColor: on ? C.text : C.raised, justifyContent: "center" }}>
                  <Text style={{ fontFamily: F.medium, fontSize: 14, color: on ? C.ink : C.soft }}>{f}</Text>
                </Pressable>
              );
            })}
          </View>
          <View style={{ flexDirection: "row", gap: 10 }}>
            <Stat label="Scans, last 30 days" value={fmt(total)} />
            <Stat label="Plan" value={plan?.tier === "lifetime" ? "Lifetime" : plan?.pro ? "Pro" : "Free"} />
          </View>
        </>
      ) : null}
    </View>
  );

  return (
    <SafeAreaView edges={["top"]} style={{ flex: 1, backgroundColor: C.bg }}>
      <FlatList
        data={user ? rows : []}
        keyExtractor={(c) => c.id}
        renderItem={({ item }) => <CodeRow code={item} />}
        ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
        ListHeaderComponent={head}
        contentContainerStyle={{ padding: 20, paddingTop: 12, paddingBottom: 32 }}
        keyboardDismissMode="on-drag"
        refreshControl={user ? <RefreshControl tintColor={C.muted} {...pull} /> : undefined}
        ListEmptyComponent={
          !user ? (
            <Empty
              title="Your dynamic codes live here"
              body="Sign in to see the codes you made on endureqr.com or in the app, change their links and see every scan."
              action={<Button kind="secondary" title="Sign in" onPress={() => router.push("/sign-in")} />}
            />
          ) : codes.isLoading ? undefined : codes.error ? (
            <Empty title="Couldn't load your codes" body={(codes.error as Error).message} action={<Button kind="secondary" title="Try again" onPress={() => codes.refetch()} />} />
          ) : (codes.data ?? []).length ? (
            <Text style={{ fontFamily: F.body, color: C.muted, textAlign: "center", marginTop: 24 }}>No codes match.</Text>
          ) : (
            <Empty title="No dynamic codes yet" body="A dynamic code points at a short link you can change any time, even after printing. Your first one is free." action={<Button kind="secondary" title="Make a dynamic code" onPress={() => router.push({ pathname: "/create", params: { mode: "dynamic" } })} />} />
          )
        }
      />
    </SafeAreaView>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <Panel style={{ flex: 1, paddingVertical: 12, paddingHorizontal: 14, borderRadius: 16 }}>
      <Text style={{ fontFamily: F.body, fontSize: 12, color: C.muted }}>{label}</Text>
      <Text style={{ marginTop: 4, fontFamily: F.display, fontSize: 24, color: C.text }}>{value}</Text>
    </Panel>
  );
}
