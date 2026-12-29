import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Icon, I } from "@/components/icon";
import { ArtworkView } from "@/components/qr-view";
import { Button, Field, Header, Muted, Segmented, Switch } from "@/components/ui";
import { ApiError } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { fileStem, setDraft } from "@/lib/draft";
import { pickImage } from "@/lib/photo";
import { CAN_BUY } from "@/lib/purchases";
import { artwork } from "@/lib/qr-art";
import {
  BG_SWATCHES, CORNER_STYLES, DEFAULT_DESIGN, DOT_STYLES, FG_SWATCHES, FRAME_STYLES, isTransparent, scanWarning,
  type QrDesign,
} from "@/lib/qr-design";
import type { FieldDef, Values } from "@/lib/qr-types";
import { useCreateCode } from "@/lib/queries";
import { DYNAMIC_OK, getType, typeName } from "@/lib/types-ui";
import { C, F, R } from "@/theme";

type Tab = "content" | "style" | "logo" | "frame";
const LOGO_MAX = 300_000;
const FRAME_HINT: Record<string, string> = { url: "SCAN ME", wifi: "SCAN FOR WI-FI", vcard: "SAVE MY CONTACT", whatsapp: "CHAT WITH US", instagram: "FOLLOW US", location: "FIND US", event: "SAVE THE DATE", paypal: "PAY HERE", venmo: "PAY HERE", upi: "PAY HERE" };

export default function Customize() {
  const { type = "url", mode } = useLocalSearchParams<{ type: string; mode?: string }>();
  const def = getType(type);
  const { user } = useAuth();
  const dynamic = mode === "dynamic" && DYNAMIC_OK.has(def?.slug ?? "url");
  const [values, setValues] = useState<Values>({});
  const [name, setName] = useState("");
  const [design, setDesign] = useState<QrDesign>({ ...DEFAULT_DESIGN, frame: "none", frameLabel: FRAME_HINT[type] ?? "SCAN ME" });
  const [tab, setTab] = useState<Tab>("content");
  const [error, setError] = useState<string | null>(null);
  const create = useCreateCode();

  // empty fields show the type's sample as a faded preview, so the code never looks broken
  const filled = Object.values(values).some((v) => v?.trim());
  const content = def ? (filled ? def.encode(values) : def.encode(def.defaults)) : "";
  const previewData = dynamic ? "https://endureqr.com/r/preview" : content;
  const art = artwork(previewData || " ", design);
  const warn = scanWarning(design.fg, design.bg);

  if (!def) return null;
  const set = (k: string, v: string) => {
    setValues((x) => ({ ...x, [k]: v }));
    setError(null); // an old "add the password" message shouldn't stay up while the user fixes it
  };
  const setD = (p: Partial<QrDesign>) => setDesign((d) => ({ ...d, ...p }));

  const next = async () => {
    const problem = def.validate(values);
    if (problem) {
      setTab("content");
      return setError(problem);
    }
    setError(null);
    const stem = fileStem(name || def.describe(values).replace(/^[^·]*·\s*/, "") || def.slug);
    if (!dynamic) {
      setDraft({ data: def.encode(values), design, name: stem, dynamic: false, codeId: undefined, shortUrl: undefined });
      return router.push("/create/export");
    }
    if (!user) {
      Alert.alert("Sign in to save a dynamic code", "Dynamic codes live in your account so you can change them later. It's free.", [
        { text: "Not now", style: "cancel" },
        { text: "Sign in", onPress: () => router.push("/sign-in") },
      ]);
      return;
    }
    try {
      const code = await create.mutateAsync({ name: name.trim() || def.describe(values), destination: def.encode(values), design });
      setDraft({ data: code.qrValue, design: code.design, name: stem, dynamic: true, codeId: code.id, shortUrl: code.shortUrl });
      router.push("/create/export");
    } catch (e) {
      const err = e as ApiError;
      if (err.code === "upgrade_required" || err.code === "plan_ended") {
        Alert.alert("You've used your free dynamic code", `${err.message}\n\nYou can still make this as a static code: free and unlimited.`, [
          { text: "OK", style: "cancel" },
          // same screen, so what they typed and the design stay
          { text: "Make it static", onPress: () => router.setParams({ mode: "static" }) },
          ...(CAN_BUY ? [{ text: "Get Pro", onPress: () => router.push("/pro") }] : []),
        ]);
      } else setError(err.message);
    }
  };

  const logo = async () => {
    try {
      let url = await pickImage({ px: 360, png: true, square: true });
      if (url && url.length > LOGO_MAX) url = await pickImage({ px: 280, square: true });
      if (url && url.length > LOGO_MAX) return Alert.alert("Logo too large", "Pick a simpler image.");
      if (url) setD({ logo: url, logoSize: design.logoSize ?? 0.26 });
    } catch (e) {
      Alert.alert("Couldn't open the image", (e as Error).message);
    }
  };

  return (
    <SafeAreaView edges={["top", "bottom"]} style={{ flex: 1, backgroundColor: C.bg }}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <View style={{ paddingHorizontal: 20, paddingTop: 8 }}>
          <Header title={`${typeName(def)} code`} />
          <View style={{ marginTop: 14, height: 260, paddingBottom: filled && !dynamic ? 0 : 18, borderRadius: R.card, backgroundColor: C.raised, borderWidth: 1, borderColor: C.line, alignItems: "center", justifyContent: "center" }}>
            <View style={{ opacity: filled || dynamic ? 1 : 0.6, padding: isTransparent(design.bg) || design.frame === "circle" || design.frame === "label" ? 12 : 0, borderRadius: 16, backgroundColor: isTransparent(design.bg) ? "#FFFFFF" : "transparent" }}>
              <ArtworkView art={art} size={design.frame && design.frame !== "none" ? 188 : 200} />
            </View>
            {!filled && !dynamic ? <Text style={{ position: "absolute", bottom: 8, fontFamily: F.mono, fontSize: 11, letterSpacing: 0.9, color: C.subtle }}>SAMPLE · ADD YOUR DETAILS</Text> : null}
            {dynamic ? <Text style={{ position: "absolute", bottom: 8, fontFamily: F.mono, fontSize: 11, letterSpacing: 0.9, color: C.subtle }}>YOUR SHORT LINK GOES HERE</Text> : null}
          </View>
          <Segmented<Tab>
            style={{ marginTop: 14 }}
            height={40}
            value={tab}
            onChange={setTab}
            options={[{ value: "content", label: "Content" }, { value: "style", label: "Style" }, { value: "logo", label: "Logo" }, { value: "frame", label: "Frame" }]}
          />
        </View>

        <ScrollView contentContainerStyle={{ padding: 20, paddingTop: 16, gap: 12 }} keyboardShouldPersistTaps="handled" keyboardDismissMode="on-drag">
          {tab === "content" ? (
            <>
              {dynamic ? <Field label="Name (only you see it)" value={name} onChangeText={setName} placeholder={`e.g. ${def.slug === "url" ? "Café menu" : typeName(def)}`} /> : null}
              {def.fields.map((f) => <TypeField key={f.name} f={f} value={values[f.name] ?? ""} sample={def.defaults[f.name] ?? ""} onChange={(v) => set(f.name, v)} />)}
              {error ? <Text style={{ fontFamily: F.body, fontSize: 14, color: C.dangerText }}>{error}</Text> : null}
              <Muted>{dynamic ? "The code opens a short link that sends people here. Change it any time, even after printing." : "Made on your phone. The content is in the code itself, so it works forever."}</Muted>
            </>
          ) : null}

          {tab === "style" ? (
            <>
              <Text style={st.h}>Code colour</Text>
              <Swatches items={FG_SWATCHES} value={design.fg} onPick={(v) => setD({ fg: v })} />
              <Text style={st.h}>Background</Text>
              <Swatches items={BG_SWATCHES} value={design.bg} onPick={(v) => setD({ bg: v })} />
              {warn ? <Text style={{ fontFamily: F.body, fontSize: 13, lineHeight: 19, color: C.warning }}>{warn}</Text> : null}
              <Text style={st.h}>Dot shape</Text>
              <Chips items={DOT_STYLES} value={design.dots} onPick={(v) => setD({ dots: v })} />
              <Text style={st.h}>Corners</Text>
              <Chips items={CORNER_STYLES} value={design.corners} onPick={(v) => setD({ corners: v })} />
            </>
          ) : null}

          {tab === "logo" ? (
            <>
              <Pressable onPress={logo} accessibilityRole="button" style={{ height: 96, borderRadius: 16, borderWidth: 1.5, borderStyle: "dashed", borderColor: "rgba(255,255,255,0.22)", backgroundColor: C.raised, alignItems: "center", justifyContent: "center", gap: 6 }}>
                <Icon d={I.photo} size={22} />
                <Text style={{ fontFamily: F.medium, fontSize: 15, color: C.text }}>{design.logo ? "Change logo" : "Add your logo from Photos"}</Text>
              </Pressable>
              {design.logo ? (
                <>
                  <Text style={st.h}>Logo size</Text>
                  <Chips items={[{ value: "0.2", label: "Small" }, { value: "0.26", label: "Medium" }, { value: "0.32", label: "Large" }]} value={String(design.logoSize ?? 0.26)} onPick={(v) => setD({ logoSize: Number(v) })} />
                  <Button kind="ghost" title="Remove logo" onPress={() => setD({ logo: undefined })} />
                </>
              ) : null}
              <Muted>The code gets stronger error correction, so it still scans with a logo. Your logo stays on your phone{dynamic ? " and in your account" : ""}.</Muted>
            </>
          ) : null}

          {tab === "frame" ? (
            <>
              <Chips items={FRAME_STYLES} value={design.frame ?? "none"} onPick={(v) => setD({ frame: v })} />
              {design.frame && design.frame !== "none" ? (
                <Field label="Frame text" value={design.frameLabel ?? ""} onChangeText={(v) => setD({ frameLabel: v.slice(0, 28) })} autoCapitalize="characters" maxLength={28} />
              ) : null}
              <Muted>Short calls to action get more scans: “Scan for the menu”, “Join our Wi-Fi”.</Muted>
            </>
          ) : null}
        </ScrollView>

        <View style={{ paddingHorizontal: 20, paddingVertical: 8 }}>
          <Button title={dynamic ? "Save dynamic code" : "Save and share"} onPress={next} loading={create.isPending} />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function TypeField({ f, value, sample, onChange }: { f: FieldDef; value: string; sample: string; onChange: (v: string) => void }) {
  const label = f.required || /optional/i.test(f.label) ? f.label : `${f.label} (optional)`;
  if (f.kind === "select") {
    return (
      <View style={{ gap: 6 }}>
        <Text style={{ fontFamily: F.body, fontSize: 13, color: C.muted }}>{f.label}</Text>
        <Chips items={f.options ?? []} value={value || f.options?.[0]?.value || ""} onPick={onChange} />
      </View>
    );
  }
  if (f.kind === "toggle") {
    return (
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingVertical: 4 }}>
        <Text style={{ fontFamily: F.medium, fontSize: 15, color: C.text }}>{f.label}</Text>
        <Switch label={f.label} value={!!value} onChange={(on) => onChange(on ? "1" : "")} />
      </View>
    );
  }
  const kb = { url: "url", email: "email-address", tel: "phone-pad", number: "decimal-pad" } as const;
  const dt = f.kind === "datetime-local";
  return (
    <Field
      label={label}
      value={dt ? value.replace("T", " ") : value}
      onChangeText={(v) => onChange(dt ? v.replace(" ", "T") : v)}
      placeholder={dt ? "2027-04-15 19:00" : f.placeholder ?? sample}
      hint={dt ? "Year-month-day and 24-hour time." : f.hint?.replace("your browser", "your phone")}
      keyboardType={dt ? "numbers-and-punctuation" : (kb as Record<string, (typeof kb)[keyof typeof kb]>)[f.kind]}
      multiline={f.kind === "textarea"}
      maxLength={f.maxLength}
      autoCapitalize={f.kind === "text" || f.kind === "textarea" ? "sentences" : "none"}
      autoCorrect={f.kind === "textarea"}
    />
  );
}

function Swatches({ items, value, onPick }: { items: { value: string; label: string }[]; value: string; onPick: (v: string) => void }) {
  return (
    <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 10 }}>
      {items.map((s) => {
        const on = s.value.toLowerCase() === value.toLowerCase();
        const clear = isTransparent(s.value);
        return (
          <Pressable key={s.value} onPress={() => onPick(s.value)} accessibilityRole="button" accessibilityLabel={s.label} accessibilityState={{ selected: on }}
            style={{ width: 44, height: 44, borderRadius: 999, padding: 3, borderWidth: 2, borderColor: on ? C.text : "transparent" }}>
            <View style={{ flex: 1, borderRadius: 999, backgroundColor: clear ? "#FFFFFF" : s.value, borderWidth: 1, borderColor: "rgba(255,255,255,0.18)", overflow: "hidden", alignItems: "center", justifyContent: "center" }}>
              {clear ? <View style={{ width: 40, height: 2, backgroundColor: C.danger, transform: [{ rotate: "-45deg" }] }} /> : null}
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}

function Chips<T extends string>({ items, value, onPick }: { items: { value: T; label: string }[]; value: T; onPick: (v: T) => void }) {
  return (
    <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
      {items.map((o) => {
        const on = o.value === value;
        return (
          <Pressable key={o.value} onPress={() => onPick(o.value)} accessibilityRole="button" accessibilityState={{ selected: on }}
            style={{ minHeight: 44, paddingHorizontal: 14, borderRadius: 12, borderWidth: on ? 1 : 1, borderColor: on ? C.text : "rgba(255,255,255,0.1)", backgroundColor: on ? C.overlay : C.raised, justifyContent: "center" }}>
            <Text style={{ fontFamily: on ? F.semibold : F.medium, fontSize: 13, color: on ? C.text : C.soft }}>{o.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const st = { h: { marginTop: 6, fontFamily: F.semibold, fontSize: 14, color: C.text } } as const;
