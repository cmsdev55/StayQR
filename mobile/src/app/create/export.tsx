import * as Clipboard from "expo-clipboard";
import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import { useMemo, useState } from "react";
import { Alert, Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Icon, I } from "@/components/icon";
import { ArtworkView } from "@/components/qr-view";
import { useRaster } from "@/components/raster";
import { Button, Mono, RoundButton, Segmented } from "@/components/ui";
import { useAuth } from "@/lib/auth";
import { useDraft } from "@/lib/draft";
import { makeFile, printArt, saveToPhotos, shareFile, type Format } from "@/lib/export";
import { artwork } from "@/lib/qr-art";
import { C, F } from "@/theme";

const NOTES: Record<Format, string> = {
  PNG: "Best for phones, social posts and most printing.",
  SVG: "Scales to any size. The best file to send a print shop.",
  PDF: "Ready to print on A4 or Letter, centred with margins.",
  JPEG: "Smallest file, for email and chat apps.",
};
const SIZES = [
  { px: 1024, hint: "Screens" },
  { px: 2048, hint: "Flyers" },
  { px: 4096, hint: "Posters" },
];

export default function Export() {
  const { user } = useAuth();
  const draft = useDraft();
  const [format, setFormat] = useState<Format>("PNG");
  const [px, setPx] = useState(2048);
  const [busy, setBusy] = useState<string | null>(null);
  const art = useMemo(() => artwork(draft.data, draft.design), [draft.data, draft.design]);
  const solid = useMemo(() => artwork(draft.data, draft.design, true), [draft.data, draft.design]);
  const { raster, host } = useRaster();
  const r = () => raster;
  const a = () => (format === "JPEG" || format === "PDF" ? solid : art);

  const run = async (what: string, fn: () => Promise<void>) => {
    setBusy(what);
    try {
      await fn();
    } catch (e) {
      const msg = (e as Error).message;
      if (!/cancel/i.test(msg)) Alert.alert("Something went wrong", msg);
    } finally {
      setBusy(null);
    }
  };

  const save = () =>
    run("save", async () => {
      if (format === "SVG" || format === "PDF") {
        // Photos only takes pictures: send vector files to the share sheet (Save to Files)
        await shareFile(await makeFile(format, r(), a(), px, draft.name), format);
        return;
      }
      await saveToPhotos(r(), a(), px, draft.name, format);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
      Alert.alert("Saved to Photos", `${px} × ${Math.round((px * art.height) / art.width)} px, ready to print.`);
    });

  const share = () => run("share", async () => shareFile(await makeFile(format, r(), a(), px, draft.name), format));
  const print = () => run("print", () => printArt(solid));
  const copy = () =>
    run("copy", async () => {
      const b64 = await raster(art, 1024);
      if (b64) await Clipboard.setImageAsync(b64);
      else await Clipboard.setStringAsync(draft.data);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    });

  return (
    <SafeAreaView edges={["top", "bottom"]} style={{ flex: 1, backgroundColor: C.bg }}>
      <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 8, paddingBottom: 24, flexGrow: 1 }}>
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
          <RoundButton icon={I.back} label="Back to editing" onPress={() => (draft.dynamic && draft.codeId ? router.dismissTo("/codes") : router.back())} />
          <Pressable onPress={() => router.dismissAll()} hitSlop={10} accessibilityRole="button">
            <Text style={{ fontFamily: F.medium, fontSize: 15, color: C.text, padding: 8 }}>Done</Text>
          </Pressable>
        </View>

        <View style={{ flexDirection: "row", alignItems: "center", gap: 16, marginTop: 10 }}>
          <View style={{ width: 116, borderRadius: 14, padding: 8, backgroundColor: "#FFFFFF", alignItems: "center" }}>
            <ArtworkView art={art} size={100} />
          </View>
          {host}
          <View style={{ flex: 1 }}>
            <Text style={{ fontFamily: F.display, fontSize: 28, letterSpacing: -0.28, lineHeight: 30, color: C.text }}>Your code is ready</Text>
            <View style={{ marginTop: 8, alignSelf: "flex-start", flexDirection: "row", alignItems: "center", gap: 6, paddingVertical: 6, paddingHorizontal: 10, borderRadius: 999, backgroundColor: C.accentSoft }}>
              <Icon d={I.check} size={14} color="#CFFF7A" width={2.4} />
              <Text style={{ fontFamily: F.medium, fontSize: 12, color: "#CFFF7A" }}>{draft.dynamic ? "Editable any time" : "No watermark, free forever"}</Text>
            </View>
          </View>
        </View>
        {draft.shortUrl ? <Mono style={{ marginTop: 12 }} selectable>{draft.shortUrl}</Mono> : null}

        <Text style={{ marginTop: 26, marginBottom: 8, fontFamily: F.semibold, fontSize: 14, color: C.text }}>File type</Text>
        <Segmented<Format> value={format} onChange={setFormat} options={(["PNG", "SVG", "PDF", "JPEG"] as Format[]).map((f) => ({ value: f, label: f }))} />
        <Text style={{ marginTop: 8, marginHorizontal: 2, minHeight: 36, fontFamily: F.body, fontSize: 13, lineHeight: 18, color: C.muted }}>{NOTES[format]}</Text>

        {format === "PNG" || format === "JPEG" ? (
          <>
            <Text style={{ marginTop: 14, marginBottom: 8, fontFamily: F.semibold, fontSize: 14, color: C.text }}>Size</Text>
            <View style={{ flexDirection: "row", gap: 8 }}>
              {SIZES.map((s) => {
                const on = s.px === px;
                return (
                  <Pressable key={s.px} onPress={() => setPx(s.px)} accessibilityRole="button" accessibilityState={{ selected: on }}
                    style={{ flex: 1, height: 56, borderRadius: 12, borderWidth: on ? 1.5 : 1, borderColor: on ? C.text : "rgba(255,255,255,0.1)", backgroundColor: C.raised, alignItems: "center", justifyContent: "center", gap: 2 }}>
                    <Text style={{ fontFamily: F.semibold, fontSize: 14, color: C.text }}>{s.px} px</Text>
                    <Text style={{ fontFamily: F.medium, fontSize: 11, color: C.subtle }}>{s.hint}</Text>
                  </Pressable>
                );
              })}
            </View>
          </>
        ) : null}

        <View style={{ marginTop: 22, gap: 10 }}>
          <Button title={format === "SVG" || format === "PDF" ? "Save to Files" : "Save to Photos"} icon={I.download} onPress={save} loading={busy === "save"} disabled={!!busy && busy !== "save"} />
          <View style={{ flexDirection: "row", gap: 10 }}>
            <Button kind="secondary" title="Share" style={{ flex: 1 }} onPress={share} loading={busy === "share"} disabled={!!busy} />
            <Button kind="secondary" title="Print" style={{ flex: 1 }} onPress={print} loading={busy === "print"} disabled={!!busy} />
            <Button kind="secondary" title="Copy" style={{ flex: 1 }} onPress={copy} loading={busy === "copy"} disabled={!!busy} />
          </View>
        </View>

        {!user && !draft.dynamic ? (
          <Pressable onPress={() => router.push("/sign-up")} accessibilityRole="button" style={{ marginTop: "auto", paddingVertical: 14, paddingHorizontal: 16, borderRadius: 16, backgroundColor: C.raised, borderWidth: 1, borderColor: C.line, flexDirection: "row", alignItems: "center", gap: 12 }}>
            <View style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: C.overlay, alignItems: "center", justifyContent: "center" }}>
              <Icon d={I.cloud} size={20} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontFamily: F.semibold, fontSize: 15, color: C.text }}>Change it after printing</Text>
              <Text style={{ marginTop: 2, fontFamily: F.body, fontSize: 13, color: C.muted }}>A free account gives you one dynamic code</Text>
            </View>
            <Icon d={I.chevron} size={18} color={C.subtle} width={2} />
          </Pressable>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}
