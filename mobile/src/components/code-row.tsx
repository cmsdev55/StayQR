import { router } from "expo-router";
import { Pressable, Text, View } from "react-native";
import Svg, { Polyline } from "react-native-svg";

import { QrTile } from "@/components/qr-view";
import type { DashCode } from "@/lib/api";
import { fmt, hostOf } from "@/lib/format";
import { C, F } from "@/theme";

export const statusOf = (c: DashCode) =>
  c.disabled ? { text: "Disabled", color: C.danger } : c.paused ? { text: "Paused", color: C.warning } : { text: "Live", color: C.accent };

function Spark({ values, color }: { values: number[]; color: string }) {
  if (values.length < 2) return null;
  const max = Math.max(1, ...values);
  const pts = values.map((v, i) => `${2 + (i * 52) / (values.length - 1)},${21 - (v / max) * 18}`).join(" ");
  return (
    <Svg width={56} height={24} accessibilityElementsHidden>
      <Polyline points={pts} fill="none" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

/** A code in a list. `compact` is the Home style (one panel, rows divided by hairlines). */
export function CodeRow({ code, compact, last }: { code: DashCode; compact?: boolean; last?: boolean }) {
  const st = statusOf(code);
  const where = code.kind === "card" ? "Card page" : code.paused && code.pauseUntil ? `Until ${code.pauseUntil}` : hostOf(code.destination);
  return (
    <Pressable
      onPress={() => router.push({ pathname: "/code/[id]", params: { id: code.id } })}
      accessibilityRole="button"
      accessibilityLabel={`${code.name}, ${st.text}, ${code.scans30} scans in 30 days`}
      style={({ pressed }) => [
        { flexDirection: "row", alignItems: "center", gap: 12, paddingHorizontal: compact ? 14 : 12, height: compact ? 68 : 66 },
        compact ? !last && { borderBottomWidth: 1, borderBottomColor: C.hairline } : { borderRadius: 16, backgroundColor: C.raised, borderWidth: 1, borderColor: C.line },
        pressed && { opacity: 0.75 },
      ]}>
      <QrTile value={code.qrValue} design={code.design} size={compact ? 44 : 42} faded={code.paused} />
      <View style={{ flex: 1, minWidth: 0 }}>
        <Text numberOfLines={1} style={{ fontFamily: F.medium, fontSize: 15, color: C.text }}>{code.name || code.shortUrl}</Text>
        {compact ? (
          <Text numberOfLines={1} style={{ marginTop: 2, fontFamily: F.mono, fontSize: 12, color: C.subtle }}>{code.shortUrl}</Text>
        ) : (
          <View style={{ flexDirection: "row", alignItems: "center", gap: 6, marginTop: 3 }}>
            <View style={{ width: 6, height: 6, borderRadius: 999, backgroundColor: st.color }} />
            <Text numberOfLines={1} style={{ flexShrink: 1, fontFamily: F.body, fontSize: 12, color: st.color }}>
              {st.text}
              <Text style={{ color: C.subtle }}> · {where}</Text>
            </Text>
          </View>
        )}
      </View>
      {compact ? (
        <View style={{ alignItems: "flex-end" }}>
          <Text style={{ fontFamily: F.semibold, fontSize: 15, color: C.text }}>{fmt(code.scans30)}</Text>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 5 }}>
            <View style={{ width: 6, height: 6, borderRadius: 999, backgroundColor: st.color }} />
            <Text style={{ fontFamily: F.body, fontSize: 12, color: st.color }}>{st.text}</Text>
          </View>
        </View>
      ) : (
        <>
          <Spark values={code.spark} color={code.paused ? "#6B7385" : C.soft} />
          <Text style={{ width: 48, textAlign: "right", fontFamily: F.semibold, fontSize: 15, color: C.text }}>{fmt(code.scans30)}</Text>
        </>
      )}
    </Pressable>
  );
}
