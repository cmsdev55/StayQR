import { useQuery } from "@tanstack/react-query";
import * as Clipboard from "expo-clipboard";
import * as Haptics from "expo-haptics";
import { router, useLocalSearchParams } from "expo-router";
import * as WebBrowser from "expo-web-browser";
import { useEffect, useMemo, useState } from "react";
import { ActivityIndicator, Alert, Linking, Pressable, ScrollView, Share, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Icon, I } from "@/components/icon";
import { Button, Label } from "@/components/ui";
import { api, type ScanReport } from "@/lib/api";
import { hostOf } from "@/lib/format";
import { updateHistory } from "@/lib/history";
import { describeScan } from "@/lib/scanned";
import { SITE_URL } from "@/lib/site";
import { C, F } from "@/theme";

const TONE = {
  safe: { fg: C.accent, bg: "rgba(182,255,59,0.14)", icon: I.shieldOk, title: "Looks safe" },
  unknown: { fg: C.soft, bg: "rgba(201,208,219,0.12)", icon: I.shield, title: "No problems found" },
  caution: { fg: C.warning, bg: "rgba(255,181,71,0.14)", icon: I.shieldAlert, title: "Check before you open" },
  danger: { fg: C.dangerText, bg: "rgba(255,107,107,0.16)", icon: I.warn, title: "Don't open this link" },
} as const;

export default function ScanResult() {
  const { data = "" } = useLocalSearchParams<{ data: string }>();
  const insets = useSafeAreaInsets();
  const parsed = useMemo(() => describeScan(data), [data]);
  const check = useQuery({
    queryKey: ["scan", parsed.url],
    queryFn: () => api<ScanReport>("/v1/scan/check", { body: { url: parsed.url }, auth: false }),
    enabled: !!parsed.url,
    staleTime: 10 * 60_000,
    retry: 0,
  });
  const r = check.data;

  useEffect(() => {
    if (!r) return;
    updateHistory(data, { host: r.host, verdict: r.verdict }).catch(() => {});
    if (r.verdict === "danger") Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error).catch(() => {});
  }, [r, data]);

  const close = () => router.back();
  const again = () => router.back(); // the scanner is right underneath
  const danger = r?.verdict === "danger";
  const tone = r ? TONE[r.verdict] : null;

  // Open (and copy / share) the link that is in the code, not the final address the check found: the
  // route is shown above, and going through it keeps the code owner's scan count and any iPhone /
  // Android split (decided at the short link) working.
  const openLink = async (url: string) => {
    await WebBrowser.openBrowserAsync(url, { controlsColor: C.accent, toolbarColor: C.raised }).catch(() => Linking.openURL(url));
  };
  const copy = async (v: string) => {
    await Clipboard.setStringAsync(v);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
  };

  return (
    <View style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.55)" }}>
      <Pressable style={{ height: 160 }} onPress={close} accessibilityLabel="Back to the scanner" />
      <View style={[st.sheet, danger && { borderTopColor: C.danger, borderTopWidth: 2 }, { paddingBottom: insets.bottom + 16 }]}>
        <View style={st.grab} />
        <ScrollView contentContainerStyle={{ paddingBottom: 12 }} showsVerticalScrollIndicator={false}>
          {parsed.url ? (
            <View style={{ flexDirection: "row", alignItems: "center", gap: 10, marginTop: 18 }} accessibilityLiveRegion="polite">
              <View style={[st.badge, { backgroundColor: tone?.bg ?? C.overlay }]}>
                {tone ? <Icon d={tone.icon} size={22} color={tone.fg} width={2} /> : <ActivityIndicator color={C.muted} />}
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontFamily: F.semibold, fontSize: 16, color: tone?.fg ?? C.text }}>
                  {tone?.title ?? (check.isError ? "Couldn't check this link" : "Checking where it goes…")}
                </Text>
                <Text style={{ fontFamily: F.body, fontSize: 12, color: C.subtle }}>
                  {danger ? "We stopped it before it loaded" : r ? "Checked just now" : check.isError ? (check.error as Error).message : "Following every redirect"}
                </Text>
              </View>
            </View>
          ) : null}

          <Label style={{ marginTop: 22 }}>{parsed.url ? (danger ? "This code tries to open" : "This code opens") : parsed.label}</Label>
          <Text selectable style={{ marginTop: 6, fontFamily: F.display, fontSize: 30, letterSpacing: -0.32, lineHeight: 34, color: C.text }}>
            {r ? r.host : parsed.title}
          </Text>
          {parsed.url ? <Text selectable style={{ marginTop: 4, fontFamily: F.mono, fontSize: 13, color: C.muted }}>{r?.finalUrl ?? parsed.url}</Text> : null}

          {r && r.hops.length > 1 ? (
            <View style={[st.box, { marginTop: 18, gap: 10 }]}>
              <Text style={{ fontFamily: F.body, fontSize: 13, color: C.muted }}>The full route, with nothing hidden</Text>
              <View style={{ flexDirection: "row", flexWrap: "wrap", alignItems: "center", gap: 8 }}>
                {r.hops.map((h, i) => (
                  <View key={i} style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                    {i > 0 ? <Icon d={I.arrow} size={16} color={C.subtle} width={2} /> : null}
                    <Text style={{ paddingVertical: 6, paddingHorizontal: 8, borderRadius: 8, overflow: "hidden", backgroundColor: C.bg, fontFamily: F.mono, fontSize: 12, color: i === r.hops.length - 1 ? C.text : C.soft }}>
                      {hostOf(h.url)}{new URL(h.url).pathname.length > 1 && i < r.hops.length - 1 ? new URL(h.url).pathname.slice(0, 14) : ""}
                    </Text>
                  </View>
                ))}
              </View>
            </View>
          ) : null}

          {danger && r ? (
            <View style={[st.box, { marginTop: 18, backgroundColor: "rgba(255,107,107,0.08)", borderColor: "rgba(255,107,107,0.3)", flexDirection: "row", gap: 10 }]}>
              <Icon d={I.shieldAlert} size={20} color={C.dangerText} width={2} />
              <Text style={{ flex: 1, fontFamily: F.body, fontSize: 14, lineHeight: 21, color: "#E6E9EE" }}>
                {r.threats.length ? <>Google Safe Browsing lists this site as <Text style={{ color: C.dangerText, fontFamily: F.semibold }}>{r.threats.join(", ").toLowerCase()}</Text>. It may try to take your card details or password.</> : r.warnings[0]}
              </Text>
            </View>
          ) : null}

          {r ? (
            <View style={{ marginTop: 16, gap: 12 }}>
              {r.warnings.filter((w, i) => !(danger && !r.threats.length && i === 0)).map((w) => <Check key={w} ok={false} text={w} />)}
              {r.safeBrowsing === "clean" ? <Check ok text="No threats in Google Safe Browsing" /> : null}
              {r.https ? <Check ok text="Secure connection (HTTPS)" /> : null}
              {r.endureqr && !r.endureqr.disabled ? <Check ok text="An EndureQR code: we know where it leads" /> : null}
            </View>
          ) : null}

          {danger ? (
            <View style={[st.box, { marginTop: 14 }]}>
              <Text style={{ fontFamily: F.semibold, fontSize: 14, color: C.text }}>Tip</Text>
              <Text style={{ marginTop: 4, fontFamily: F.body, fontSize: 14, lineHeight: 21, color: C.muted }}>
                Fake stickers often cover real codes on parking meters and posters. Pay in the official app or at the machine.
              </Text>
            </View>
          ) : null}

          {parsed.fields.length ? (
            <View style={[st.box, { marginTop: 18, padding: 0 }]}>
              {parsed.fields.map((f, i) => <FieldRow key={f.label} {...f} last={i === parsed.fields.length - 1} onCopy={() => copy(f.value)} />)}
            </View>
          ) : null}
          {parsed.kind === "text" ? <Text selectable style={{ marginTop: 14, fontFamily: F.body, fontSize: 15, lineHeight: 22, color: C.soft }}>{data}</Text> : null}
          {parsed.kind === "wifi" ? <Text style={{ marginTop: 12, fontFamily: F.body, fontSize: 13, lineHeight: 19, color: C.subtle }}>Copy the password, then pick this network in Settings › Wi-Fi.</Text> : null}
        </ScrollView>

        <View style={{ gap: 10, paddingTop: 8 }}>
          {parsed.url ? (
            danger ? (
              <>
                <Button kind="light" title="Go back to safety" onPress={() => router.dismissTo("/home")} />
                <Button kind="secondary" title="Report this code" onPress={() => WebBrowser.openBrowserAsync(`${SITE_URL}/contact`)} />
                <Pressable onPress={() => Alert.alert("Open anyway?", "This site is listed as dangerous. Only open it if you are sure.", [{ text: "Cancel", style: "cancel" }, { text: "Open", style: "destructive", onPress: () => openLink(parsed.url!) }])} style={{ height: 44, alignItems: "center", justifyContent: "center" }}>
                  <Text style={{ fontFamily: F.medium, fontSize: 14, color: C.dangerText, textDecorationLine: "underline" }}>Open anyway</Text>
                </Pressable>
              </>
            ) : (
              <>
                <Button title="Open link" icon={I.external} style={{ flexDirection: "row-reverse" }} disabled={check.isLoading} onPress={() => openLink(parsed.url!)} />
                <Actions onCopy={() => copy(parsed.url!)} onShare={() => Share.share({ message: parsed.url! })} onAgain={again} />
              </>
            )
          ) : (
            <>
              {parsed.action ? <Button title={parsed.action.label} onPress={() => Linking.openURL(parsed.action!.href).catch(() => Alert.alert("No app can open this"))} /> : null}
              <Actions onCopy={() => copy(parsed.kind === "wifi" ? (parsed.fields.find((f) => f.secret)?.value ?? parsed.title) : data)} onShare={() => Share.share({ message: data })} onAgain={again} />
            </>
          )}
        </View>
      </View>
    </View>
  );
}

function Check({ ok, text }: { ok: boolean; text: string }) {
  return (
    <View style={{ flexDirection: "row", alignItems: "flex-start", gap: 10 }}>
      <Icon d={ok ? I.check : I.warn} size={18} color={ok ? C.accent : C.warning} width={2.2} />
      <Text style={{ flex: 1, fontFamily: F.body, fontSize: 14, lineHeight: 20, color: C.soft }}>{text}</Text>
    </View>
  );
}

function FieldRow({ label, value, secret, last, onCopy }: { label: string; value: string; secret?: boolean; last: boolean; onCopy: () => void }) {
  const [show, setShow] = useState(!secret);
  return (
    <View style={{ flexDirection: "row", alignItems: "center", paddingHorizontal: 14, paddingVertical: 12, gap: 10, borderBottomWidth: last ? 0 : 1, borderBottomColor: C.hairline }}>
      <View style={{ flex: 1 }}>
        <Text style={{ fontFamily: F.body, fontSize: 12, color: C.subtle }}>{label}</Text>
        <Text selectable style={{ marginTop: 2, fontFamily: F.medium, fontSize: 15, color: C.text }} onPress={secret ? () => setShow((x) => !x) : undefined}>
          {show ? value : "•".repeat(Math.min(12, value.length))}
        </Text>
      </View>
      <Pressable onPress={onCopy} accessibilityRole="button" accessibilityLabel={`Copy ${label}`} hitSlop={8}>
        <Icon d={I.copy} size={18} color={C.muted} />
      </Pressable>
    </View>
  );
}

function Actions({ onCopy, onShare, onAgain }: { onCopy: () => void; onShare: () => void; onAgain: () => void }) {
  return (
    <View style={{ flexDirection: "row", gap: 10 }}>
      <Button kind="secondary" title="Copy" style={{ flex: 1 }} onPress={onCopy} />
      <Button kind="secondary" title="Share" style={{ flex: 1 }} onPress={onShare} />
      <Button kind="secondary" title="Scan again" style={{ flex: 1, paddingHorizontal: 4 }} onPress={onAgain} />
    </View>
  );
}

const st = StyleSheet.create({
  sheet: { flex: 1, paddingTop: 10, paddingHorizontal: 20, borderTopLeftRadius: 28, borderTopRightRadius: 28, backgroundColor: C.raised, borderTopWidth: 1, borderTopColor: "rgba(255,255,255,0.1)" },
  grab: { alignSelf: "center", width: 40, height: 5, borderRadius: 999, backgroundColor: "rgba(255,255,255,0.2)" },
  badge: { width: 40, height: 40, borderRadius: 999, alignItems: "center", justifyContent: "center" },
  box: { padding: 14, borderRadius: 16, backgroundColor: C.overlay, borderWidth: 1, borderColor: C.line },
});
