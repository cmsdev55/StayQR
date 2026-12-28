/**
 * The launch intro. It starts as an exact copy of the native splash (the mark, 88pt, centred on the
 * page colour), so the switch from native to JS is invisible, then plays a short brand moment:
 * the lime core pops, a glow blooms, a scan line passes through the mark, the mark lifts and the
 * wordmark rises in. It holds on the last frame until the app is ready, then fades into it.
 * With Reduce Motion on, it skips the animation and just fades.
 */
import * as SplashScreen from "expo-splash-screen";
import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withSequence,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import Svg, { Defs, LinearGradient, RadialGradient, Rect, Stop } from "react-native-svg";

import { C, F } from "@/theme";

/** Must match the native splash: app.json expo-splash-screen imageWidth, image = assets/images/splash-icon.png. */
const MARK = 88;
// The mark's geometry on its 32-unit grid (assets/images/splash-icon.png, the website's endureqr-icon.svg).
const u = MARK / 32;
const RING = 4 * u;
const CORE = 11 * u;
const GLOW = 360;
const LIFT = 46;
const EASE = Easing.bezier(0.22, 1, 0.36, 1);
/** When the timeline has finished and the intro may leave (if the app is ready). */
const SHOWN_AT = 1450;

export function Intro({ ready, onDone }: { ready: boolean; onDone: () => void }) {
  const reduce = useReducedMotion();
  const core = useSharedValue(1);
  const glow = useSharedValue(0);
  const scan = useSharedValue(0);
  const lift = useSharedValue(0);
  const words = useSharedValue(0);
  const line = useSharedValue(0);
  const out = useSharedValue(0);
  const [started, setStarted] = useState(false);
  const [shown, setShown] = useState(false);

  // First frame is on screen: swap out the native splash (they look the same) and start.
  const start = () => {
    if (started) return;
    setStarted(true);
    SplashScreen.hideAsync().catch(() => {});
    if (reduce) {
      lift.set(1);
      words.set(1);
      line.set(1);
      setShown(true);
      return;
    }
    core.set(withDelay(90, withSequence(withTiming(1.22, { duration: 240, easing: Easing.out(Easing.quad) }), withSpring(1, { damping: 9, stiffness: 180 }))));
    glow.set(withDelay(90, withTiming(1, { duration: 700, easing: EASE })));
    scan.set(withDelay(230, withTiming(1, { duration: 640, easing: Easing.inOut(Easing.quad) })));
    lift.set(withDelay(760, withTiming(1, { duration: 560, easing: EASE })));
    words.set(withDelay(860, withTiming(1, { duration: 520, easing: EASE })));
    line.set(withDelay(1000, withTiming(1, { duration: 480, easing: EASE })));
    setTimeout(() => setShown(true), SHOWN_AT);
  };

  // Leave once the timeline is done and the app underneath has loaded.
  useEffect(() => {
    if (!shown || !ready) return;
    out.set(withTiming(1, { duration: reduce ? 250 : 560, easing: Easing.inOut(Easing.quad) }));
    const t = setTimeout(onDone, reduce ? 260 : 580);
    return () => clearTimeout(t);
  }, [shown, ready, reduce, out, onDone]);

  // Exit in two steps so the wordmark never sits over the app's own text: the logo and words go
  // first (lifting towards the viewer), then the page colour fades to reveal the app.
  const page = useAnimatedStyle(() => ({ opacity: out.get() < 0.35 ? 1 : 1 - (out.get() - 0.35) / 0.65 }));
  const stage = useAnimatedStyle(() => ({ opacity: Math.max(0, 1 - out.get() * 2.6), transform: [{ scale: 1 + out.get() * 0.12 }] }));
  const markStyle = useAnimatedStyle(() => ({ transform: [{ translateY: -LIFT * lift.get() }, { scale: 1 - 0.1 * lift.get() }] }));
  const coreStyle = useAnimatedStyle(() => ({ transform: [{ scale: core.get() }] }));
  const glowStyle = useAnimatedStyle(() => ({ opacity: glow.get() * (1 - 0.35 * lift.get()), transform: [{ translateY: -LIFT * lift.get() }, { scale: 0.6 + 0.4 * glow.get() }] }));
  const scanStyle = useAnimatedStyle(() => ({
    opacity: scan.get() < 0.08 ? scan.get() / 0.08 : scan.get() > 0.85 ? (1 - scan.get()) / 0.15 : 1,
    transform: [{ translateY: -14 + scan.get() * (MARK - 2 * RING + 4) }],
  }));
  const wordStyle = useAnimatedStyle(() => ({ opacity: words.get(), transform: [{ translateY: 16 * (1 - words.get()) }] }));
  const tagStyle = useAnimatedStyle(() => ({ opacity: line.get(), transform: [{ translateY: 10 * (1 - line.get()) }] }));

  return (
    <Animated.View style={[StyleSheet.absoluteFill, { backgroundColor: C.bg }, page]} pointerEvents={shown ? "none" : "auto"} onLayout={start}>
      <Animated.View style={[StyleSheet.absoluteFill, { alignItems: "center", justifyContent: "center" }, stage]}>
        <Animated.View style={[{ position: "absolute", width: GLOW, height: GLOW }, glowStyle]}>
          <Svg width={GLOW} height={GLOW}>
            <Defs>
              <RadialGradient id="g" cx="50%" cy="50%" r="50%">
                <Stop offset="0" stopColor={C.accent} stopOpacity={0.32} />
                <Stop offset="0.45" stopColor={C.accent} stopOpacity={0.09} />
                <Stop offset="1" stopColor={C.accent} stopOpacity={0} />
              </RadialGradient>
            </Defs>
            <Rect width={GLOW} height={GLOW} fill="url(#g)" />
          </Svg>
        </Animated.View>

        <Animated.View style={[{ width: MARK, height: MARK }, markStyle]}>
          <View style={{ width: MARK, height: MARK, borderRadius: 9 * u, borderWidth: RING, borderColor: C.text, alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
            <Animated.View style={[{ width: CORE, height: CORE, borderRadius: 3.2 * u, backgroundColor: C.accent }, coreStyle]} />
            <Animated.View style={[{ position: "absolute", top: 0, left: 0, right: 0, height: 16 }, scanStyle]}>
              <Svg width="100%" height={16}>
                <Defs>
                  <LinearGradient id="s" x1="0" y1="0" x2="0" y2="1">
                    <Stop offset="0" stopColor={C.accent} stopOpacity={0} />
                    <Stop offset="1" stopColor={C.accent} stopOpacity={0.45} />
                  </LinearGradient>
                </Defs>
                <Rect width="100%" height={14} fill="url(#s)" />
                <Rect y={14} width="100%" height={2} fill={C.accent} />
              </Svg>
            </Animated.View>
          </View>
        </Animated.View>

        <View style={{ position: "absolute", top: "50%", marginTop: MARK / 2 - LIFT + 22, alignItems: "center" }}>
          <Animated.View style={wordStyle}>
            <Text style={{ fontFamily: F.display, fontSize: 36, letterSpacing: -0.5, color: C.text }}>EndureQR</Text>
          </Animated.View>
          <Animated.View style={tagStyle}>
            <Text style={{ marginTop: 6, fontFamily: F.body, fontSize: 15, color: C.muted }}>QR codes that never expire</Text>
          </Animated.View>
        </View>
      </Animated.View>
    </Animated.View>
  );
}
