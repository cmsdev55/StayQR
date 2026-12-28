import { useQuery } from "@tanstack/react-query";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Icon, I } from "@/components/icon";
import { Button, Field, Loading, Panel, Switch } from "@/components/ui";
import { api, ApiError, type ScanReport } from "@/lib/api";
import { useCode, useUpdateCode } from "@/lib/queries";
import { C, F } from "@/theme";

const withScheme = (u: string) => (/^[a-z][a-z0-9+.-]*:/i.test(u.trim()) ? u.trim() : u.trim() ? `https://${u.trim()}` : "");
const short = (u: string) => u.replace(/^https?:\/\/(www\.)?/, "");

/** Live safety check of the new link as you type (debounced), the same check the scanner uses. */
function useLinkCheck(url: string) {
  const [debounced, setDebounced] = useState(url);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(url), 700);
    return () => clearTimeout(t);
  }, [url]);
  const valid = /^https?:\/\/[\w-]+(\.[\w-]+)+/i.test(debounced);
  return useQuery({ queryKey: ["scan", debounced], queryFn: () => api<ScanReport>("/v1/scan/check", { body: { url: debounced }, auth: false }), enabled: valid, retry: 0, staleTime: 10 * 60_000 });
}

export default function EditLink() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const code = useCode(id);
  const update = useUpdateCode(id);
  const c = code.data;
  const [dest, setDest] = useState(c?.destination ?? "");
  const [smart, setSmart] = useState(!!(c?.iosUrl || c?.androidUrl));
  const [ios, setIos] = useState(c?.iosUrl ?? "");
  const [android, setAndroid] = useState(c?.androidUrl ?? "");
  const [error, setError] = useState<string | null>(null);
  const check = useLinkCheck(withScheme(dest));

  if (!c) return <Loading />;
  const changed = withScheme(dest) !== c.destination || (smart ? ios !== (c.iosUrl ?? "") || android !== (c.androidUrl ?? "") : !!(c.iosUrl || c.androidUrl));

  const save = async () => {
    setError(null);
    try {
      await update.mutateAsync({ destination: withScheme(dest), iosUrl: smart && ios.trim() ? withScheme(ios) : null, androidUrl: smart && android.trim() ? withScheme(android) : null });
      router.back();
    } catch (e) {
      setError((e as ApiError).message);
    }
  };

  const r = check.data;
  const status = r?.hops.at(-1)?.status ?? null;
  // only "not found": many healthy sites refuse the HEAD request we check with (403, 405)
  const broken = status === 404 || status === 410;
  const ok = r && !broken && (r.verdict === "safe" || r.verdict === "unknown");
  return (
    <SafeAreaView edges={["top", "bottom"]} style={{ flex: 1, backgroundColor: C.bg }}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <View style={{ paddingHorizontal: 20, paddingTop: 8, flexDirection: "row", alignItems: "center", justifyContent: "space-between", minHeight: 48 }}>
          <Pressable onPress={() => router.back()} hitSlop={10} accessibilityRole="button">
            <Text style={{ fontFamily: F.medium, fontSize: 15, color: C.soft, paddingVertical: 12, paddingRight: 4 }}>Cancel</Text>
          </Pressable>
          <Text style={{ fontFamily: F.display, fontSize: 20, letterSpacing: -0.14, color: C.text }}>Change link</Text>
          <View style={{ width: 52 }} />
        </View>
        <ScrollView contentContainerStyle={{ padding: 20, paddingTop: 16 }} keyboardShouldPersistTaps="handled">
          <View style={{ padding: 14, borderRadius: 16, backgroundColor: "rgba(182,255,59,0.08)", borderWidth: 1, borderColor: "rgba(182,255,59,0.25)", flexDirection: "row", gap: 12 }}>
            <Icon d={I.shieldOk} size={20} color={C.accent} width={2} />
            <Text style={{ flex: 1, fontFamily: F.body, fontSize: 14, lineHeight: 21, color: "#E6E9EE" }}>Your printed code stays the same. Anyone who scans it goes to the new link right away.</Text>
          </View>

          <View style={{ marginTop: 20 }}>
            <Field label="Where should it go?" value={dest} onChangeText={setDest} keyboardType="url" autoCapitalize="none" autoCorrect={false} placeholder="yourwebsite.com/page" style={{ borderWidth: 1.5, borderColor: C.text }} />
          </View>
          <View style={{ marginTop: 8, flexDirection: "row", alignItems: "center", gap: 6, minHeight: 20 }}>
            {check.isFetching ? (
              <Text style={{ fontFamily: F.body, fontSize: 13, color: C.subtle }}>Checking the link…</Text>
            ) : r ? (
              <>
                <Icon d={ok ? I.check : I.warn} size={16} color={ok ? C.accent : r.verdict === "danger" ? C.dangerText : C.warning} width={2.2} />
                <Text style={{ flex: 1, fontFamily: F.body, fontSize: 13, color: ok ? C.soft : r.verdict === "danger" ? C.dangerText : C.warning }}>
                  {ok ? "Link works and passed the safety check" : broken && r.verdict !== "danger" ? `That page answers with an error (${status}). Check the address.` : r.warnings[0] ?? "This link was flagged as unsafe."}
                </Text>
              </>
            ) : null}
          </View>
          {withScheme(dest) !== c.destination ? <Text style={{ marginTop: 6, fontFamily: F.body, fontSize: 13, color: C.subtle }}>Was: {short(c.destination)}</Text> : null}

          <Panel style={{ marginTop: 22, padding: 14, borderRadius: 16 }}>
            <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
              <View style={{ flex: 1 }}>
                <Text style={{ fontFamily: F.semibold, fontSize: 15, color: C.text }}>Different link for iPhone and Android</Text>
                <Text style={{ marginTop: 2, fontFamily: F.body, fontSize: 13, color: C.subtle }}>Send people to the right app store</Text>
              </View>
              <Switch label="Different link for iPhone and Android" value={smart} onChange={setSmart} />
            </View>
            {smart ? (
              <View style={{ marginTop: 14, gap: 12 }}>
                <Field label="iPhone" value={ios} onChangeText={setIos} keyboardType="url" autoCapitalize="none" autoCorrect={false} placeholder="https://apps.apple.com/app/…" style={{ backgroundColor: C.bg, height: 48, fontSize: 15 }} />
                <Field label="Android" value={android} onChangeText={setAndroid} keyboardType="url" autoCapitalize="none" autoCorrect={false} placeholder="https://play.google.com/store/apps/…" style={{ backgroundColor: C.bg, height: 48, fontSize: 15 }} />
                <Text style={{ fontFamily: F.body, fontSize: 12, color: C.subtle }}>Everyone else gets the main link above.</Text>
              </View>
            ) : null}
          </Panel>
          {error ? <Text style={{ marginTop: 14, fontFamily: F.body, fontSize: 14, color: C.dangerText }}>{error}</Text> : null}
        </ScrollView>
        <View style={{ paddingHorizontal: 20, paddingVertical: 8 }}>
          <Button title="Save changes" onPress={save} loading={update.isPending} disabled={!changed || !dest.trim() || r?.verdict === "danger"} />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
