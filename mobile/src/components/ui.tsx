import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import type { ReactNode } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  type PressableProps,
  type StyleProp,
  type TextInputProps,
  type TextStyle,
  type ViewStyle,
} from "react-native";
import { SafeAreaView, type Edge } from "react-native-safe-area-context";

import { Icon, I } from "@/components/icon";
import { C, F, R } from "@/theme";

// ── Text ─────────────────────────────────────────────────────────────────

type TP = { children: ReactNode; style?: StyleProp<TextStyle>; numberOfLines?: number; selectable?: boolean };
export const H1 = ({ children, style, numberOfLines }: TP) => <Text numberOfLines={numberOfLines} style={[s.h1, style]}>{children}</Text>;
export const Title = ({ children, style, numberOfLines }: TP) => <Text numberOfLines={numberOfLines} style={[s.title, style]}>{children}</Text>;
export const Body = ({ children, style, numberOfLines, selectable }: TP) => <Text selectable={selectable} numberOfLines={numberOfLines} style={[s.body, style]}>{children}</Text>;
export const Muted = ({ children, style, numberOfLines }: TP) => <Text numberOfLines={numberOfLines} style={[s.muted, style]}>{children}</Text>;
export const Label = ({ children, style }: TP) => <Text style={[s.label, style]}>{children}</Text>;
export const Mono = ({ children, style, numberOfLines, selectable }: TP) => <Text selectable={selectable} numberOfLines={numberOfLines} style={[s.mono, style]}>{children}</Text>;

// ── Layout ───────────────────────────────────────────────────────────────

export function Screen({ children, scroll, edges = ["top"], style, contentStyle }: { children: ReactNode; scroll?: boolean; edges?: Edge[]; style?: StyleProp<ViewStyle>; contentStyle?: StyleProp<ViewStyle> }) {
  return (
    <SafeAreaView edges={edges} style={[{ flex: 1, backgroundColor: C.bg }, style]}>
      {scroll ? (
        <ScrollView contentContainerStyle={[{ paddingHorizontal: 20, paddingTop: 8, paddingBottom: 32 }, contentStyle]} keyboardShouldPersistTaps="handled" keyboardDismissMode="on-drag">
          {children}
        </ScrollView>
      ) : (
        <View style={[{ flex: 1, paddingHorizontal: 20, paddingTop: 8 }, contentStyle]}>{children}</View>
      )}
    </SafeAreaView>
  );
}

export function Panel({ children, style, accent }: { children: ReactNode; style?: StyleProp<ViewStyle>; accent?: boolean }) {
  return <View style={[s.panel, accent && { borderColor: C.accentLine }, style]}>{children}</View>;
}

/** Top bar: round back/close button, centred title, optional right action. */
export function Header({ title, close, right, onBack }: { title?: string; close?: boolean; right?: ReactNode; onBack?: () => void }) {
  return (
    <View style={s.header}>
      <RoundButton icon={close ? I.close : I.back} label={close ? "Close" : "Back"} onPress={onBack ?? (() => (router.canGoBack() ? router.back() : router.replace("/home")))} />
      {title ? <Text style={s.headerTitle} numberOfLines={1}>{title}</Text> : <View />}
      {right ?? <View style={{ width: 44 }} />}
    </View>
  );
}

// ── Controls ─────────────────────────────────────────────────────────────

export function RoundButton({ icon, label, onPress, style }: { icon: string; label: string; onPress: () => void; style?: StyleProp<ViewStyle> }) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} hitSlop={6} onPress={onPress} style={({ pressed }) => [s.round, pressed && { opacity: 0.7 }, style]}>
      <Icon d={icon} size={18} width={2} />
    </Pressable>
  );
}

type Kind = "primary" | "secondary" | "light" | "ghost" | "danger";
export function Button({
  title, onPress, kind = "primary", icon, loading, disabled, style, small,
}: { title: string; onPress?: PressableProps["onPress"]; kind?: Kind; icon?: string; loading?: boolean; disabled?: boolean; style?: StyleProp<ViewStyle>; small?: boolean }) {
  const k = KIND[kind];
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: disabled || loading, busy: loading }}
      disabled={disabled || loading}
      onPress={(e) => {
        if (kind === "primary") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
        onPress?.(e);
      }}
      style={({ pressed }) => [s.btn, { height: small ? 48 : kind === "primary" || kind === "light" ? 56 : 52, backgroundColor: k.bg, borderColor: k.border, borderWidth: k.border ? 1 : 0 }, (pressed || disabled) && { opacity: disabled ? 0.45 : 0.8 }, style]}>
      {loading ? (
        <ActivityIndicator color={k.fg} />
      ) : (
        <>
          {icon ? <Icon d={icon} size={18} color={k.fg} width={2.2} /> : null}
          <Text style={[s.btnText, { color: k.fg, fontSize: kind === "primary" || kind === "light" ? 17 : 15, fontFamily: kind === "secondary" || kind === "ghost" ? F.medium : F.semibold }]}>{title}</Text>
        </>
      )}
    </Pressable>
  );
}
const KIND: Record<Kind, { bg: string; fg: string; border?: string }> = {
  primary: { bg: C.accent, fg: C.accentInk },
  light: { bg: C.text, fg: C.ink },
  secondary: { bg: C.overlay, fg: C.text, border: "rgba(255,255,255,0.12)" },
  ghost: { bg: "transparent", fg: C.soft },
  danger: { bg: "transparent", fg: C.dangerText, border: "rgba(255,107,107,0.35)" },
};

export function TextLink({ title, onPress, style }: { title: string; onPress: () => void; style?: StyleProp<TextStyle> }) {
  return (
    <Text accessibilityRole="link" onPress={onPress} suppressHighlighting style={[{ color: C.accent, fontFamily: F.medium, fontSize: 14, paddingVertical: 6 }, style]}>
      {title}
    </Text>
  );
}

export function Field({ label, hint, error, style, ...input }: TextInputProps & { label: string; hint?: string; error?: string | null }) {
  return (
    <View style={{ gap: 6 }}>
      <Text style={s.fieldLabel}>{label}</Text>
      <TextInput
        placeholderTextColor={C.subtle}
        selectionColor={C.accent}
        keyboardAppearance="dark"
        {...input}
        style={[s.input, input.multiline && { height: 96, paddingTop: 14, textAlignVertical: "top" }, error ? { borderColor: C.danger } : null, style]}
      />
      {error ? <Text style={[s.hint, { color: C.dangerText }]}>{error}</Text> : hint ? <Text style={s.hint}>{hint}</Text> : null}
    </View>
  );
}

/** Two to four options in a track; the chosen one is light. */
export function Segmented<T extends string>({ options, value, onChange, style, height = 42 }: { options: { value: T; label: string }[]; value: T; onChange: (v: T) => void; style?: StyleProp<ViewStyle>; height?: number }) {
  return (
    <View accessibilityRole="tablist" style={[s.segTrack, style]}>
      {options.map((o) => {
        const on = o.value === value;
        return (
          <Pressable
            key={o.value}
            accessibilityRole="tab"
            accessibilityState={{ selected: on }}
            onPress={() => {
              Haptics.selectionAsync().catch(() => {});
              onChange(o.value);
            }}
            style={[s.seg, { height, backgroundColor: on ? C.text : "transparent" }]}>
            <Text style={{ fontFamily: F.semibold, fontSize: 14, color: on ? C.ink : C.soft }} numberOfLines={1}>{o.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export function Switch({ value, onChange, label, color = C.text }: { value: boolean; onChange: (v: boolean) => void; label: string; color?: string }) {
  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityLabel={label}
      accessibilityState={{ checked: value }}
      onPress={() => {
        Haptics.selectionAsync().catch(() => {});
        onChange(!value);
      }}
      hitSlop={8}
      style={{ width: 52, height: 32, borderRadius: 999, padding: 3, backgroundColor: value ? color : C.track, alignItems: value ? "flex-end" : "flex-start" }}>
      <View style={{ width: 26, height: 26, borderRadius: 999, backgroundColor: value && color === C.text ? C.ink : "#FFFFFF" }} />
    </Pressable>
  );
}

/** A tappable row in a grouped list. */
export function Row({ label, value, sub, onPress, last, danger, right }: { label: string; value?: string; sub?: string; onPress?: () => void; last?: boolean; danger?: boolean; right?: ReactNode }) {
  return (
    <Pressable disabled={!onPress} onPress={onPress} accessibilityRole={onPress ? "button" : undefined} style={({ pressed }) => [s.row, !last && s.rowLine, pressed && { backgroundColor: C.overlay }]}>
      <View style={{ flex: 1, paddingRight: 12 }}>
        <Text style={{ fontFamily: F.medium, fontSize: 15, color: danger ? C.dangerText : C.text }}>{label}</Text>
        {sub ? <Text style={{ fontFamily: F.body, fontSize: 12, color: C.subtle, marginTop: 2 }}>{sub}</Text> : null}
      </View>
      {right ?? (value !== undefined || onPress ? <Text style={{ fontFamily: F.body, fontSize: 14, color: C.muted }}>{value}{onPress ? "  ›" : ""}</Text> : null)}
    </Pressable>
  );
}

export function Notice({ children, tone = "accent", icon }: { children: ReactNode; tone?: "accent" | "danger" | "neutral" | "warning"; icon?: string }) {
  const t = {
    accent: { bg: "rgba(182,255,59,0.08)", border: "rgba(182,255,59,0.25)", fg: C.accent },
    danger: { bg: "rgba(255,107,107,0.08)", border: "rgba(255,107,107,0.3)", fg: C.dangerText },
    warning: { bg: "rgba(255,181,71,0.08)", border: "rgba(255,181,71,0.3)", fg: C.warning },
    neutral: { bg: C.overlay, border: C.line, fg: C.soft },
  }[tone];
  return (
    <View style={{ padding: 14, borderRadius: R.xl, backgroundColor: t.bg, borderWidth: 1, borderColor: t.border, flexDirection: "row", gap: 10 }}>
      {icon ? <Icon d={icon} size={20} color={t.fg} width={2} /> : null}
      <View style={{ flex: 1 }}>{typeof children === "string" ? <Text style={{ fontFamily: F.body, fontSize: 14, lineHeight: 21, color: "#E6E9EE" }}>{children}</Text> : children}</View>
    </View>
  );
}

export function Empty({ title, body, action }: { title: string; body: string; action?: ReactNode }) {
  return (
    <Panel style={{ padding: 20, alignItems: "flex-start", gap: 8 }}>
      <Text style={{ fontFamily: F.semibold, fontSize: 17, color: C.text }}>{title}</Text>
      <Text style={{ fontFamily: F.body, fontSize: 14, lineHeight: 21, color: C.muted }}>{body}</Text>
      {action ? <View style={{ alignSelf: "stretch", marginTop: 8 }}>{action}</View> : null}
    </Panel>
  );
}

export const Loading = () => (
  <View style={{ flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: C.bg }}>
    <ActivityIndicator color={C.muted} />
  </View>
);

export const s = StyleSheet.create({
  h1: { fontFamily: F.display, fontSize: 30, letterSpacing: -0.32, color: C.text, lineHeight: 34 },
  title: { fontFamily: F.semibold, fontSize: 17, color: C.text },
  body: { fontFamily: F.body, fontSize: 15, lineHeight: 22, color: C.text },
  muted: { fontFamily: F.body, fontSize: 13, lineHeight: 19, color: C.muted },
  label: { fontFamily: F.mono, fontSize: 11, letterSpacing: 0.9, textTransform: "uppercase", color: C.subtle },
  mono: { fontFamily: F.mono, fontSize: 13, color: C.muted },
  panel: { borderRadius: R.xxl, backgroundColor: C.raised, borderWidth: 1, borderColor: C.line },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", minHeight: 48 },
  headerTitle: { fontFamily: F.display, fontSize: 20, letterSpacing: -0.14, color: C.text, flex: 1, textAlign: "center", marginHorizontal: 8 },
  round: { width: 44, height: 44, borderRadius: 999, backgroundColor: C.overlay, alignItems: "center", justifyContent: "center" },
  btn: { borderRadius: R.lg, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, paddingHorizontal: 16 },
  btnText: { fontFamily: F.semibold },
  fieldLabel: { fontFamily: F.body, fontSize: 13, color: C.muted },
  input: { height: 52, paddingHorizontal: 14, borderRadius: R.md, borderWidth: 1, borderColor: C.lineStrong, backgroundColor: C.raised, color: C.text, fontFamily: F.body, fontSize: 16 },
  hint: { fontFamily: F.body, fontSize: 12, lineHeight: 17, color: C.subtle },
  segTrack: { flexDirection: "row", gap: 4, padding: 4, borderRadius: R.lg, backgroundColor: C.overlay, borderWidth: 1, borderColor: C.line },
  seg: { flex: 1, borderRadius: R.sm, alignItems: "center", justifyContent: "center", paddingHorizontal: 4 },
  row: { minHeight: 52, paddingHorizontal: 16, paddingVertical: 10, flexDirection: "row", alignItems: "center" },
  rowLine: { borderBottomWidth: 1, borderBottomColor: C.hairline },
});
