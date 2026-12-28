import { router } from "expo-router";
import { Pressable, RefreshControl, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { CodeRow } from "@/components/code-row";
import { Icon, I } from "@/components/icon";
import { Button, Empty, Label, Panel } from "@/components/ui";
import { useAuth } from "@/lib/auth";
import { fmt, initials } from "@/lib/format";
import { usePull } from "@/lib/pull";
import { useCodes } from "@/lib/queries";
import { C, F } from "@/theme";

const greeting = () => {
  const h = new Date().getHours();
  return h < 5 ? "Good evening" : h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
};

export default function Home() {
  const { user } = useAuth();
  const codes = useCodes("link");
  const pull = usePull(() => codes.refetch());
  const list = codes.data ?? [];
  const total = list.reduce((a, c) => a + c.scans30, 0);
  const first = user?.name?.split(" ")[0];

  return (
    <SafeAreaView edges={["top"]} style={{ flex: 1, backgroundColor: C.bg }}>
      <ScrollView
        contentContainerStyle={{ padding: 20, paddingTop: 12, paddingBottom: 32 }}
        refreshControl={user ? <RefreshControl tintColor={C.muted} {...pull} /> : undefined}>
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
          <View style={{ flex: 1 }}>
            <Text style={{ fontFamily: F.body, fontSize: 14, color: C.muted }}>{greeting()}{first ? `, ${first}` : ""}</Text>
            <Text style={{ marginTop: 4, fontFamily: F.display, fontSize: 28, letterSpacing: -0.28, color: C.text }}>What do you need?</Text>
          </View>
          <Pressable onPress={() => router.navigate("/account")} accessibilityRole="button" accessibilityLabel="Account" style={st.avatar}>
            {user ? <Text style={{ fontFamily: F.semibold, fontSize: 14, color: C.text }}>{initials(user.name, user.email)}</Text> : <Icon d={I.account} size={20} />}
          </Pressable>
        </View>

        <View style={{ flexDirection: "row", gap: 12, marginTop: 22 }}>
          <BigTile accent title="Scan a code" sub="Safety-checked links" icon={I.scan} onPress={() => router.push("/scan")} />
          <BigTile title="Create a code" sub="Free, no watermark" icon={I.plus} onPress={() => router.push("/create")} />
        </View>

        <Label style={{ marginTop: 26, marginBottom: 10 }}>Quick create</Label>
        <View style={{ flexDirection: "row", gap: 10 }}>
          <Quick label="Link" icon={I.link} onPress={() => router.push({ pathname: "/create/[type]", params: { type: "url" } })} />
          <Quick label="Wi-Fi" icon={I.wifi} onPress={() => router.push({ pathname: "/create/[type]", params: { type: "wifi" } })} />
          <Quick label="Contact" icon={I.contact} onPress={() => router.push({ pathname: "/create/[type]", params: { type: "vcard" } })} />
          <Quick label="All 19" icon={I.more} onPress={() => router.push("/create")} />
        </View>

        <View style={{ flexDirection: "row", alignItems: "baseline", justifyContent: "space-between", marginTop: 26 }}>
          <Text style={{ fontFamily: F.semibold, fontSize: 17, color: C.text }}>Dynamic codes</Text>
          {list.length ? (
            <Text onPress={() => router.navigate("/codes")} style={{ fontFamily: F.medium, fontSize: 14, color: C.accent, paddingVertical: 8 }}>See all</Text>
          ) : null}
        </View>

        {!user ? (
          <View style={{ marginTop: 10 }}><Empty
            title="Change a link after it's printed"
            body="Dynamic codes point at a short link you control. Sign in to see yours, or make your first one free."
            action={<Button kind="secondary" title="Sign in" onPress={() => router.push("/sign-in")} />}
          /></View>
        ) : list.length ? (
          <>
            <Text style={{ marginTop: 2, marginBottom: 8, fontFamily: F.body, fontSize: 13, color: C.muted }}>
              {list.length} {list.length === 1 ? "code" : "codes"} · {fmt(total)} scans in the last 30 days
            </Text>
            <Panel style={{ overflow: "hidden", borderRadius: 18 }}>
              {list.slice(0, 3).map((c, i, a) => <CodeRow key={c.id} code={c} compact last={i === a.length - 1} />)}
            </Panel>
          </>
        ) : codes.isLoading ? null : (
          <View style={{ marginTop: 10 }}><Empty
            title="No dynamic codes yet"
            body="Make a code whose link you can change any time, and see every scan. Your first one is free."
            action={<Button kind="secondary" title="Make a dynamic code" onPress={() => router.push({ pathname: "/create", params: { mode: "dynamic" } })} />}
          /></View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

function BigTile({ title, sub, icon, onPress, accent }: { title: string; sub: string; icon: string; onPress: () => void; accent?: boolean }) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" style={({ pressed }) => [st.big, accent && { borderColor: C.accentLine }, pressed && { opacity: 0.8 }]}>
      <View style={[st.bigIcon, { backgroundColor: accent ? C.accentSoft : C.overlay }]}>
        <Icon d={icon} size={24} color={accent ? C.accent : C.text} width={2} />
      </View>
      <View>
        <Text style={{ fontFamily: F.semibold, fontSize: 17, color: C.text }}>{title}</Text>
        <Text style={{ marginTop: 2, fontFamily: F.body, fontSize: 13, color: C.muted }}>{sub}</Text>
      </View>
    </Pressable>
  );
}

function Quick({ label, icon, onPress }: { label: string; icon: string; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" style={({ pressed }) => [st.quick, pressed && { opacity: 0.75 }]}>
      <Icon d={icon} size={22} />
      <Text style={{ fontFamily: F.medium, fontSize: 12, color: C.text }}>{label}</Text>
    </Pressable>
  );
}

const st = StyleSheet.create({
  avatar: { width: 44, height: 44, borderRadius: 999, backgroundColor: C.overlay, borderWidth: 1, borderColor: "rgba(255,255,255,0.12)", alignItems: "center", justifyContent: "center" },
  big: { flex: 1, height: 148, padding: 16, borderRadius: 20, backgroundColor: C.raised, borderWidth: 1, borderColor: C.line, justifyContent: "space-between" },
  bigIcon: { width: 44, height: 44, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  quick: { flex: 1, height: 80, borderRadius: 16, backgroundColor: C.raised, borderWidth: 1, borderColor: C.line, alignItems: "center", justifyContent: "center", gap: 8 },
});
