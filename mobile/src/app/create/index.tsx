import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, Text, TextInput, useWindowDimensions, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Icon, I } from "@/components/icon";
import { Header, Label, RoundButton, Segmented } from "@/components/ui";
import { DYNAMIC_OK, getType, GROUPS, typeName } from "@/lib/types-ui";
import { C, F } from "@/theme";

type Mode = "static" | "dynamic";

export default function CreateType() {
  const params = useLocalSearchParams<{ mode?: Mode }>();
  const [mode, setMode] = useState<Mode>(params.mode === "dynamic" ? "dynamic" : "static");
  const [searching, setSearching] = useState(false);
  const [q, setQ] = useState("");
  const dyn = mode === "dynamic";
  const needle = q.trim().toLowerCase();
  const tile = Math.floor((useWindowDimensions().width - 40 - 8 * 3) / 4);

  const pick = (slug: string) => {
    // a dynamic contact is a digital business card
    if (dyn && slug === "vcard") return router.push("/card-edit");
    router.push({ pathname: "/create/[type]", params: { type: slug, mode } });
  };

  return (
    <SafeAreaView edges={["top"]} style={{ flex: 1, backgroundColor: C.bg }}>
      <View style={{ paddingHorizontal: 20, paddingTop: 8 }}>
        <Header close title="Create a code" right={<RoundButton icon={searching ? I.close : I.search} label={searching ? "Stop searching" : "Search types"} onPress={() => { setSearching((x) => !x); setQ(""); }} />} />
        {searching ? (
          <TextInput autoFocus value={q} onChangeText={setQ} placeholder="Search 19 types" placeholderTextColor={C.subtle} keyboardAppearance="dark" style={{ marginTop: 12, height: 46, paddingHorizontal: 14, borderRadius: 12, backgroundColor: C.raised, borderWidth: 1, borderColor: "rgba(255,255,255,0.1)", color: C.text, fontFamily: F.body, fontSize: 16 }} />
        ) : null}
        <Segmented
          style={{ marginTop: 14 }}
          value={mode}
          onChange={setMode}
          options={[{ value: "static", label: "Static · free" }, { value: "dynamic", label: "Dynamic · editable" }]}
        />
        <Text style={{ marginTop: 8, marginHorizontal: 2, minHeight: 36, fontFamily: F.body, fontSize: 13, lineHeight: 18, color: C.muted }}>
          {dyn
            ? "Change where it goes after printing, and see every scan. Your first one is free."
            : "Works forever, unlimited, no account and no watermark. The content is fixed once printed."}
        </Text>
      </View>
      <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 32 }} keyboardShouldPersistTaps="handled">
        {GROUPS.map((g) => {
          const items = g.slugs.map(getType).filter((t) => t && (!needle || `${t.name} ${typeName(t)} ${t.slug}`.toLowerCase().includes(needle)));
          if (!items.length) return null;
          return (
            <View key={g.label}>
              <Label style={{ marginTop: 12, marginBottom: 8 }}>{g.label}</Label>
              <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
                {items.map((t) => {
                  const ok = !dyn || DYNAMIC_OK.has(t!.slug) || t!.slug === "vcard";
                  return (
                    <Pressable
                      key={t!.slug}
                      disabled={!ok}
                      onPress={() => pick(t!.slug)}
                      accessibilityRole="button"
                      accessibilityLabel={`${t!.name}${ok ? "" : ", static only"}`}
                      style={({ pressed }) => [{ width: tile, height: 68, borderRadius: 14, backgroundColor: C.raised, borderWidth: 1, borderColor: C.line, alignItems: "center", justifyContent: "center", gap: 6, opacity: ok ? 1 : 0.35 }, pressed && { opacity: 0.7 }]}>
                      <Icon d={t!.icon} size={22} />
                      <Text numberOfLines={1} style={{ fontFamily: F.medium, fontSize: 12, color: C.text }}>{typeName(t!)}</Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>
          );
        })}
        {dyn ? <Text style={{ marginTop: 14, fontFamily: F.body, fontSize: 12, lineHeight: 18, color: C.subtle }}>Faded types put their content in the code itself (like a Wi-Fi password), so they can only be static.</Text> : null}
      </ScrollView>
    </SafeAreaView>
  );
}
