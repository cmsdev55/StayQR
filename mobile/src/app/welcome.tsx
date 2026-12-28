import AsyncStorage from "@react-native-async-storage/async-storage";
import { Image } from "expo-image";
import { router } from "expo-router";
import { useEffect, useMemo } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Animated, { Easing, useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated";

import { I } from "@/components/icon";
import { ArtworkView } from "@/components/qr-view";
import { Button, Screen } from "@/components/ui";
import { artwork } from "@/lib/qr-art";
import { C, F } from "@/theme";
import { WELCOMED } from "@/lib/prefs";

export default function Welcome() {
  const art = useMemo(() => artwork("https://endureqr.com", { dots: "rounded", corners: "extra-rounded", fg: C.accent, bg: "transparent", quietZone: 0 }), []);
  const lit = useSharedValue(0);
  useEffect(() => {
    lit.set(withTiming(1, { duration: 1600, easing: Easing.bezier(0.22, 1, 0.36, 1) }));
  }, [lit]);
  const glow = useAnimatedStyle(() => ({ opacity: 0.55 + lit.get() * 0.45, transform: [{ scale: 0.97 + lit.get() * 0.03 }] }));

  const start = async (to: "/home" | "/sign-in") => {
    await AsyncStorage.setItem(WELCOMED, "1").catch(() => {});
    if (to === "/home") router.replace("/home");
    else {
      router.replace("/home");
      router.push("/sign-in");
    }
  };

  return (
    <Screen edges={["top", "bottom"]} contentStyle={{ paddingHorizontal: 24, paddingBottom: 12 }}>
      <View style={st.top}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
          <Image source={require("../../assets/images/logo.png")} style={{ width: 32, height: 32, borderRadius: 8 }} accessibilityLabel="EndureQR logo" />
          <Text style={st.brand}>EndureQR</Text>
        </View>
        <Pressable onPress={() => start("/sign-in")} hitSlop={10} accessibilityRole="button">
          <Text style={{ color: C.text, fontFamily: F.medium, fontSize: 15, padding: 8 }}>Sign in</Text>
        </Pressable>
      </View>

      <View style={st.hero}>
        <Animated.View style={[glow, { marginBottom: 34 }]}>
          <ArtworkView art={art} size={188} />
        </Animated.View>
        <View style={st.badge}>
          <View style={{ width: 8, height: 8, borderRadius: 999, backgroundColor: C.accent }} />
          <Text style={st.badgeText}>Printed 2024 · still working</Text>
        </View>
      </View>

      <Text style={st.h1}>QR codes that keep working.</Text>
      <Text style={st.lead}>Scan any code safely, make free codes with no watermark, and change a link even after it&apos;s printed.</Text>

      <View style={{ marginTop: "auto", gap: 12 }}>
        <Button title="Get started" icon={I.arrow} onPress={() => start("/home")} style={{ flexDirection: "row-reverse" }} />
        <Text style={{ textAlign: "center", fontFamily: F.body, fontSize: 13, color: C.subtle }}>No account needed to scan or create.</Text>
      </View>
    </Screen>
  );
}

const st = StyleSheet.create({
  top: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: 8 },
  brand: { fontFamily: F.display, fontSize: 20, letterSpacing: -0.14, color: C.text },
  hero: {
    marginTop: 22, height: 300, borderRadius: 28, backgroundColor: C.raised, borderWidth: 1, borderColor: C.line, alignItems: "center", justifyContent: "center",
    boxShadow: "0 0 64px rgba(182,255,59,0.08)",
  },
  badge: {
    position: "absolute", left: 16, bottom: 16, flexDirection: "row", alignItems: "center", gap: 8, paddingVertical: 8, paddingHorizontal: 12, borderRadius: 999,
    backgroundColor: "rgba(7,8,11,0.8)", borderWidth: 1, borderColor: "rgba(255,255,255,0.1)",
  },
  badgeText: { fontFamily: F.mono, fontSize: 11, letterSpacing: 0.9, textTransform: "uppercase", color: C.soft },
  h1: { marginTop: 28, fontFamily: F.display, fontSize: 40, lineHeight: 42, letterSpacing: -0.49, color: C.text },
  lead: { marginTop: 14, fontFamily: F.body, fontSize: 16, lineHeight: 25, color: C.muted },
});
