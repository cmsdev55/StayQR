import { CameraView, scanFromURLAsync, useCameraPermissions, type BarcodeScanningResult } from "expo-camera";
import * as Haptics from "expo-haptics";
import * as ImagePicker from "expo-image-picker";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { Alert, Linking, Pressable, StyleSheet, Text, View } from "react-native";
import Animated, { Easing, useAnimatedStyle, useSharedValue, withRepeat, withTiming } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Icon, I } from "@/components/icon";
import { Button } from "@/components/ui";
import { addHistory } from "@/lib/history";
import { describeScan } from "@/lib/scanned";
import { C, F } from "@/theme";

/**
 * What the code actually contains. On Android, expo-camera's `data` is ML Kit's display value, a
 * rewrite for humans (a Wi-Fi code becomes "SSID password", email and events lose their format);
 * the original is in `raw`. iOS has no `raw` and puts the original in `data`.
 */
const codeText = (r: Pick<BarcodeScanningResult, "data" | "raw">) => r.raw || r.data;

const BOX = 272;

export default function Scan() {
  const insets = useSafeAreaInsets();
  const [perm, ask] = useCameraPermissions();
  const [torch, setTorch] = useState(false);
  const [zoom, setZoom] = useState<0 | 0.1>(0);
  const [found, setFound] = useState<string | null>(null);
  const [active, setActive] = useState(true);
  const last = useRef<{ data: string; at: number } | null>(null);

  // only one camera may run; release it whenever this screen isn't showing
  useFocusEffect(
    useCallback(() => {
      setActive(true);
      last.current = null;
      return () => setActive(false);
    }, []),
  );

  const sweep = useSharedValue(0);
  useEffect(() => {
    sweep.set(withRepeat(withTiming(1, { duration: 2200, easing: Easing.bezier(0.22, 1, 0.36, 1) }), -1, true));
  }, [sweep]);
  const line = useAnimatedStyle(() => ({ top: 12 + sweep.get() * (BOX - 36) }));

  const open = useCallback(async (data: string) => {
    await addHistory({ data }).catch(() => {});
    router.push({ pathname: "/scan-result", params: { data } });
  }, []);

  const onScan = useCallback(
    (r: BarcodeScanningResult) => {
      const data = codeText(r);
      if (!data) return;
      const now = Date.now();
      if (last.current && last.current.data === data && now - last.current.at < 2500) return;
      last.current = { data, at: now };
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
      setFound(data);
    },
    [],
  );

  const fromPhoto = async () => {
    try {
      const pick = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ["images"], quality: 1 });
      if (pick.canceled || !pick.assets?.[0]) return;
      const res = await scanFromURLAsync(pick.assets[0].uri, ["qr"]);
      if (!res.length) return Alert.alert("No QR code found", "Try a sharper photo where the whole code is visible.");
      open(codeText(res[0]));
    } catch (e) {
      Alert.alert("Couldn't read that photo", (e as Error).message);
    }
  };

  if (!perm) return <View style={{ flex: 1, backgroundColor: "#000" }} />;

  if (!perm.granted) {
    return (
      <View style={[st.fill, { backgroundColor: C.bg, paddingTop: insets.top + 12, paddingHorizontal: 24, paddingBottom: insets.bottom + 16 }]}>
        <Pressable onPress={() => router.back()} accessibilityLabel="Close scanner" style={st.chip}>
          <Icon d={I.close} size={20} width={2} />
        </Pressable>
        <View style={{ flex: 1, justifyContent: "center", gap: 12 }}>
          <Text style={{ fontFamily: F.display, fontSize: 30, letterSpacing: -0.28, color: C.text }}>Scan codes safely</Text>
          <Text style={{ fontFamily: F.body, fontSize: 16, lineHeight: 24, color: C.muted }}>
            EndureQR needs the camera to read QR codes. We check where each link really goes before you open it. Nothing you scan is uploaded except the link we check.
          </Text>
        </View>
        <View style={{ gap: 10 }}>
          {perm.canAskAgain ? <Button title="Allow camera" onPress={ask} /> : <Button title="Open Settings" onPress={() => Linking.openSettings()} />}
          <Button kind="secondary" title="Scan from a photo instead" icon={I.photo} onPress={fromPhoto} />
        </View>
      </View>
    );
  }

  const summary = found ? describeScan(found) : null;

  return (
    <View style={[st.fill, { backgroundColor: "#000" }]}>
      {active ? (
        <CameraView style={StyleSheet.absoluteFill} facing="back" enableTorch={torch} zoom={zoom} barcodeScannerSettings={{ barcodeTypes: ["qr"] }} onBarcodeScanned={onScan} />
      ) : null}

      {/* the frame: a hole in a dark veil, lime corners and a sweeping line */}
      <View pointerEvents="none" style={[StyleSheet.absoluteFill, { alignItems: "center", justifyContent: "center" }]}>
        <View style={{ width: BOX, height: BOX, borderRadius: 28, boxShadow: "0 0 0 1000px rgba(5,6,8,0.62)" }}>
          <Corner style={{ left: 0, top: 0, borderLeftWidth: 4, borderTopWidth: 4, borderTopLeftRadius: 28 }} />
          <Corner style={{ right: 0, top: 0, borderRightWidth: 4, borderTopWidth: 4, borderTopRightRadius: 28 }} />
          <Corner style={{ left: 0, bottom: 0, borderLeftWidth: 4, borderBottomWidth: 4, borderBottomLeftRadius: 28 }} />
          <Corner style={{ right: 0, bottom: 0, borderRightWidth: 4, borderBottomWidth: 4, borderBottomRightRadius: 28 }} />
          {!found ? <Animated.View style={[{ position: "absolute", left: 20, right: 20, height: 2, borderRadius: 2, backgroundColor: C.accent, boxShadow: `0 0 16px ${C.accent}` }, line]} /> : null}
        </View>
      </View>

      <View style={[st.top, { top: insets.top + 8 }]}>
        <Pressable onPress={() => router.back()} accessibilityRole="button" accessibilityLabel="Close scanner" style={st.chip}>
          <Icon d={I.close} size={20} width={2} />
        </Pressable>
        <View style={st.hint}>
          <Text style={{ fontFamily: F.medium, fontSize: 14, color: C.text }}>{found ? "Code found" : "Point at a QR code"}</Text>
        </View>
        <Pressable onPress={() => setTorch((t) => !t)} accessibilityRole="switch" accessibilityState={{ checked: torch }} accessibilityLabel="Flashlight" style={[st.chip, torch && { backgroundColor: C.text }]}>
          <Icon d={I.flash} size={20} color={torch ? C.ink : C.text} />
        </Pressable>
      </View>

      {summary ? (
        <Pressable onPress={() => found && open(found)} accessibilityRole="button" accessibilityLabel={`${summary.kind}: ${summary.title}. Open safety check`} style={[st.found, { top: undefined, bottom: insets.bottom + 128 }]}>
          <View style={{ width: 44, height: 44, borderRadius: 12, backgroundColor: C.ink, alignItems: "center", justifyContent: "center" }}>
            <Icon d={summary.icon} size={22} color={C.accent} width={2} />
          </View>
          <View style={{ flex: 1, minWidth: 0 }}>
            <Text style={{ fontFamily: F.body, fontSize: 12, color: "#4A5263" }}>{summary.kind}</Text>
            <Text numberOfLines={1} style={{ fontFamily: F.semibold, fontSize: 16, color: C.ink }}>{summary.title}</Text>
          </View>
          <Icon d={I.chevron} size={20} color={C.ink} width={2} />
        </Pressable>
      ) : null}

      <View style={[st.bottom, { bottom: insets.bottom + 24 }]}>
        <Pressable onPress={fromPhoto} accessibilityRole="button" style={st.tool}>
          <Icon d={I.photo} size={20} />
          <Text style={st.toolText}>From photo</Text>
        </Pressable>
        <View accessibilityRole="radiogroup" accessibilityLabel="Zoom" style={st.zoom}>
          {([0, 0.1] as const).map((z) => (
            <Pressable key={z} onPress={() => setZoom(z)} accessibilityRole="radio" accessibilityState={{ checked: zoom === z }} style={[st.zoomBtn, zoom === z && { backgroundColor: C.text }]}>
              <Text style={{ fontFamily: F.semibold, fontSize: 13, color: zoom === z ? C.ink : C.text }}>{z ? "2×" : "1×"}</Text>
            </Pressable>
          ))}
        </View>
        <Pressable onPress={() => router.push("/history")} accessibilityRole="button" style={st.tool}>
          <Icon d={I.history} size={20} />
          <Text style={st.toolText}>History</Text>
        </Pressable>
      </View>
    </View>
  );
}

function Corner({ style }: { style: object }) {
  return <View style={[{ position: "absolute", width: 46, height: 46, borderColor: C.accent }, style]} />;
}

const glass = { backgroundColor: "rgba(13,15,20,0.72)", borderWidth: 1, borderColor: "rgba(255,255,255,0.14)" } as const;
const st = StyleSheet.create({
  fill: { flex: 1 },
  top: { position: "absolute", left: 16, right: 16, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  chip: { width: 48, height: 48, borderRadius: 999, alignItems: "center", justifyContent: "center", ...glass },
  hint: { paddingVertical: 10, paddingHorizontal: 16, borderRadius: 999, ...glass },
  found: { position: "absolute", left: 20, right: 20, height: 72, paddingHorizontal: 14, borderRadius: 18, backgroundColor: C.text, flexDirection: "row", alignItems: "center", gap: 12, boxShadow: "0 16px 40px rgba(0,0,0,0.5)" },
  bottom: { position: "absolute", left: 20, right: 20, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  tool: { width: 92, height: 64, borderRadius: 16, alignItems: "center", justifyContent: "center", gap: 6, ...glass },
  toolText: { fontFamily: F.medium, fontSize: 12, color: C.text },
  zoom: { flexDirection: "row", gap: 4, padding: 4, borderRadius: 999, ...glass },
  zoomBtn: { width: 44, height: 44, borderRadius: 999, alignItems: "center", justifyContent: "center" },
});
