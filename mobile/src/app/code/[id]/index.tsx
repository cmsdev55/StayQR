import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, Alert, RefreshControl, ScrollView, Share, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { statusOf } from "@/components/code-row";
import { I } from "@/components/icon";
import { QrTile } from "@/components/qr-view";
import { Button, Header, Loading, Mono, Panel, RoundButton, Row, Switch } from "@/components/ui";
import type { Analytics } from "@/lib/api";
import { fileStem, setDraft } from "@/lib/draft";
import { fmt, hostOf } from "@/lib/format";
import { usePull } from "@/lib/pull";
import { useAnalytics, useCode, useDeleteCode, useUpdateCode } from "@/lib/queries";
import { C, F } from "@/theme";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const hour = (h: number) => (h === 0 ? "midnight" : h === 12 ? "noon" : h < 12 ? `${h} am` : `${h - 12} pm`);

/** "Busiest: Friday and Saturday, 12 to 2 pm" from the day × hour heatmap. */
function busiest(a: Analytics): string | null {
  if (!a.total || !a.heatmap?.length) return null;
  const days = a.heatmap.map((row, d) => ({ d, v: row.reduce((x, y) => x + y, 0) })).sort((x, y) => y.v - x.v);
  const hours = Array.from({ length: 24 }, (_, h) => ({ h, v: a.heatmap.reduce((x, row) => x + (row[h] ?? 0), 0) })).sort((x, y) => y.v - x.v);
  const top = days.filter((x, i) => i === 0 || (i === 1 && x.v >= days[0].v * 0.8)).map((x) => DAYS[x.d]);
  const h = hours[0].h;
  return `Busiest: ${top.join(" and ")}, ${hour(h)} to ${hour((h + 2) % 24)}`;
}

export default function CodeDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const code = useCode(id);
  const [range, setRange] = useState<7 | 30 | 90>(30);
  const stats = useAnalytics(range, id);
  const pull = usePull(() => Promise.all([code.refetch(), stats.refetch()]));
  const update = useUpdateCode(id);
  const del = useDeleteCode();

  const c = code.data;
  if (!c) return code.isLoading ? <Loading /> : (
    <SafeAreaView style={{ flex: 1, backgroundColor: C.bg, padding: 20 }}>
      <Header />
      <Text style={{ marginTop: 20, fontFamily: F.body, color: C.muted }}>{(code.error as Error)?.message ?? "That code doesn't exist any more."}</Text>
    </SafeAreaView>
  );

  const st = statusOf(c);
  const a = stats.data;
  const delta = a && a.previousTotal ? Math.round(((a.total - a.previousTotal) / a.previousTotal) * 100) : null;
  // 90 days reads better as 13 weekly bars
  const bars = !a ? [] : range === 90 ? Array.from({ length: Math.ceil(a.series.length / 7) }, (_, i) => a.series.slice(i * 7, i * 7 + 7).reduce((x, p) => x + p.current, 0)) : a.series.map((p) => p.current);
  const max = Math.max(1, ...bars);
  const devTotal = a?.devices.reduce((x, d) => x + d.value, 0) ?? 0;
  // "Other" lumps every small city together, so scale the bars to the real cities
  const cityMax = Math.max(1, ...(a?.cities.filter((x) => x.label !== "Other").map((x) => x.value) ?? [1]));
  const isCard = c.kind === "card";

  const togglePause = (paused: boolean) =>
    update.mutate({ paused }, { onError: (e) => Alert.alert(paused ? "Couldn't pause" : "Couldn't resume", (e as Error).message) });

  const download = () => {
    setDraft({ data: c.qrValue, design: c.design, name: fileStem(c.name || c.slug), dynamic: true, codeId: c.id, shortUrl: c.shortUrl });
    router.push("/create/export");
  };

  const remove = () =>
    Alert.alert(
      isCard ? "Delete this card?" : "Delete this code?",
      isCard ? "The card page goes offline and printed codes stop working." : "Printed copies will stop working and its scan history is deleted. This can't be undone.",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Delete", style: "destructive", onPress: () => del.mutate(c.id, { onSuccess: () => router.back(), onError: (e) => Alert.alert("Couldn't delete", (e as Error).message) }) },
      ],
    );

  return (
    <SafeAreaView edges={["top"]} style={{ flex: 1, backgroundColor: C.bg }}>
      <View style={{ paddingHorizontal: 20, paddingTop: 8 }}>
        <Header title={c.name || c.shortUrl} right={<RoundButton icon={I.dots} label="More options" onPress={() => Alert.alert(c.name, c.shortUrl, [{ text: "Copy short link", onPress: () => Share.share({ message: c.qrValue }) }, { text: "Delete", style: "destructive", onPress: remove }, { text: "Cancel", style: "cancel" }])} />} />
      </View>
      <ScrollView contentContainerStyle={{ padding: 20, paddingTop: 14, gap: 14, paddingBottom: 40 }} refreshControl={<RefreshControl tintColor={C.muted} {...pull} />}>
        <Panel style={{ padding: 14, flexDirection: "row", gap: 14, alignItems: "center" }}>
          <QrTile value={c.qrValue} design={c.design} size={92} />
          <View style={{ flex: 1, minWidth: 0 }}>
            <View style={{ alignSelf: "flex-start", flexDirection: "row", alignItems: "center", gap: 6, paddingVertical: 4, paddingHorizontal: 10, borderRadius: 999, backgroundColor: c.paused ? "rgba(255,181,71,0.12)" : "rgba(182,255,59,0.12)" }}>
              <View style={{ width: 6, height: 6, borderRadius: 999, backgroundColor: st.color }} />
              <Text style={{ fontFamily: F.semibold, fontSize: 12, color: st.color }}>{st.text}</Text>
            </View>
            <Mono selectable style={{ marginTop: 8, color: C.text }}>{c.shortUrl}</Mono>
            <Text numberOfLines={1} style={{ marginTop: 4, fontFamily: F.body, fontSize: 13, color: C.muted }}>
              {isCard ? "Opens your card page" : `Opens ${hostOf(c.destination)}${(() => { try { const p = new URL(c.destination).pathname; return p.length > 1 ? p : ""; } catch { return ""; } })()}`}
            </Text>
          </View>
        </Panel>

        <View style={{ flexDirection: "row", gap: 8 }}>
          <Button small title={isCard ? "Edit card" : "Change link"} icon={I.edit} style={{ flex: 1.6 }} onPress={() => (isCard ? router.push({ pathname: "/card-edit", params: { id: c.id } }) : router.push({ pathname: "/code/[id]/edit", params: { id: c.id } }))} />
          <Button small kind="secondary" title="Download" style={{ flex: 1, paddingHorizontal: 6 }} onPress={download} />
          <Button small kind="secondary" title="Share" style={{ flex: 1, paddingHorizontal: 6 }} onPress={() => Share.share({ message: c.pageUrl ?? c.qrValue, url: c.pageUrl ?? c.qrValue })} />
        </View>

        <Panel style={{ paddingVertical: 16, paddingHorizontal: 14 }}>
          <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
            <Text style={{ fontFamily: F.semibold, fontSize: 16, color: C.text }}>Scans</Text>
            <View style={{ flexDirection: "row", gap: 4, padding: 3, borderRadius: 999, backgroundColor: C.overlay }}>
              {([7, 30, 90] as const).map((r) => (
                <Text key={r} onPress={() => setRange(r)} accessibilityRole="button" accessibilityState={{ selected: r === range }}
                  style={{ height: 34, minWidth: 48, paddingHorizontal: 10, borderRadius: 999, overflow: "hidden", textAlign: "center", lineHeight: 34, fontFamily: F.semibold, fontSize: 13, backgroundColor: r === range ? C.text : "transparent", color: r === range ? C.ink : C.soft }}>
                  {r}d
                </Text>
              ))}
            </View>
          </View>
          {a ? (
            <>
              <View style={{ flexDirection: "row", alignItems: "baseline", gap: 10, marginTop: 12 }}>
                <Text style={{ fontFamily: F.display, fontSize: 40, letterSpacing: -0.42, color: C.text }}>{fmt(a.total)}</Text>
                {delta !== null ? <Text style={{ fontFamily: F.semibold, fontSize: 13, color: delta >= 0 ? C.accent : C.warning }}>{delta >= 0 ? "+" : ""}{delta}%</Text> : null}
                {delta !== null ? <Text style={{ fontFamily: F.body, fontSize: 13, color: C.subtle }}>vs previous</Text> : null}
              </View>
              <View accessible accessibilityLabel={`Scans per ${range === 90 ? "week" : "day"}, ${fmt(a.total)} in total`} style={{ marginTop: 14, height: 110, flexDirection: "row", alignItems: "flex-end", gap: 3, borderBottomWidth: 1, borderBottomColor: "rgba(255,255,255,0.1)" }}>
                {bars.map((v, i) => (
                  <View key={i} style={{ flex: 1, height: Math.max(v ? 6 : 2, (v / max) * 104), borderTopLeftRadius: 3, borderTopRightRadius: 3, backgroundColor: i === bars.length - 1 ? C.accent : "#5B6272" }} />
                ))}
              </View>
              <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 6 }}>
                <Mono style={{ fontSize: 11, color: C.subtle }}>{range === 90 ? "13 weeks ago" : `${range} days ago`}</Mono>
                <Mono style={{ fontSize: 11, color: C.subtle }}>Today</Mono>
              </View>
              {busiest(a) ? <Text style={{ marginTop: 12, fontFamily: F.body, fontSize: 13, color: C.muted }}>{busiest(a)}</Text> : null}
              {a.until ? <Text style={{ marginTop: 8, fontFamily: F.body, fontSize: 13, color: C.warning }}>Your plan ended, so numbers stop on {a.until.slice(0, 10)}.</Text> : null}
            </>
          ) : stats.isLoading ? (
            <ActivityIndicator style={{ marginVertical: 40 }} color={C.muted} />
          ) : (
            <Text style={{ marginTop: 12, fontFamily: F.body, fontSize: 13, color: C.muted }}>{(stats.error as Error)?.message ?? "No stats yet."}</Text>
          )}
        </Panel>

        {a && devTotal > 0 ? (
          <Panel style={{ paddingVertical: 16, paddingHorizontal: 14 }}>
            <Text style={{ fontFamily: F.semibold, fontSize: 16, color: C.text }}>Devices</Text>
            <View style={{ marginTop: 12, height: 12, borderRadius: 999, overflow: "hidden", flexDirection: "row", gap: 2 }}>
              {a.devices.map((d, i) => <View key={d.label} style={{ flex: Number(d.value), backgroundColor: [C.text, C.subtle, C.track, "#262B34"][i] ?? C.track }} />)}
            </View>
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 16, marginTop: 10 }}>
              {a.devices.map((d, i) => (
                <View key={d.label} style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
                  <View style={{ width: 8, height: 8, borderRadius: 2, backgroundColor: [C.text, C.subtle, C.track, "#262B34"][i] ?? C.track }} />
                  <Text style={{ fontFamily: F.body, fontSize: 13, color: C.soft }}>{d.label} {Math.round((d.value / devTotal) * 100)}%</Text>
                </View>
              ))}
            </View>
          </Panel>
        ) : null}

        {a && a.cities.length ? (
          <Panel style={{ paddingVertical: 16, paddingHorizontal: 14 }}>
            <Text style={{ marginBottom: 6, fontFamily: F.semibold, fontSize: 16, color: C.text }}>Top cities</Text>
            {a.cities.slice(0, 5).map((x) => (
              <View key={x.label + (x.sub ?? "")} style={{ paddingVertical: 8, gap: 6 }}>
                <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
                  <Text style={{ fontFamily: F.body, fontSize: 14, color: C.text }}>{x.label}{x.sub ? <Text style={{ color: C.subtle }}>  {x.sub}</Text> : null}</Text>
                  <Text style={{ fontFamily: F.semibold, fontSize: 14, color: C.text }}>{fmt(x.value)}</Text>
                </View>
                <View style={{ height: 6, borderRadius: 999, backgroundColor: C.overlay }}>
                  <View style={{ width: `${Math.min(100, (x.value / cityMax) * 100)}%`, height: 6, borderRadius: 999, backgroundColor: C.soft }} />
                </View>
              </View>
            ))}
          </Panel>
        ) : null}

        <Panel style={{ overflow: "hidden" }}>
          <Row label="Pause this code" sub={c.pauseMessage ? `Shows: “${c.pauseMessage}”` : "Shows a short message instead"} right={<Switch label="Pause this code" value={c.paused} onChange={togglePause} color={C.warning} />} />
          {!isCard ? <Row label="iPhone and Android links" value={c.iosUrl || c.androidUrl ? "On" : "Off"} onPress={() => router.push({ pathname: "/code/[id]/edit", params: { id: c.id } })} /> : null}
          <Row label="Folder" value={c.folderName ?? "None"} last sub="Folders are managed on endureqr.com" />
        </Panel>

        <Button kind="ghost" title={isCard ? "Delete card" : "Delete code"} onPress={remove} style={{ height: 48 }} />
        <Text style={{ textAlign: "center", fontFamily: F.body, fontSize: 12, color: C.subtle }}>Created {c.created} · updated {c.updated}</Text>
      </ScrollView>
    </SafeAreaView>
  );
}
