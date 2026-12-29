import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Alert, Image, KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Icon, I } from "@/components/icon";
import { Button, Field, Header, Muted } from "@/components/ui";
import { ApiError } from "@/lib/api";
import { CARD_ACCENTS, CARD_PHOTO_MAX, cardName, cardProblem, cleanCard, EMPTY_CARD, type CardData } from "@/lib/card";
import { pickImage } from "@/lib/photo";
import { CAN_BUY } from "@/lib/purchases";
import { useCode, useCreateCode, useUpdateCode } from "@/lib/queries";
import { C, F } from "@/theme";

type Key = Exclude<keyof CardData, "photo" | "accent">;
const FIELDS: { k: Key; label: string; placeholder?: string; kb?: "email-address" | "phone-pad" | "url"; multiline?: boolean; half?: boolean }[] = [
  { k: "first", label: "First name", half: true, placeholder: "Aisha" },
  { k: "last", label: "Last name", half: true, placeholder: "Rahman" },
  { k: "title", label: "Job title", placeholder: "Product Designer" },
  { k: "company", label: "Company", placeholder: "Company or studio" },
  { k: "phone", label: "Phone", kb: "phone-pad", placeholder: "+44 7700 900123" },
  { k: "whatsapp", label: "WhatsApp", kb: "phone-pad", placeholder: "With country code" },
  { k: "email", label: "Email", kb: "email-address", placeholder: "you@company.com" },
  { k: "website", label: "Website", kb: "url", placeholder: "yoursite.com" },
  { k: "linkedin", label: "LinkedIn", placeholder: "Username or profile link" },
  { k: "instagram", label: "Instagram", placeholder: "Username" },
  { k: "address", label: "Address", placeholder: "Street, city" },
  { k: "bio", label: "About you", multiline: true, placeholder: "One or two lines people see on your card" },
];

export default function CardEdit() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const existing = useCode(id ?? "");
  const [card, setCard] = useState<CardData>(() => existing.data?.card ?? { ...EMPTY_CARD });
  const create = useCreateCode();
  const update = useUpdateCode(id ?? "");
  const [error, setError] = useState<string | null>(null);
  const set = (k: keyof CardData, v: string | undefined) => setCard((c) => ({ ...c, [k]: v }));

  const save = async () => {
    const clean = cleanCard(card);
    const problem = cardProblem(clean);
    if (problem) return setError(problem);
    setError(null);
    try {
      if (id) await update.mutateAsync({ card: clean, name: cardName(clean) || clean.company });
      else await create.mutateAsync({ card: clean, name: cardName(clean) || clean.company });
      router.back();
    } catch (e) {
      const err = e as ApiError;
      if (err.code === "upgrade_required" || err.code === "plan_ended") Alert.alert("Pro feature", err.message, CAN_BUY ? [{ text: "Not now", style: "cancel" }, { text: "Get Pro", onPress: () => router.push("/pro") }] : undefined);
      else setError(err.message);
    }
  };

  const photo = async () => {
    try {
      const url = await pickImage({ px: 320 });
      if (url && url.length > CARD_PHOTO_MAX) return Alert.alert("Photo too large", "Pick a smaller photo.");
      if (url) set("photo", url);
    } catch (e) {
      Alert.alert("Couldn't open the photo", (e as Error).message);
    }
  };

  return (
    <SafeAreaView edges={["top", "bottom"]} style={{ flex: 1, backgroundColor: C.bg }}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <View style={{ paddingHorizontal: 20, paddingTop: 8 }}>
          <Header title={id ? "Edit card" : "New card"} close />
        </View>
        <ScrollView contentContainerStyle={{ padding: 20, gap: 12 }} keyboardShouldPersistTaps="handled">
          <View style={{ flexDirection: "row", alignItems: "center", gap: 14 }}>
            <Pressable onPress={photo} accessibilityRole="button" accessibilityLabel="Add a photo or logo" style={{ width: 72, height: 72, borderRadius: 999, backgroundColor: C.overlay, borderWidth: 1.5, borderStyle: "dashed", borderColor: "rgba(255,255,255,0.22)", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
              {card.photo ? <Image source={{ uri: card.photo }} style={{ width: 72, height: 72 }} /> : <Icon d={I.photo} size={24} />}
            </Pressable>
            <View style={{ flex: 1, gap: 4 }}>
              <Text style={{ fontFamily: F.semibold, fontSize: 15, color: C.text }}>{card.photo ? "Change photo" : "Add a photo or logo"}</Text>
              {card.photo ? <Text onPress={() => set("photo", undefined)} style={{ fontFamily: F.medium, fontSize: 14, color: C.dangerText }}>Remove</Text> : <Muted>Shown on your card page and saved with your contact.</Muted>}
            </View>
          </View>

          <Text style={{ marginTop: 6, fontFamily: F.semibold, fontSize: 14, color: C.text }}>Accent colour</Text>
          <View style={{ flexDirection: "row", gap: 10 }}>
            {CARD_ACCENTS.map((a) => (
              <Pressable key={a.value} onPress={() => set("accent", a.value)} accessibilityRole="button" accessibilityLabel={a.label} accessibilityState={{ selected: card.accent === a.value }}
                style={{ width: 38, height: 38, borderRadius: 999, backgroundColor: String(a.value), borderWidth: card.accent === a.value ? 3 : 1, borderColor: card.accent === a.value ? C.text : "rgba(255,255,255,0.18)" }} />
            ))}
          </View>

          <View style={{ flexDirection: "row", gap: 10, marginTop: 6 }}>
            {FIELDS.filter((f) => f.half).map((f) => (
              <View key={f.k} style={{ flex: 1 }}>
                <Field label={f.label} value={card[f.k]} onChangeText={(v) => set(f.k, v)} placeholder={f.placeholder} autoCapitalize="words" />
              </View>
            ))}
          </View>
          {FIELDS.filter((f) => !f.half).map((f) => (
            <Field key={f.k} label={f.label} value={card[f.k]} onChangeText={(v) => set(f.k, v)} placeholder={f.placeholder} keyboardType={f.kb} multiline={f.multiline}
              autoCapitalize={f.kb || f.k === "linkedin" || f.k === "instagram" ? "none" : "sentences"} autoCorrect={!f.kb} />
          ))}
          {error ? <Text style={{ fontFamily: F.body, fontSize: 14, color: C.dangerText }}>{error}</Text> : null}
        </ScrollView>
        <View style={{ paddingHorizontal: 20, paddingBottom: 8, paddingTop: 8, borderTopWidth: 1, borderTopColor: C.hairline }}>
          <Button title={id ? "Save card" : "Create my card"} onPress={save} loading={create.isPending || update.isPending} />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
